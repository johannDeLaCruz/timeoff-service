export type HcmReserveResult = {
    accepted: boolean;
    reason?: string;
};
export declare class HcmGatewayService {
    reserveBalance(employeeId: string, locationId: string, availableDays: number, requestedDays: number): HcmReserveResult;
}
