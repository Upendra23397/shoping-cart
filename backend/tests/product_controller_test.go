package tests

import (
    "net/http"
    "net/http/httptest"
    "testing"

    "github.com/gin-gonic/gin"
    "github.com/stretchr/testify/assert"
    "github.com/yourusername/ecommerce-app/backend/internal/controllers"
    "github.com/yourusername/ecommerce-app/backend/internal/models"
)

func setupRouter() *gin.Engine {
    router := gin.Default()
    productController := controllers.NewProductController()
    router.POST("/products", productController.CreateProduct)
    router.GET("/products", productController.ListProducts)
    return router
}

func TestCreateProduct(t *testing.T) {
    router := setupRouter()

    newProduct := models.Product{Name: "Test Product", Price: 10.99}
    w := httptest.NewRecorder()
    req, _ := http.NewRequest("POST", "/products", nil) // Add JSON body as needed

    router.ServeHTTP(w, req)

    assert.Equal(t, http.StatusCreated, w.Code)
}

func TestListProducts(t *testing.T) {
    router := setupRouter()

    w := httptest.NewRecorder()
    req, _ := http.NewRequest("GET", "/products", nil)

    router.ServeHTTP(w, req)

    assert.Equal(t, http.StatusOK, w.Code)
}