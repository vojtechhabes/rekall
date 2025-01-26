import { MikroORM } from "@mikro-orm/postgresql";
import Set from "../features/set/setEntity.js";
import Card from "../features/card/cardEntity.js";

const orm = await MikroORM.init({
  entities: [Set, Card],
  dbName: "my-db-name",
});

export default orm;
