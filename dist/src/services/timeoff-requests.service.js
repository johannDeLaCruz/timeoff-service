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
exports.TimeoffRequestsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const request_status_enum_1 = require("../domain/request-status.enum");
const balance_entity_1 = require("../entities/balance.entity");
const time_off_request_entity_1 = require("../entities/time-off-request.entity");
const hcm_gateway_service_1 = require("./hcm-gateway.service");
let TimeoffRequestsService = class TimeoffRequestsService {
    constructor(requestRepo, balanceRepo, hcmGateway) {
        this.requestRepo = requestRepo;
        this.balanceRepo = balanceRepo;
        this.hcmGateway = hcmGateway;
    }
    async createRequest(input) {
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
            throw new common_1.NotFoundException("Balance not found for dimensions");
        }
        if (input.days > balance.availableDays) {
            throw new common_1.BadRequestException("Insufficient available balance");
        }
        const hcmResult = this.hcmGateway.reserveBalance(input.employeeId, input.locationId, balance.availableDays, input.days);
        if (!hcmResult.accepted) {
            throw new common_1.BadRequestException(`HCM rejected request: ${hcmResult.reason}`);
        }
        balance.availableDays -= input.days;
        balance.reservedDays += input.days;
        balance.updatedAt = new Date();
        await this.balanceRepo.save(balance);
        const created = this.requestRepo.create({
            employeeId: input.employeeId,
            locationId: input.locationId,
            days: input.days,
            status: request_status_enum_1.RequestStatus.PENDING,
            idempotencyKey: input.idempotencyKey,
            createdAt: new Date(),
            updatedAt: new Date()
        });
        return this.requestRepo.save(created);
    }
    async decideRequest(requestId, input) {
        const request = await this.requestRepo.findOne({ where: { id: requestId } });
        if (!request) {
            throw new common_1.NotFoundException("Request not found");
        }
        if (request.status !== request_status_enum_1.RequestStatus.PENDING) {
            throw new common_1.BadRequestException("Request already decided");
        }
        const balance = await this.balanceRepo.findOne({
            where: { employeeId: request.employeeId, locationId: request.locationId }
        });
        if (!balance) {
            throw new common_1.NotFoundException("Balance not found");
        }
        if (input.decision === "APPROVED") {
            request.status = request_status_enum_1.RequestStatus.APPROVED;
            balance.reservedDays = Math.max(0, balance.reservedDays - request.days);
        }
        else {
            request.status = request_status_enum_1.RequestStatus.REJECTED;
            request.rejectionReason = input.reason ?? "No reason provided";
            balance.reservedDays = Math.max(0, balance.reservedDays - request.days);
            balance.availableDays += request.days;
        }
        request.updatedAt = new Date();
        balance.updatedAt = new Date();
        await this.balanceRepo.save(balance);
        return this.requestRepo.save(request);
    }
};
exports.TimeoffRequestsService = TimeoffRequestsService;
exports.TimeoffRequestsService = TimeoffRequestsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(time_off_request_entity_1.TimeOffRequestEntity)),
    __param(1, (0, typeorm_1.InjectRepository)(balance_entity_1.BalanceEntity)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        hcm_gateway_service_1.HcmGatewayService])
], TimeoffRequestsService);
//# sourceMappingURL=timeoff-requests.service.js.map