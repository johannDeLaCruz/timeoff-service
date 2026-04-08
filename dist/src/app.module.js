"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const balances_controller_1 = require("./controllers/balances.controller");
const timeoff_requests_controller_1 = require("./controllers/timeoff-requests.controller");
const balance_entity_1 = require("./entities/balance.entity");
const time_off_request_entity_1 = require("./entities/time-off-request.entity");
const balances_service_1 = require("./services/balances.service");
const hcm_gateway_service_1 = require("./services/hcm-gateway.service");
const timeoff_requests_service_1 = require("./services/timeoff-requests.service");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            typeorm_1.TypeOrmModule.forRoot({
                type: "better-sqlite3",
                database: "timeoff.sqlite",
                entities: [balance_entity_1.BalanceEntity, time_off_request_entity_1.TimeOffRequestEntity],
                synchronize: true
            }),
            typeorm_1.TypeOrmModule.forFeature([balance_entity_1.BalanceEntity, time_off_request_entity_1.TimeOffRequestEntity])
        ],
        controllers: [balances_controller_1.BalancesController, timeoff_requests_controller_1.TimeoffRequestsController],
        providers: [balances_service_1.BalancesService, timeoff_requests_service_1.TimeoffRequestsService, hcm_gateway_service_1.HcmGatewayService]
    })
], AppModule);
//# sourceMappingURL=app.module.js.map