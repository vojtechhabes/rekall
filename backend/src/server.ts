import express from "express";
import errorHandler from "./middlewares/errorHandler.js";
import apiRouter from "./features/apiRouter.js";
import webhookRouter from "./features/webhookRouter.js";
import cors from "cors";
import "dotenv/config";

import orm from "./config/db.js";

const app = express();
const port = Number(process.env.PORT) || 3000;

app.use("/webhook", webhookRouter);

app.use(cors());
app.use(express.json());

app.use("/api/v1", apiRouter);
app.use((req, res, next) => {
  res.status(404).json({
    code: "NOT_FOUND",
    message: "Resource not found.",
  });
});
app.use(errorHandler);

await app.listen(port);
console.log(`Server is running on ports ${port}.`);

await orm.connect();
console.log(`Connected to database ${orm.config.get("dbName")}.`);

if (process.argv.includes("--refresh-db")) {
  await orm.schema.refreshDatabase();
  console.log("Database schema has been refreshed.");
}
