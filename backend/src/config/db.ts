import { MikroORM } from "@mikro-orm/postgresql";

import User from "../features/auth/userEntity.js";
import RefreshToken from "../features/auth/refreshTokenEntity.js";
import Set from "../features/set/setEntity.js";
import Card from "../features/card/cardEntity.js";
import Folder from "../features/folder/folderEntity.js";
import LearningState from "../features/set/learningStateEntity.js";

const orm = await MikroORM.init({
  entities: [User, RefreshToken, Set, Card, Folder, LearningState],
  dbName: process.env.DB_NAME || "flashcards",
  host: process.env.DB_HOST,
  port: process.env.DB_PORT ? Number(process.env.DB_PORT) : undefined,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
});

await orm.em.getConnection().execute("CREATE EXTENSION IF NOT EXISTS vector");

export default orm;
