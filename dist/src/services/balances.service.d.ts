import { Repository } from "typeorm";
import { BalanceEntity } from "../entities/balance.entity";
import { UpsertBalanceDto } from "../dto/upsert-balance.dto";
export declare class BalancesService {
    private readonly balanceRepo;
    constructor(balanceRepo: Repository<BalanceEntity>);
    getBalance(employeeId: string, locationId: string): Promise<BalanceEntity>;
    upsertBalance(input: UpsertBalanceDto): Promise<BalanceEntity>;
    batchSync(inputs: UpsertBalanceDto[]): Promise<number>;
}
