import { IsNotEmpty, IsNumber, IsString, IsUUID, Min } from "class-validator";

export class CreateTimeOffRequestDto {
  @IsUUID()
  employeeId!: string;

  @IsString()
  @IsNotEmpty()
  locationId!: string;

  @IsNumber()
  @Min(0.5)
  days!: number;

  @IsString()
  @IsNotEmpty()
  idempotencyKey!: string;
}
