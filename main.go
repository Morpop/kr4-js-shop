package main

import "fmt"

type Product struct {
	ID              string
	Title           string
	Category        string
	Price           int
	DiscountPercent int
	StockCount      int
	InStock         bool
}

func CalculateDiscountPrice(basePrice int, discountPercent int) (int, int) {
	if basePrice < 0 {
		basePrice = 0
	}
	if discountPercent < 0 || discountPercent > 90 {
		discountPercent = 0
	}
	discountAmount := (basePrice*discountPercent + 50) / 100
	finalPrice := basePrice - discountAmount
	return discountAmount, finalPrice
}

func GetProductAvailability(product Product, lowStockLimit int) string {
	if lowStockLimit <= 0 {
		lowStockLimit = 5
	}
	if !product.InStock || product.StockCount <= 0 {
		return "Нет в наличии (доступен предзаказ следующей партии)"
	}
	if product.StockCount <= lowStockLimit {
		return fmt.Sprintf("Заканчивается на складе (осталось %d шт.)", product.StockCount)
	}
	return fmt.Sprintf("В наличии в магазине (%d шт.)", product.StockCount)
}

func main() {
	products := []Product{
		{
			ID:              "keyboard",
			Title:           "Механическая клавиатура Key Pro 75%",
			Category:        "Клавиатуры и мыши",
			Price:           8900,
			DiscountPercent: 10,
			StockCount:      14,
			InStock:         true,
		},
		{
			ID:              "mouse",
			Title:           "Беспроводная мышь Pulse Air Wireless",
			Category:        "Клавиатуры и мыши",
			Price:           6500,
			DiscountPercent: 17,
			StockCount:      4,
			InStock:         true,
		},
		{
			ID:              "laptop",
			Title:           "Ультрабук AeroBook 14 OLED (16 / 512 ГБ)",
			Category:        "Мониторы и ноутбуки",
			Price:           69900,
			DiscountPercent: 0,
			StockCount:      0,
			InStock:         false,
		},
	}

	for _, product := range products {
		discountAmount, finalPrice := CalculateDiscountPrice(product.Price, product.DiscountPercent)
		status := GetProductAvailability(product, 5)
		fmt.Printf("%s — %d ₽ (скидка %d ₽) | %s\n", product.Title, finalPrice, discountAmount, status)
	}
}
