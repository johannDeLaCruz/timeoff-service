import { Column, Entity, Index, PrimaryGeneratedColumn } from "typeorm";

@Entity("balances")
@Index(["employeeId", "locationId"], { unique: true })
export class BalanceEntity {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column()
  employeeId!: string;

  @Column()
  locationId!: string;

  @Column("float", { default: 0 })
  availableDays!: number;

  @Column("float", { default: 0 })
  reservedDays!: number;

  @Column({ type: "datetime" })
  updatedAt!: Date;
}
