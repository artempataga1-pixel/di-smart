export const SITE = {
  name: "Di-SMART",
  fullName: "Di-SMART Electronics",
  tagline: "Техника Apple, Samsung и аксессуары",
  description:
    "Интернет-магазин смартфонов, ноутбуков, планшетов и аксессуаров Apple, Samsung и аксессуары в Минске. Доставка по Беларуси.",
  phone: "+375 44 555 66 65",
  phoneHref: "tel:+375445556665",
  hours: "Приём заказов по телефону: ПН–ВС 09:00–21:00 · заказы через корзину — круглосуточно",
  /** Когда менеджер перезванивает по заявкам — те же часы, что и `hours`. */
  managerHours: "ежедневно с 9:00 до 21:00",
  telegramUrl: "https://t.me/dismart_by",
  viberUrl: "viber://chat?number=%2B375445556665",
  telegramLabel: "@dismart_by",
  instagramUrl: "https://instagram.com/dismart.by",
  instagramLabel: "dismart.by",
} as const;

/** Продавец — данные от владельца магазина (ответ на аудит, 25.11.2026). */
export const SELLER = {
  name: "ООО «СпрентоТрейд»",
  unp: "692193694",
  registration: "Свидетельство о государственной регистрации от 29.10.2021, выдано Минским райисполкомом",
} as const;

/** Условия покупки — подтверждены владельцем магазина. */
export const STORE_TERMS = {
  warrantyMonths: 12,
  warranty: "Гарантия 12 месяцев на всю технику",
  payment: "Оплата наличными или картой при получении",
  deliveryMinsk: "По Минску в пределах МКАД — бесплатно, в день заказа",
  deliveryBelarus: "По Беларуси — 20 BYN, на следующий день, до двери",
  deliveryTimeNote: "Точное время доставки менеджер сообщит после оформления заказа.",
  callback: "Перезвоним в течение 15 минут",
  /** Сервисный центр для гарантийного обслуживания. Самовывоза нет. */
  serviceCenterName: "«Мобайлрем»",
  serviceCenterAddress: "Минск, ул. М. Богдановича, 118, ТД «Некрасовский», 3 этаж, офис 306",
} as const;
