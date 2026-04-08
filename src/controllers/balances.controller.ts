import { Body, Controller, Get, Param, Post } from "@nestjs/common";
import { UpsertBalanceDto } from "../dto/upsert-balance.dto";
import { BalancesService } from "../services/balances.service";

@Controller("balances")
export class BalancesController {
  constructor(private readonly balancesService: BalancesService) {}

  @Get(":employeeId/:locationId")
  getByDimensions(
    @Param("employeeId") employeeId: string,
    @Param("locationId") locationId: string
  ) {
    return this.balancesService.getBalance(employeeId, locationId);
  }

  @Post("upsert")
  upsert(@Body() dto: UpsertBalanceDto) {
    return this.balancesService.upsertBalance(dto);
  }

  @Post("batch-sync")
  batchSync(@Body() payload: { records: UpsertBalanceDto[] }) {
    return this.balancesService.batchSync(payload.records);
  }
}
