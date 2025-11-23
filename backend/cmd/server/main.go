package main

import (
    "ecommerce-app/backend/internal/app"
    "log"
)

func main() {
    server := app.NewServer()
    if err := server.Run(); err != nil {
        log.Fatalf("Failed to run server: %v", err)
    }
}