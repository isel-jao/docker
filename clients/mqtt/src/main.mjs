import mqtt from "mqtt";

// to create a client, go to "http://localhost:18083/" login with "admin:public" and go o authentication users and create a new user with username "dev" and password "dev"

async function main() {
  const client = mqtt.connect("mqtt://localhost:1883", {
    username: "dev",
    password: "dev",
    clientId: "public",
  });
  await new Promise((resolve, reject) => {
    client.on("connect", resolve);
    client.on("error", reject);
  });
  console.log("Connected to MQTT broker");
  client.subscribe("test/topic", (err) => {
    if (err) {
      console.error("Failed to subscribe to topic:", err);
    } else {
      console.log("Subscribed to topic: test/topic");
    }
  });
  client.on("message", (topic, message) => {
    console.log(`Received message on topic ${topic}: ${message.toString()}`);
  });
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
