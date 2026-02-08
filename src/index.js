require("dotenv").config();
const express = require("express");
const { connectProducer } = require("./kafka/producer");
const { startConsumer } = require("./kafka/consumer");
const eventRoutes = require("./api/events");

const app = express();
app.use(express.json());
app.use("/events", eventRoutes);

const PORT = process.env.PORT || 3000;

async function start() {
  await connectProducer();
  await startConsumer();

  app.listen(PORT, () =>
    console.log(`App running on port ${PORT}`)
  );
}

start();

