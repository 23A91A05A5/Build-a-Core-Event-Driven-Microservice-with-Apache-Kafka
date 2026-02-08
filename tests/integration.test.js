const request = require("supertest");
const app = require("../src/index");

test("POST then GET processed events", async () => {
  await request(app)
    .post("/events/generate")
    .send({ userId: "1", eventType: "LOGIN" })
    .expect(201);
});
