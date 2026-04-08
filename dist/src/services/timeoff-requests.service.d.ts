import { Repository } from "typeorm";
import { CreateTimeOffRequestDto } from "../dto/create-timeoff-request.dto";
import { DecideTimeOffRequestDto } from "../dto/decide-timeoff-request.dto";
import { BalanceEntity } from "../entities/balance.entity";
import { TimeOffRequestEntity } from "../entities/time-off-request.entity";
import { HcmGatewayService } from "./hcm-gateway.service";
export declare class TimeoffRequestsService {
    private readonly requestRepo;
    private readonly balanceRepo;
    private readonly hcmGateway;
    constructor(requestRepo: Repository<TimeOffRequestEntity>, balanceRepo: Repository<BalanceEntity>, hcmGateway: HcmGatewayService);
    createRequest(input: CreateTimeOffRequestDto): Promise<TimeOffRequestEntity>;
    decideRequest(requestId: string, input: DecideTimeOffRequestDto): Promise<TimeOffRequestEntity>;
}
