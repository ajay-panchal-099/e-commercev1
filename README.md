# 🚀 Full-Stack E-Commerce Microservices Platform

[![Java](https://img.shields.io/badge/Java-17-orange?logo=java)](https://www.oracle.com/java/)
[![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.x-brightgreen?logo=springboot)](https://spring.io/projects/spring-boot)
[![React](https://img.shields.io/badge/React-18.x-blue?logo=react)](https://reactjs.org/)
[![Kafka](https://img.shields.io/badge/Apache%20Kafka-Distributed-black?logo=apachekafka)](https://kafka.apache.org/)
[![Docker](https://img.shields.io/badge/Docker-Containerized-blue?logo=docker)](https://www.docker.com/)

A production-ready, distributed event-driven e-commerce platform built with Spring Boot microservices and a React frontend. This project demonstrates modern architectural patterns like **Microservices**, **Event Souring**, **Caching**, and **Containerization**.

## ✨ Features

- **Distributed Architecture**: Each service is independently deployable and scalable.
- **Event-Driven Communication**: Real-time asynchronous communication using Apache Kafka.
- **Robust Authentication**: Secure identity management with JWT and Spring Security.
- **Scalable Databases**: Hybrid approach using PostgreSQL for relational data and MongoDB for product catalogs.
- **Caching**: High-performance caching with Redis for product data.
- **Comprehensive Monitoring**: Full-stack observability with Prometheus and Grafana.
- **Containerized**: Fully orchestrated using Docker Compose and Kubernetes manifests.

## 🏗️ System Architecture

| Service | Responsibility | Tech Stack | Port |
| :--- | :--- | :--- | :--- |
| **Auth Service** | User Identity, JWT Generation, RBAC | Spring Boot, PostgreSQL | `8081` |
| **Product Service** | Catalog Management, Redis Caching | Spring Boot, MongoDB, Redis | `8082` |
| **Order Service** | Transaction Management, Kafka Producer | Spring Boot, PostgreSQL, Kafka | `8083` |
| **Payment Service** | Payment Simulation, Kafka Consumer | Spring Boot, Kafka | `8084` |
| **Notification Service** | Event-based Alerts, Email Simulation | Spring Boot, Kafka | `8085` |
| **Frontend** | Responsive UI/UX | React, Vite, TailwindCSS | `5173` |

## 🚀 Getting Started

### Prerequisites

- **Java 17** or higher
- **Docker & Docker Compose**
- **Node.js** (v16+) & **npm**

### 1. Spin up Infrastructure

Start the backing services (Databases, Kafka, Redis, Monitoring) using Docker Compose:

```bash
cd infra
docker compose up -d
```

### 2. Run the Backend

You can run each microservice using Maven or your favorite IDE.

```bash
# Build the entire project
mvn clean install

# Launch services from the root (in separate terminals)
java -jar backend/auth-service/target/auth-service-0.0.1-SNAPSHOT.jar
java -jar backend/product-service/target/product-service-0.0.1-SNAPSHOT.jar
java -jar backend/order-service/target/order-service-0.0.1-SNAPSHOT.jar
java -jar backend/payment-service/target/payment-service-0.0.1-SNAPSHOT.jar
java -jar backend/notification-service/target/notification-service-0.0.1-SNAPSHOT.jar
```

### 3. Launch the Frontend

```bash
cd frontend
npm install
npm run dev
```

## 📊 Observability

- **Grafana**: http://localhost:3000 (Default: `admin/admin`)
- **Prometheus**: http://localhost:9090
- **Swagger UI**:
  - Auth: `http://localhost:8081/swagger-ui/index.html`
  - Product: `http://localhost:8082/swagger-ui/index.html`
  - Order: `http://localhost:8083/swagger-ui/index.html`

## ☸️ Kubernetes

Deployment manifests are located in `infra/k8s/`.

```bash
kubectl apply -f infra/k8s/infra.yaml
kubectl apply -f infra/k8s/services.yaml
```

## 📜 License

Distributed under the MIT License. See `LICENSE` for more information.
