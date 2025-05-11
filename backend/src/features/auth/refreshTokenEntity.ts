import { Entity, ManyToOne, Property, Unique } from "@mikro-orm/core";
import { BaseEntity } from "../../utils/bases.js";
import User from "./userEntity.js";

@Entity()
class RefreshToken extends BaseEntity {
  @Property()
  @Unique()
  tokenHash!: string;

  @ManyToOne(() => User, { deleteRule: "cascade" })
  user!: User;

  @Property()
  expiresAt = new Date(Date.now() + 1000 * 60 * 60 * 24 * 7); // 7 days
}

export default RefreshToken;
