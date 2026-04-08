import { Injectable } from "@nestjs/common";

export type HcmReserveResult = {
  accepted: boolean;
  reason?: string;
};

@Injectable()
export class HcmGatewayService {
  // Mocked HCM behavior for exercise: returns errors for invalid dimensions or insufficient balance.
  reserveBalance(
    employeeId: string,
    locationId: string,
    availableDays: number,
    requestedDays: number
  ): HcmReserveResult {
    if (!employeeId || !locationId) {
      return { accepted: false, reason: "INVALID_DIMENSIONS" };
    }
    if (requestedDays > availableDays) {
      return { accepted: false, reason: "INSUFFICIENT_BALANCE" };
    }
    return { accepted: true };
  }
}
