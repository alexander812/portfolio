// Only public operator information belongs here. Do not add credentials.
export const portfolioChatUrl = import.meta.env.PUBLIC_CHAT_URL?.trim();

export const siteOwner = {
  name: {
    en: import.meta.env.SITE_OPERATOR_NAME_EN || 'Aleksandr Smirnov',
    ru: import.meta.env.SITE_OPERATOR_NAME_RU || 'Александр Смирнов',
  },
  email: import.meta.env.SITE_CONTACT_EMAIL || 'a.s.smirnoff@gmail.com',
  telegramUrl: 'https://t.me/cflorum_portfolio_bot',
  postalAddress: import.meta.env.SITE_OPERATOR_POSTAL_ADDRESS || '',
};
