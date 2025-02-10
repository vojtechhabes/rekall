import { Entity, Property, ManyToOne } from "@mikro-orm/core";
import { BaseEntity } from "../../utils/bases.js";

import User from "../auth/userEntity.js";

@Entity()
class Set extends BaseEntity {
  @Property()
  name!: string;

  @Property({ nullable: true })
  color: string | null = null;

  @ManyToOne(() => User)
  user!: User;
}

export default Set;
