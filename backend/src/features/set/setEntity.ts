import { Entity, Property, ManyToOne } from "@mikro-orm/core";
import { BaseEntity } from "../../utils/bases.js";

import User from "../auth/userEntity.js";
import Folder from "../folder/folderEntity.js";

@Entity()
class Set extends BaseEntity {
  @Property()
  name!: string;

  @Property({ nullable: true })
  color: string | null = null;

  @ManyToOne(() => Folder, { nullable: true, deleteRule: "cascade" })
  parentFolder: Folder | null = null;

  @ManyToOne(() => User, { deleteRule: "cascade" })
  owner!: User;
}

export default Set;
