#!/bin/bash
# Load .env from project root, then start Spring Boot
set -a
source "$(dirname "$0")/../.env"
set +a
./mvnw spring-boot:run