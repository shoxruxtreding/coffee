/**
 * Soft Bean Coffee Shop — Central Configuration
 * Change only this file when onboarding a new cafe.
 */
export const cafeConfig = {
  cafeName: 'Soft Bean',
  telegramUsername: 'KAFE_USERNAME',
  instagramUrl: 'https://instagram.com/softbean.uz',
  phone: '+998 90 123 45 67',
  phoneHref: 'tel:+998901234567',
  address: {
    uz: "Toshkent sh., Amir Temur shoh ko'chasi, 45-uy",
    ru: 'г. Ташкент, проспект Амира Темура, 45',
  },
  workingHours: {
    uz: 'Har kuni: 09:00 - 23:00',
    ru: 'Ежедневно: 09:00 - 23:00',
  },
  mapLink: 'https://maps.google.com/?q=41.311081,69.279737',
  bookingMessage: {
    uz: 'Salom! Joy bron qilmoqchiman',
    ru: 'Здравствуйте! Хочу забронировать столик',
  },
};

/**
 * Builds the Telegram booking URL with pre-filled text in the active language.
 */
export function getTelegramBookingUrl(lang = 'uz') {
  const message = cafeConfig.bookingMessage[lang] || cafeConfig.bookingMessage.uz;
  return `https://t.me/${cafeConfig.telegramUsername}?text=${encodeURIComponent(message)}`;
}

/**
 * Direct Telegram profile link.
 */
export function getTelegramProfileUrl() {
  return `https://t.me/${cafeConfig.telegramUsername}`;
}
