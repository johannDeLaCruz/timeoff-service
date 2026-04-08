import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { BalancesController } from "./controllers/balances.controller";
import { TimeoffRequestsController } from "./controllers/timeoff-requests.controller";
import { BalanceEntity } from "./entities/balance.entity";
import { TimeOffRequestEntity } from "./entities/time-off-request.entity";
import { BalancesService } from "./services/balances.service";
import { HcmGatewayService } from "./services/hcm-gateway.service";
import { TimeoffRequestsService } from "./services/timeoff-requests.service";

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: "better-sqlite3",
      database: "timeoff.sqlite",
      entities: [BalanceEntity, TimeOffRequestEntity],
      synchronize: true
    }),
    TypeOrmModule.forFeature([BalanceEntity, TimeOffRequestEntity])
  ],
  controllers: [BalancesController, TimeoffRequestsController],
  providers: [BalancesService, TimeoffRequestsService, HcmGatewayService]
})
export class AppModule {}
