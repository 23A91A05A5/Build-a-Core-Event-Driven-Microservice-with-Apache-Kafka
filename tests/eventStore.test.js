const { storeEvent, getAllEvents } = require("../src/store/eventStore");

test("duplicate event is ignored", () => {
  const event = { eventId: "1", userId: "u1" };
  expect(storeEvent(event)).toBe(true);
  expect(storeEvent(event)).toBe(false);
  expect(getAllEvents().length).toBe(1);
});
