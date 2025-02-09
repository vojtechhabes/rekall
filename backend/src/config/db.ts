import { MikroORM } from "@mikro-orm/postgresql";

import User from "../features/auth/userEntity.js";
import RefreshToken from "../features/auth/refreshTokenEntity.js";
import Set from "../features/set/setEntity.js";
import Card from "../features/card/cardEntity.js";

const orm = await MikroORM.init({
  entities: [User, RefreshToken, Set, Card],
  dbName: "my-db-name",
});

export default orm;
