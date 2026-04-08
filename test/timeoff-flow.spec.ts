import "reflect-metadata";
import { INestApplication, ValidationPipe } from "@nestjs/common";
import { Test } from "@nestjs/testing";
import { TypeOrmModule } from "@nestjs/typeorm";
import request from "supertest";
import { BalancesController } from "../src/controllers/balances.controller";
import { TimeoffRequestsController } from "../src/controllers/timeoff-requests.controller";
import { BalanceEntity } from "../src/entities/balance.entity";
import { TimeOffRequestEntity } from "../src/entities/time-off-request.entity";
import { BalancesService } from "../src/services/balances.service";
import { HcmGatewayService } from "../src/services/hcm-gateway.service";
import { TimeoffRequestsService } from "../src/services/timeoff-requests.service";

describe("Timeoff flow", () => {
  let app: INestApplication;
  const employeeId = "5cc605f9-f4b5-4607-9db8-89f8de5ad60d";
  const locationId = "US-NY";

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [
        TypeOrmModule.forRoot({
          type: "better-sqlite3",
          database: ":memory:",
          entities: [BalanceEntity, TimeOffRequestEntity],
          synchronize: true
        }),
        TypeOrmModule.forFeature([BalanceEntity, TimeOffRequestEntity])
      ],
      controllers: [BalancesController, TimeoffRequestsController],
      providers: [BalancesService, TimeoffRequestsService, HcmGatewayService]
    }).compile();

    app = moduleRef.createNestApplication();
    app.useGlobalPipes(
      new ValidationPipe({ whitelist: true, transform: true, forbidNonWhitelisted: true })
    );
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it("creates request then approves and updates balances", async () => {
    await request(app.getHttpServer()).post("/balances/upsert").send({
      employeeId,
      locationId,
      availableDays: 10
    });

    const createResponse = await request(app.getHttpServer())
      .post("/timeoff-requests")
      .send({
        employeeId,
        locationId,
        days: 2,
        idempotencyKey: "idemp-1"
      })
      .expect(201);

    expect(createResponse.body.status).toBe("PENDING");

    await request(app.getHttpServer())
      .patch(`/timeoff-requests/${createResponse.body.id}/decision`)
      .send({
        decision: "APPROVED"
      })
      .expect(200);

    const balance = await request(app.getHttpServer())
      .get(`/balances/${employeeId}/${locationId}`)
      .expect(200);

    expect(balance.body.availableDays).toBe(8);
    expect(balance.body.reservedDays).toBe(0);
  });

  it("returns same request for duplicate idempotency key", async () => {
    const first = await request(app.getHttpServer()).post("/timeoff-requests").send({
      employeeId,
      locationId,
      days: 1,
      idempotencyKey: "idemp-2"
    });

    const second = await request(app.getHttpServer()).post("/timeoff-requests").send({
      employeeId,
      locationId,
      days: 1,
      idempotencyKey: "idemp-2"
    });

    expect(first.body.id).toBe(second.body.id);
  });

  it("rejects create request with insufficient balance", async () => {
    await request(app.getHttpServer())
      .post("/timeoff-requests")
      .send({
        employeeId,
        locationId,
        days: 100,
        idempotencyKey: "idemp-3"
      })
      .expect(400);
  });

  it("batch sync refreshes balances to mirror HCM corpus", async () => {
    await request(app.getHttpServer())
      .post("/balances/batch-sync")
      .send({
        records: [
          {
            employeeId,
            locationId,
            availableDays: 25
          }
        ]
      })
      .expect(201);

    const balance = await request(app.getHttpServer())
      .get(`/balances/${employeeId}/${locationId}`)
      .expect(200);
    expect(balance.body.availableDays).toBe(25);
  });
});
