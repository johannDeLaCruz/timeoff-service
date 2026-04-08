import { Body, Controller, Param, Patch, Post } from "@nestjs/common";
import { CreateTimeOffRequestDto } from "../dto/create-timeoff-request.dto";
import { DecideTimeOffRequestDto } from "../dto/decide-timeoff-request.dto";
import { TimeoffRequestsService } from "../services/timeoff-requests.service";

@Controller("timeoff-requests")
export class TimeoffRequestsController {
  constructor(private readonly requestsService: TimeoffRequestsService) {}

  @Post()
  create(@Body() dto: CreateTimeOffRequestDto) {
    return this.requestsService.createRequest(dto);
  }

  @Patch(":requestId/decision")
  decide(
    @Param("requestId") requestId: string,
    @Body() dto: DecideTimeOffRequestDto
  ) {
    return this.requestsService.decideRequest(requestId, dto);
  }
}
