(function () {
  'use strict';

  const storeTitle = 'GOLDAnaBAlKE';
  const currencySymbol = '₽';
  const defaultPromoDiscountPercent = 10;
  const freeDeliveryThreshold = 10000;
  const lowStockLimit = 5;
  const isStoreOpenToday = true;
  const hasSameDayPickup = true;

  const featuredProduct = {
    id: 'keyboard',
    title: 'Механическая клавиатура Key Pro 75%',
    brand: 'GOLDAnaBAlKE Gear',
    category: 'Клавиатуры и мыши',
    price: 8900,
    discountPercent: 10,
    stockCount: 14,
    inStock: true,
    isFeatured: true,
    warrantyMonths: 24,
    connection: 'Bluetooth 5.2 / 2.4 ГГц / USB-C',
    dimensions: {
      widthMm: 322,
      depthMm: 136,
      weightGrams: 820
    }
  };

  const catalogSamples = [
    featuredProduct,
    {
      id: 'mouse',
      title: 'Беспроводная мышь Pulse Air Wireless',
      brand: 'GOLDAnaBAlKE Gear',
      category: 'Клавиатуры и мыши',
      price: 6500,
      discountPercent: 17,
      stockCount: 4,
      inStock: true,
      isFeatured: true,
      warrantyMonths: 24,
      connection: 'Радиоканал 2.4 ГГц / USB-C'
    },
    {
      id: 'headset',
      title: 'Беспроводные наушники Studio ANC Max',
      brand: 'GOLDAnaBAlKE Audio',
      category: 'Аудио и стриминг',
      price: 14500,
      discountPercent: 18,
      stockCount: 9,
      inStock: true,
      isFeatured: true,
      warrantyMonths: 24,
      connection: 'Bluetooth 5.3 / USB-C / 3.5 мм'
    },
    {
      id: 'laptop',
      title: 'Ультрабук AeroBook 14 OLED (16 / 512 ГБ)',
      brand: 'GOLDAnaBAlKE Systems',
      category: 'Мониторы и ноутбуки',
      price: 69900,
      discountPercent: 0,
      stockCount: 0,
      inStock: false,
      isFeatured: false,
      warrantyMonths: 24,
      connection: 'Wi-Fi 6E / Bluetooth 5.3 / USB4'
    }
  ];

  window.GOLDA_JS_PRACTICE = {
    storeTitle: storeTitle,
    currencySymbol: currencySymbol,
    defaultPromoDiscountPercent: defaultPromoDiscountPercent,
    freeDeliveryThreshold: freeDeliveryThreshold,
    lowStockLimit: lowStockLimit,
    isStoreOpenToday: isStoreOpenToday,
    hasSameDayPickup: hasSameDayPickup,
    featuredProduct: featuredProduct,
    catalogSamples: catalogSamples
  };
})();
