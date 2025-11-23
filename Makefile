# Makefile

.PHONY: build run test docker

build:
	go build -o backend/cmd/server/main backend/cmd/server/main.go

run: build
	./backend/cmd/server/main

test:
	go test ./...

docker:
	docker-compose up --build