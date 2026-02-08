# Kafka Event Microservice – Architecture

## 🧱 High-Level Architecture

Client → Express API → Kafka Producer → Kafka Topic → Kafka Consumer → Processed Events API

---

## 🔧 Components

### 1. Client
- Sends HTTP requests using curl/Postman
- Generates user activity events

---

### 2. API Service (Node.js + Express)
- Exposes REST endpoints
- Validates incoming requests
- Sends messages to Kafka

---

### 3. Kafka Producer
- Uses KafkaJS
- Publishes events to Kafka topic: `user-activity-events`
- Each message contains:
  - eventId
  - userId
  - eventType
  - timestamp
  - payload

---

### 4. Apache Kafka
- Acts as a message broker
- Decouples producer and consumer
- Ensures fault tolerance and scalability

---

### 5. Kafka Consumer
- Subscribed to `user-activity-events`
- Belongs to consumer group `user-activity-consumer-group`
- Processes incoming events asynchronously

---

### 6. Event Storage
- In-memory storage (array)
- Stores processed events for retrieval

---

## 🐳 Docker Architecture

- Zookeeper container
- Kafka broker container
- App service container

All services communicate through Docker internal network.

---

## 🔐 Reliability & Scalability
- Kafka handles retries and partitioning
- Consumer groups enable horizontal scaling
- Loose coupling between services

---

## 📈 Future Architecture Improvements
- External database
- Schema registry
- Dead Letter Queue (DLQ)
- Kubernetes deployment

---

## 📌 Summary
This architecture demonstrates a **real-world event-driven microservice** using Kafka, suitable for scalable and distributed systems.
