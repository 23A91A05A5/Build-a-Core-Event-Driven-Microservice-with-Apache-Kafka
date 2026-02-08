const processedEvents = new Map();

function storeEvent(event) {
  if (processedEvents.has(event.eventId)) {
    return false;
  }
  processedEvents.set(event.eventId, event);
  return true;
}

function getAllEvents() {
  return Array.from(processedEvents.values());
}

module.exports = { storeEvent, getAllEvents };
