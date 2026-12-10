// ===== НАСТРОЙКИ БИЗНЕСА — меняйте только этот файл =====
window.CARD = {
  slug: "urban-shashlyk",        // уникальное имя латиницей (не менять после запуска)

  name: "Urban",
  description: "Самые лучшие шашлыки",
  phone: "+77080156363",
  address: "шоссе Коргалжын 37",

  // Пустая ссылка = кнопки на странице нет.
  twogis: "",                    // ← ВСТАВЬТЕ ссылку на страницу Urban в 2ГИС (вида https://2gis.kz/astana/firm/...)
  instagram: "https://www.instagram.com/urban_shashlyk",
  tiktok: "https://www.tiktok.com/@urban_shashlyk",

  theme: "light",                // стартовый вид: "light" или "dark" (владелец меняет в кабинете)
  accent: "",                    // необязательно: свой цвет кнопок и номера, например "#e8590c"

  // Секретный код для первого создания логина и пароля в кабинете. Знаете только вы.
  setupCode: "urban-k7x4m9",

  // Общая статистика и тема для всех телефонов — см. README, шаг 4.
  firebase: { projectId: "", apiKey: "" }
};
