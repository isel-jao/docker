import { Redis } from "ioredis";

const redis = new Redis({
  host: "localhost",
  port: 6379,
  username: "dev",
  password: "dev",
  db: 0,
  lazyConnect: true,
});

async function main() {
  await redis.connect();
  console.log("Connected to Redis");

  await redis.set("foo", "bar", "EX", 60);
  console.log("Set key 'foo' with value 'bar' and expiration of 60 seconds");

  const value = await redis.get("foo");
  console.log("Retrieved value for key 'foo':", value);

  await redis.quit();
  console.log("Disconnected from Redis");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
