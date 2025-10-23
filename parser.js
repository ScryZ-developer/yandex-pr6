// @todo: напишите здесь код парсера

// Парсинг мета-информации страницы
function parseMeta() {
  const meta = {
    language: document.documentElement.lang, // язык страницы
    title: '', // заголовок страницы
    keywords: [], // ключевые слова
    description: '', // описание страницы
    opengraph: {} // мета-теги opengraph
  };
}

// Парсинг информации о продукте
function parseProduct() {
  const product = {
    id: '', // id продукта
    photo: [], // фотографии продукта
    isLiked: false, // является ли продукт "лайкнутым"
    title: '', // название продукта
    tags: {
      category: [], // категории продукта
      badge: '', // бирка продукта
      discount: '' // скидка на продукт
    },
    price: '', // цена с учетом скидки
    oldPrice: '', // цена без скидки
    sizeOfDiscount: '', // размер скидки
    currency: '', // Валюта
    properties: {}, // Свойства товара
    description: '', // Описание
  };
}

// Парсинг дополнительных товаров
function parseSuggested() {
  
}

function parsePage() {
    return {
        meta: {},
        product: {},
        suggested: [],
        reviews: []
    };
}

window.parsePage = parsePage;