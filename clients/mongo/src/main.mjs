import { MongoClient } from "mongodb";

const uri = "mongodb://dev:dev@localhost:27017";
const client = new MongoClient(uri);

async function main() {
  await client.connect();
  console.log("Connected to MongoDB");

  await client
    .db("tmp")
    .collection("test")
    .insertOne({ name: "MongoDB", type: "Database" });
  console.log("Inserted document into MongoDB");

  const doc = await client
    .db("tmp")
    .collection("test")
    .findOne({ name: "MongoDB" });
  console.log("Retrieved document:", doc);

  // Clean up
  await client.db("tmp").collection("test").deleteOne({ name: "MongoDB" });
  console.log("Deleted document from MongoDB");

  await client.close();
  console.log("Closed MongoDB connection");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
