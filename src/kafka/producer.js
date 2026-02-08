const { Kafka } = require("kafkajs");

const kafka = new Kafka({
  brokers: [process.env.KAFKA_BROKERS],
});

const producer = kafka.producer();

async function connectProducer() {
  await producer.connect();
}

async function publishEvent(event) {
  await producer.send({
    topic: process.env.KAFKA_TOPIC,
    messages: [{ value: JSON.stringify(event) }],
  });
}

module.exports = { connectProducer, publishEvent };
