import { Column, Entity, Index, PrimaryGeneratedColumn } from "typeorm";
import { RequestStatus } from "../domain/request-status.enum";

@Entity("time_off_requests")
@Index(["idempotencyKey"], { unique: true })
export class TimeOffRequestEntity {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column()
  employeeId!: string;

  @Column()
  locationId!: string;

  @Column("float")
  days!: number;

  @Column({ type: "varchar" })
  status!: RequestStatus;

  @Column({ nullable: true })
  rejectionReason?: string;

  @Column()
  idempotencyKey!: string;

  @Column({ type: "datetime" })
  createdAt!: Date;

  @Column({ type: "datetime" })
  updatedAt!: Date;
}
