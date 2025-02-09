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
}

export default User;
