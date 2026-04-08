import { IsNumber, IsString, IsUUID, Min } from "class-validator";

export class UpsertBalanceDto {
  @IsUUID()
  employeeId!: string;

  @IsString()
  locationId!: string;

  @IsNumber()
  @Min(0)
  availableDays!: number;
}
