const { Kafka } = require("kafkajs");
const { storeEvent } = require("../store/eventStore");

const kafka = new Kafka({
  brokers: [process.env.KAFKA_BROKERS],
});

const consumer = kafka.consumer({
  groupId: process.env.KAFKA_GROUP_ID,
});

async function startConsumer() {
  await consumer.connect();
  await consumer.subscribe({
    topic: process.env.KAFKA_TOPIC,
    fromBeginning: true,
  });

  await consumer.run({
    eachMessage: async ({ message }) => {
      try {
        const event = JSON.parse(message.value.toString());

        const isNew = storeEvent(event);
        if (isNew) {
          console.log(
            `Processed event → ${event.eventId} | ${event.userId} | ${event.eventType}`
          );
        }
      } catch (err) {
        console.error("Malformed message", err.message);
      }
    },
  });
}

module.exports = { startConsumer };
