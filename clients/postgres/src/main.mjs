import { Client } from "pg";

const POSTGRES_HOST = process.env.POSTGRES_HOST || "localhost";
const POSTGRES_PORT = process.env.POSTGRES_PORT || 5432;
const POSTGRES_USER = process.env.POSTGRES_USER || "dev";
const POSTGRES_PASSWORD = process.env.POSTGRES_PASSWORD || "dev";
const POSTGRES_DB = process.env.POSTGRES_DB || "dev";

const client = new Client({
  host: POSTGRES_HOST,
  port: POSTGRES_PORT,
  user: POSTGRES_USER,
  password: POSTGRES_PASSWORD,
  database: POSTGRES_DB,
});

async function main() {
  await client.connect();
  console.log("Connected to PostgreSQL database");

  {
    const res = await client.query("SELECT NOW()");
    console.log("Current time from PostgreSQL:", res.rows[0].now);
  }

  {
    const res = await client.query("SELECT version()");
    console.log("PostgreSQL version:", res.rows[0].version);
  }

  {
    const res = await client.query("SELECT * FROM pg_stat_activity");
    console.log("Current connections to PostgreSQL:");
  }

  await client.end();
}

main().catch((err) => {
  console.error("Error:", err);
  process.exit(1);
});
