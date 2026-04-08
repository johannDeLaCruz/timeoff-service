import { CreateTimeOffRequestDto } from "../dto/create-timeoff-request.dto";
import { DecideTimeOffRequestDto } from "../dto/decide-timeoff-request.dto";
import { TimeoffRequestsService } from "../services/timeoff-requests.service";
export declare class TimeoffRequestsController {
    private readonly requestsService;
    constructor(requestsService: TimeoffRequestsService);
    create(dto: CreateTimeOffRequestDto): Promise<import("../entities/time-off-request.entity").TimeOffRequestEntity>;
    decide(requestId: string, dto: DecideTimeOffRequestDto): Promise<import("../entities/time-off-request.entity").TimeOffRequestEntity>;
}
