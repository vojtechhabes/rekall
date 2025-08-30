import { Entity, Property, Unique } from "@mikro-orm/core";
import { BaseEntity } from "../../utils/bases.js";

@Entity()
class User extends BaseEntity {
  @Property()
  @Unique()
  email!: string;

  @Property()
  passwordHash!: string;

  @Property()
  lastActiveAt = new Date();

  @Property({ default: "none" })
  paymentType: "none" | "subscription" | "one-time" = "none";

  @Property()
  stripeCustomerId!: string;
}

export default User;
