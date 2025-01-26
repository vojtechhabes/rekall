import { MikroORM } from "@mikro-orm/postgresql";
import Set from "../features/set/setEntity.js";

const orm = await MikroORM.init({ entities: [Set], dbName: "my-db-name" });

export default orm;
