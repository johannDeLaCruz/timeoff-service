import {
  BadRequestException,
  Injectable,
  NotFoundException
} from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { CreateTimeOffRequestDto } from "../dto/create-timeoff-request.dto";
import { DecideTimeOffRequestDto } from "../dto/decide-timeoff-request.dto";
import { RequestStatus } from "../domain/request-status.enum";
import { BalanceEntity } from "../entities/balance.entity";
import { TimeOffRequestEntity } from "../entities/time-off-request.entity";
import { HcmGatewayService } from "./hcm-gateway.service";

@Injectable()
export class TimeoffRequestsService {
  constructor(
    @InjectRepository(TimeOffRequestEntity)
    private readonly requestRepo: Repository<TimeOffRequestEntity>,
    @InjectRepository(BalanceEntity)
    private readonly balanceRepo: Repository<BalanceEntity>,
    private readonly hcmGateway: HcmGatewayService
  ) {}

  async createRequest(input: CreateTimeOffRequestDto): Promise<TimeOffRequestEntity> {
    const existing = await this.requestRepo.findOne({
      where: { idempotencyKey: input.idempotencyKey }
    });
    if (existing) {
      return existing;
    }

    const balance = await this.balanceRepo.findOne({
      where: { employeeId: input.employeeId, locationId: input.locationId }
    });
    if (!balance) {
      throw new NotFoundException("Balance not found for dimensions");
    }
    if (input.days > balance.availableDays) {
      throw new BadRequestException("Insufficient available balance");
    }

    const hcmResult = this.hcmGateway.reserveBalance(
      input.employeeId,
      input.locationId,
      balance.availableDays,
      input.days
    );
    if (!hcmResult.accepted) {
      throw new BadRequestException(`HCM rejected request: ${hcmResult.reason}`);
    }

    balance.availableDays -= input.days;
    balance.reservedDays += input.days;
    balance.updatedAt = new Date();
    await this.balanceRepo.save(balance);

    const created = this.requestRepo.create({
      employeeId: input.employeeId,
      locationId: input.locationId,
      days: input.days,
      status: RequestStatus.PENDING,
      idempotencyKey: input.idempotencyKey,
      createdAt: new Date(),
      updatedAt: new Date()
    });
    return this.requestRepo.save(created);
  }

  async decideRequest(
    requestId: string,
    input: DecideTimeOffRequestDto
  ): Promise<TimeOffRequestEntity> {
    const request = await this.requestRepo.findOne({ where: { id: requestId } });
    if (!request) {
      throw new NotFoundException("Request not found");
    }
    if (request.status !== RequestStatus.PENDING) {
      throw new BadRequestException("Request already decided");
    }

    const balance = await this.balanceRepo.findOne({
      where: { employeeId: request.employeeId, locationId: request.locationId }
    });
    if (!balance) {
      throw new NotFoundException("Balance not found");
    }

    if (input.decision === "APPROVED") {
      request.status = RequestStatus.APPROVED;
      balance.reservedDays = Math.max(0, balance.reservedDays - request.days);
    } else {
      request.status = RequestStatus.REJECTED;
      request.rejectionReason = input.reason ?? "No reason provided";
      balance.reservedDays = Math.max(0, balance.reservedDays - request.days);
      balance.availableDays += request.days;
    }

    request.updatedAt = new Date();
    balance.updatedAt = new Date();
    await this.balanceRepo.save(balance);
    return this.requestRepo.save(request);
  }
}
