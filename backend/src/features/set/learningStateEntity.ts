import { Entity, Property, ManyToOne, Unique } from "@mikro-orm/core";
import { BaseEntity } from "../../utils/bases.js";

import User from "../auth/userEntity.js";
import SetEntity from "./setEntity.js";

@Entity()
@Unique({ properties: ["user", "set"] })
class LearningState extends BaseEntity {
  @ManyToOne(() => User, { deleteRule: "cascade" })
  user!: User;

  @ManyToOne(() => SetEntity, { deleteRule: "cascade" })
  set!: SetEntity;

  @Property({ type: "json" })
  queue: string[] = [];

  @Property({ default: 0 })
  currentCardIndex: number = 0;

  @Property({ type: "json" })
  stillLearning: string[] = [];

  @Property({ type: "json" })
  learned: string[] = [];

  @Property({ type: "json" })
  actionsHistory: string[] = [];

  @Property({ default: 0 })
  learningMode: number = 0;
}

export default LearningState;
