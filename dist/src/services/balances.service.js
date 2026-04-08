"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BalancesService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const balance_entity_1 = require("../entities/balance.entity");
let BalancesService = class BalancesService {
    constructor(balanceRepo) {
        this.balanceRepo = balanceRepo;
    }
    async getBalance(employeeId, locationId) {
        const found = await this.balanceRepo.findOne({ where: { employeeId, locationId } });
        if (!found) {
            throw new common_1.NotFoundException("Balance not found");
        }
        return found;
    }
    async upsertBalance(input) {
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
    async batchSync(inputs) {
        for (const item of inputs) {
            await this.upsertBalance(item);
        }
        return inputs.length;
    }
};
exports.BalancesService = BalancesService;
exports.BalancesService = BalancesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(balance_entity_1.BalanceEntity)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], BalancesService);
//# sourceMappingURL=balances.service.js.map