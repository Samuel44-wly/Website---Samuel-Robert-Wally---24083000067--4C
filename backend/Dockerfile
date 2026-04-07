# Stage 1: Development
FROM golang:1.22-alpine AS development

WORKDIR /app

# Install air for hot reload
RUN go install github.com/cosmtrek/air@latest

COPY go.mod go.sum ./
RUN go mod download

COPY . .

# Run air
CMD ["air", "-c", ".air.toml"]

# Stage 2: Builder
FROM golang:1.22-alpine AS builder

WORKDIR /app

COPY go.mod go.sum ./
RUN go mod download

COPY . .

# Build the Go application
RUN CGO_ENABLED=0 GOOS=linux go build -o main ./main.go

# Stage 3: Production
FROM alpine:latest AS production

WORKDIR /root/

# Copy the Pre-built binary file from the previous stage
COPY --from=builder /app/main .

# Expose port
EXPOSE 8080

# Command to run the executable
CMD ["./main"]
