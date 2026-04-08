import { RequestStatus } from "../domain/request-status.enum";
export declare class TimeOffRequestEntity {
    id: string;
    employeeId: string;
    locationId: string;
    days: number;
    status: RequestStatus;
    rejectionReason?: string;
    idempotencyKey: string;
    createdAt: Date;
    updatedAt: Date;
}
