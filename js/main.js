(function () {
  'use strict';

  const data = window.GOLDA_JS_PRACTICE;
  if (!data) return;

  function formatProductPrice(amount, currency) {
    const symbol = currency || data.currencySymbol;
    const numericPrice = Math.max(0, Math.round(Number(amount) || 0));
    const formattedDigits = String(numericPrice).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    return formattedDigits + ' ' + symbol;
  }

  function calculateDiscountPrice(basePrice, discountPercent) {
    const cleanPrice = Math.max(0, Number(basePrice) || 0);
    const validPercent = discountPercent > 0 && discountPercent <= 90 ? Number(discountPercent) : 0;
    const discountAmount = Math.round((cleanPrice * validPercent) / 100);
    const finalPrice = cleanPrice - discountAmount;

    return {
      basePrice: cleanPrice,
      discountPercent: validPercent,
      discountAmount: discountAmount,
      finalPrice: finalPrice,
      hasDiscount: validPercent > 0 && discountAmount > 0
    };
  }

  function getProductStatus(product, lowLimit) {
    const limit = typeof lowLimit === 'number' ? lowLimit : data.lowStockLimit;
    const available = Boolean(product && product.inStock) && Number(product.stockCount) > 0;

    if (!available) {
      return 'Нет в наличии (доступен предзаказ следующей партии)';
    }
    if (product.stockCount <= limit) {
      return 'Заканчивается на складе (осталось ' + product.stockCount + ' шт.)';
    }
    return 'В наличии в магазине (' + product.stockCount + ' шт.)';
  }

  function buildProductShortDescription(product) {
    const priceInfo = calculateDiscountPrice(product.price, product.discountPercent);
    const priceLabel = formatProductPrice(priceInfo.finalPrice);
    const statusLabel = getProductStatus(product);
    const freeDeliveryEligible = priceInfo.finalPrice >= data.freeDeliveryThreshold && product.inStock;
    const deliveryNote = freeDeliveryEligible || data.hasSameDayPickup
      ? 'бесплатный самовывоз за 30 минут'
      : 'стандартная доставка';

    return (
      product.title +
      ' [' + product.category + '] — ' +
      priceLabel +
      (priceInfo.hasDiscount ? ' (скидка −' + priceInfo.discountPercent + '%)' : '') +
      ' · ' + statusLabel +
      ' · ' + deliveryNote + '.'
    );
  }

  const featured = data.featuredProduct;
  const featuredDiscount = calculateDiscountPrice(featured.price, featured.discountPercent);
  const featuredStatus = getProductStatus(featured);
  const featuredSummary = buildProductShortDescription(featured);

  console.log('=== GOLDAnaBAlKE: проверка JavaScript (КР №4) ===');
  console.log('Магазин открыт сегодня:', data.isStoreOpenToday && data.hasSameDayPickup);
  console.log('Объект флагманского товара:', featured);
  console.log('Форматированная базовая цена:', formatProductPrice(featured.price));
  console.log('Расчёт скидки:', featuredDiscount, '-> Итого:', formatProductPrice(featuredDiscount.finalPrice));
  console.log('Статус наличия товара:', featuredStatus);
  console.log('Краткое описание:', featuredSummary);

  const summaryRows = data.catalogSamples.map(function (item) {
    const calc = calculateDiscountPrice(item.price, item.discountPercent);
    return {
      Товар: item.title,
      БазоваяЦена: formatProductPrice(item.price),
      Скидка: calc.hasDiscount ? '-' + calc.discountPercent + '%' : '0%',
      ИтоговаяЦена: formatProductPrice(calc.finalPrice),
      Статус: getProductStatus(item)
    };
  });
  console.table(summaryRows);

  const safeStatusNode = document.getElementById('js-safe-status');
  if (safeStatusNode) {
    safeStatusNode.textContent = 'Актуальное предложение дня: ' + featuredSummary;
  }

  window.GOLDA_FUNCTIONS = {
    formatProductPrice: formatProductPrice,
    calculateDiscountPrice: calculateDiscountPrice,
    getProductStatus: getProductStatus,
    buildProductShortDescription: buildProductShortDescription
  };
})();
