package main

import (
    "github.com/gin-gonic/gin"
    "ecommerce-app/backend/internal/routes"
)

func SetupRouter() *gin.Engine {
    router := gin.Default()
    
    // Set up routes
    routes.RegisterRoutes(router)
    
    return router
}

func main() {
    router := SetupRouter()
    router.Run(":8080") // Start the server on port 8080
}