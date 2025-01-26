import { Entity, Property } from "@mikro-orm/core";
import { BaseEntity } from "../../utils/bases.js";

@Entity()
class Set extends BaseEntity {
  @Property()
  name!: string;

  @Property({ nullable: true })
  color: string | null = null;
}

export default Set;
