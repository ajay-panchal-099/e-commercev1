# 🚀 Full-Stack E-Commerce Microservices Platform

[![Java](https://img.shields.io/badge/Java-17-orange?logo=java)](https://www.oracle.com/java/)
[![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.x-brightgreen?logo=springboot)](https://spring.io/projects/spring-boot)
[![React](https://img.shields.io/badge/React-18.x-blue?logo=react)](https://reactjs.org/)
[![Kafka](https://img.shields.io/badge/Apache%20Kafka-Distributed-black?logo=apachekafka)](https://kafka.apache.org/)
[![Docker](https://img.shields.io/badge/Docker-Containerized-blue?logo=docker)](https://www.docker.com/)

A production-ready, distributed event-driven e-commerce platform built with Spring Boot microservices. This project demonstrates modern architectural patterns like **Microservices**, **Event Souring**, **Caching**, and **Containerization**.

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

## Infrastructure

- **Kafka & Zookeeper**: Event Streaming
- **Redis**: Caching
- **Postgres**: Relational DB (Auth, Order)
- **MongoDB**: NoSQL DB (Product)
- **Prometheus & Grafana**: Observability (Ports 9090, 3000)

## Getting Started

### Prerequisites
- Java 17
- Docker & Docker Compose
- Node.js & npm

### 1. Start Infrastructure
Run the following command to start all backing services (DBs, Kafka, Redis, Monitoring):

```bash
cd infra
docker-compose up -d
```

### 2. Build and Run Microservices

You can run each service via your IDE or using Maven.

```bash
# Build all
mvn clean install

# Run Services (in separate terminals)
java -jar backend/auth-service/target/auth-service-0.0.1-SNAPSHOT.jar
java -jar backend/product-service/target/product-service-0.0.1-SNAPSHOT.jar
java -jar backend/order-service/target/order-service-0.0.1-SNAPSHOT.jar
java -jar backend/payment-service/target/payment-service-0.0.1-SNAPSHOT.jar
java -jar backend/notification-service/target/notification-service-0.0.1-SNAPSHOT.jar
```

### 3. Run Frontend

```bash
cd frontend
npm install
npm run dev
```

### 4. Verification

1.  **Login/Register**: Create an account on the frontend.
2.  **Admin**: Add products via `/admin`.
3.  **Shop**: Add items to cart and checkout.
4.  **Observe**: Check logs for "Order Placed", "Payment Processed", "Email Sent".
5.  **Grafana**: Visit `http://localhost:3000` (admin/admin) to view metrics.

## API Documentation
Swagger UI for each service:
- Auth: http://localhost:8081/swagger-ui/index.html
- Product: http://localhost:8082/swagger-ui/index.html
- Order: http://localhost:8083/swagger-ui/index.html

## Kubernetes Deployment
Manifests are available in `infra/k8s/`.

```bash
kubectl apply -f infra/k8s/infra.yaml
kubectl apply -f infra/k8s/services.yaml
```
*Note: Ensure you build and load docker images into your K8s cluster (e.g., Kind/Minikube) before applying.*
