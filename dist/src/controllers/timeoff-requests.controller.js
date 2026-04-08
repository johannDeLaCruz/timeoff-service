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
exports.TimeoffRequestsController = void 0;
const common_1 = require("@nestjs/common");
const create_timeoff_request_dto_1 = require("../dto/create-timeoff-request.dto");
const decide_timeoff_request_dto_1 = require("../dto/decide-timeoff-request.dto");
const timeoff_requests_service_1 = require("../services/timeoff-requests.service");
let TimeoffRequestsController = class TimeoffRequestsController {
    constructor(requestsService) {
        this.requestsService = requestsService;
    }
    create(dto) {
        return this.requestsService.createRequest(dto);
    }
    decide(requestId, dto) {
        return this.requestsService.decideRequest(requestId, dto);
    }
};
exports.TimeoffRequestsController = TimeoffRequestsController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_timeoff_request_dto_1.CreateTimeOffRequestDto]),
    __metadata("design:returntype", void 0)
], TimeoffRequestsController.prototype, "create", null);
__decorate([
    (0, common_1.Patch)(":requestId/decision"),
    __param(0, (0, common_1.Param)("requestId")),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, decide_timeoff_request_dto_1.DecideTimeOffRequestDto]),
    __metadata("design:returntype", void 0)
], TimeoffRequestsController.prototype, "decide", null);
exports.TimeoffRequestsController = TimeoffRequestsController = __decorate([
    (0, common_1.Controller)("timeoff-requests"),
    __metadata("design:paramtypes", [timeoff_requests_service_1.TimeoffRequestsService])
], TimeoffRequestsController);
//# sourceMappingURL=timeoff-requests.controller.js.map