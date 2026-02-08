# Kafka Event Microservice

## 📌 Project Overview
This project is a **Kafka-based event-driven microservice** built using **Node.js, Express, Docker, and Apache Kafka**.
It demonstrates how events are produced, consumed, and processed asynchronously using Kafka.

The service exposes REST APIs to:
- Generate user activity events
- Consume events from Kafka
- View processed events

This project is suitable for **learning Kafka**, **college submissions**, and **resume projects**.

---

## 🏗️ Tech Stack
- Node.js
- Express.js
- Apache Kafka
- KafkaJS
- Docker & Docker Compose
- Jest & Supertest (testing)

---

## ⚙️ Architecture
- Producer API publishes events to Kafka topic
- Kafka broker handles messaging
- Consumer service listens to topic and processes events
- Processed events are stored in memory and exposed via API

(Refer to `architecture.md` for detailed explanation)

---

## 🚀 API Endpoints

### 1. Generate Event
**POST** `/events/generate`

```json
{
  "userId": "user1",
  "eventType": "LOGIN",
  "payload": {
    "browser": "chrome"
  }
}
```

**Response**
```json
{
  "eventId": "uuid"
}
```

---

### 2. Get Processed Events
**GET** `/events/processed`

**Response**
```json
[
  {
    "eventId": "uuid",
    "userId": "user1",
    "eventType": "LOGIN",
    "timestamp": "ISO_DATE",
    "payload": {
      "browser": "chrome"
    }
  }
]
```

---

## 🐳 Running the Project

```bash
docker compose up --build
```

Access API at:
```
http://localhost:3000
```

---

## ✅ Features
- Event-driven architecture
- Kafka producer & consumer
- Dockerized environment
- Scalable microservice design

---

## 📌 Future Enhancements
- Persistent database (MongoDB/Postgres)
- Retry & Dead Letter Queue
- Authentication & authorization
- Metrics and monitoring

---

## 👨‍💻 Author
Prasheela Koppala
