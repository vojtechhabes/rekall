import { Entity, Property, ManyToOne } from "@mikro-orm/core";
import { BaseEntity } from "../../utils/bases.js";

import User from "../auth/userEntity.js";

@Entity()
class Folder extends BaseEntity {
  @Property()
  name!: string;

  @Property({ nullable: true })
  color: string | null = null;

  @Property({ nullable: true })
  emoji: string | null = null;

  @ManyToOne(() => Folder, { nullable: true, deleteRule: "cascade" })
  parentFolder: Folder | null = null;

  @ManyToOne(() => User)
  owner!: User;
}

export default Folder;
