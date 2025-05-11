import { Entity, Property, ManyToOne } from "@mikro-orm/core";
import { BaseEntity } from "../../utils/bases.js";

import Set from "../set/setEntity.js";
import User from "../auth/userEntity.js";

@Entity()
class Card extends BaseEntity {
  @Property()
  front!: string;

  @Property()
  back!: string;

  @Property()
  order!: number;

  @ManyToOne(() => Set, { deleteRule: "cascade" })
  set!: Set;

  @ManyToOne(() => User, { deleteRule: "cascade" })
  owner!: User;
}

export default Card;
