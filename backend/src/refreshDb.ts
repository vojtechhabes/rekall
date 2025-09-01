import orm from "./config/db.js";
import "dotenv/config";

const refreshDatabase = async () => {
  try {
    console.log("Connecting to the database...");
    await orm.connect();
    console.log("Connected to the database.");

    console.log("Refreshing database schema...");
    await orm.schema.refreshDatabase();
    console.log("Database schema has been refreshed successfully.");
  } catch (error) {
    console.error("Failed to refresh database:", error);
    process.exit(1);
  } finally {
    if (await orm.isConnected()) {
      await orm.close();
      console.log("Database connection closed.");
    }
  }
};

refreshDatabase();
