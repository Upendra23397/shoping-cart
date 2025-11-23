package routes

import (
    "github.com/gin-gonic/gin"
    "ecommerce-app/backend/internal/controllers"
)

func SetupRoutes(router *gin.Engine, productController *controllers.ProductController) {
    api := router.Group("/api")
    {
        api.POST("/products", productController.CreateProduct)
        api.GET("/products", productController.ListProducts)
        api.GET("/products/:id", productController.GetProduct)
    }
}