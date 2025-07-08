import { Entity, Property, ManyToOne } from "@mikro-orm/core";
import { BaseEntity } from "../../utils/bases.js";
import { VectorType } from "pgvector/mikro-orm";

import Set from "../set/setEntity.js";
import User from "../auth/userEntity.js";

@Entity()
class Card extends BaseEntity {
  @Property({ columnType: "text" })
  front!: string;

  @Property({ columnType: "text" })
  back!: string;

  @Property()
  order!: number;

  @Property({ type: VectorType, length: 768, nullable: true })
  embedding?: number[];

  @ManyToOne(() => Set, { deleteRule: "cascade" })
  set!: Set;

  @ManyToOne(() => User, { deleteRule: "cascade" })
  owner!: User;
}

export default Card;
