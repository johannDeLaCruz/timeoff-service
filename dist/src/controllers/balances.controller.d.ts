import { UpsertBalanceDto } from "../dto/upsert-balance.dto";
import { BalancesService } from "../services/balances.service";
export declare class BalancesController {
    private readonly balancesService;
    constructor(balancesService: BalancesService);
    getByDimensions(employeeId: string, locationId: string): Promise<import("../entities/balance.entity").BalanceEntity>;
    upsert(dto: UpsertBalanceDto): Promise<import("../entities/balance.entity").BalanceEntity>;
    batchSync(payload: {
        records: UpsertBalanceDto[];
    }): Promise<number>;
}
