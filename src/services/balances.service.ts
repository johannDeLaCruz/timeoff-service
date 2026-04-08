import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { BalanceEntity } from "../entities/balance.entity";
import { UpsertBalanceDto } from "../dto/upsert-balance.dto";

@Injectable()
export class BalancesService {
  constructor(
    @InjectRepository(BalanceEntity)
    private readonly balanceRepo: Repository<BalanceEntity>
  ) {}

  async getBalance(employeeId: string, locationId: string): Promise<BalanceEntity> {
    const found = await this.balanceRepo.findOne({ where: { employeeId, locationId } });
    if (!found) {
      throw new NotFoundException("Balance not found");
    }
    return found;
  }

  async upsertBalance(input: UpsertBalanceDto): Promise<BalanceEntity> {
    const existing = await this.balanceRepo.findOne({
      where: { employeeId: input.employeeId, locationId: input.locationId }
    });
    const entity = existing ?? this.balanceRepo.create({
      employeeId: input.employeeId,
      locationId: input.locationId,
      reservedDays: 0
    });
    entity.availableDays = input.availableDays;
    entity.updatedAt = new Date();
    return this.balanceRepo.save(entity);
  }

  async batchSync(inputs: UpsertBalanceDto[]): Promise<number> {
    for (const item of inputs) {
      await this.upsertBalance(item);
    }
    return inputs.length;
  }
}
