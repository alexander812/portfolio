import type { Locale, LegalSection } from '../i18n';
import { portfolioChatUrl, portfolioTelegramBot } from '../config/site';

type Section = { title: string; paragraphs: string[]; links?: { label: string; href: string }[] };
type Document = { title: string; lead: string; sections: Section[] };
type LegalCopy = {
  navigation: string;
  back: string;
  updated: string;
  email: string;
  address: string;
  owner: string;
  shortPrivacy: string;
  clearLanguage: string;
  languageCleared: string;
  labels: Record<LegalSection, string>;
  documents: Record<LegalSection, Document>;
};

export const legalCopy: Record<Locale, LegalCopy> = {
  "ru": {
    "navigation": "Документы сайта",
    "back": "Вернуться к портфолио",
    "updated": portfolioChatUrl ? "Редакция от 16 декабря 2026 года" : "Редакция от 1 декабря 2026 года",
    "email": "По вопросам персональных данных",
    "address": "Почтовый адрес для обращений",
    "owner": "Владелец сайта",
    "shortPrivacy": "Данные",
    "clearLanguage": "Сбросить сохранённый выбор языка",
    "languageCleared": "Сохранённый выбор языка удалён.",
    "labels": {
      "privacy": "Конфиденциальность",
      "cookies": "Данные в браузере",
      "legal": "Владелец сайта"
    },
    "documents": {
      "privacy": {
        "title": "Политика обработки персональных данных",
        "lead": "Как обрабатываются данные при просмотре портфолио и обращении через Telegram или email.",
        "sections": [
          {
            "title": "Кто отвечает за обработку",
            "paragraphs": [
              "Владелец сайта и контакт для запросов указаны в начале страницы. Обращайтесь по этому адресу, чтобы уточнить обработку своих данных, запросить доступ, исправление или удаление."
            ]
          },
          {
            "title": "Просмотр сайта",
            "paragraphs": [
              "Страницы, изображения и шрифты предоставляются хостингом GitHub Pages. При обращении к нему GitHub регистрирует IP-адрес посетителя в целях безопасности; технические сведения о запросе обрабатываются по условиям этого сервиса.",
              "Данные используются для предоставления страниц и защиты инфраструктуры. На сайте не подключены рекламные пиксели, системы записи действий посетителей или собственная система веб-аналитики."
            ],
            "links": [
              {
                "label": "Как GitHub Pages обрабатывает IP-адреса",
                "href": "https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages"
              },
              {
                "label": "Политика конфиденциальности GitHub",
                "href": "https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement"
              }
            ]
          },
          {
            "title": "Выбор языка",
            "paragraphs": [
              "После явного переключения языка в sessionStorage браузера сохраняется только значение en или ru. Оно нужно для выбранного отображения сайта в рамках сеанса вкладки и не отправляется владельцу сайта как отдельный идентификатор. Подробнее и кнопка сброса находятся на странице «Данные в браузере»."
            ]
          },
          {
            "title": "Переписка",
            "paragraphs": [
              "Для связи на сайте размещена обычная ссылка на @cflorum_portfolio_bot. Она открывает внешний сервис Telegram. Ссылка открывается после перехода посетителя.",
              "После начала взаимодействия с ботом Telegram может предоставить ему ваш Telegram ID, имя, фамилию и username при наличии, а также сообщения и вложения, которые вы решите отправить. Эти данные используются для рассмотрения обращения, ответа и обсуждения предложенной работы или проекта. Условия обработки самим Telegram определяет его политика.",
              "Можно также написать напрямую на email ниже. Ссылка открывает вашу почтовую программу и не отправляет письмо автоматически. Имя, адрес отправителя, текст и вложения поступят владельцу через почтовые сервисы.",
              "Основанием для ответа и обсуждения могут служить необходимые действия для заключения или исполнения договора с вами либо законный интерес в ответе на обращение, когда он применим и совместим с вашими правами. Если конкретная обработка требует согласия, оно должно быть получено отдельно. Один переход по ссылке не является общим согласием на обработку для любых целей.",
              "Не отправляйте пароли, платёжные реквизиты, паспортные и медицинские сведения или лишние данные других людей. Обращение не публикуется на сайте и не подписывает вас на рекламную рассылку."
            ],
            "links": [
              {
                "label": "Политика конфиденциальности Telegram",
                "href": "https://telegram.org/privacy"
              },
              {
                "label": "Политика конфиденциальности Google — провайдера указанной почты",
                "href": "https://policies.google.com/privacy"
              }
            ]
          },
          ...(portfolioChatUrl ? [{
            title: "Чат-ассистент",
            paragraphs: [
              "При открытии чата netcup обслуживает соединение с сервером агента. Сервер использует IP-адрес для ограничения частоты запросов и cookie для восстановления сессии.",
              "Для ответа или выбора темы сервер может отправить текст текущего сообщения в API DeepSeek. Распознанные email и имена пользователей Telegram обрабатываются на сервере чата. Файлы веб-чата могут сохраняться на сервере netcup. Для связи с Александром используйте email или Telegram.",
              "История чата остаётся в памяти сервера до двух часов бездействия. Вложения старше двух часов удаляются при очередной очистке на сервере.",
              ...(portfolioTelegramBot ? ["В Telegram-боте сервер использует ID личного чата для сессии и ограничения частоты запросов. История сессии хранится на сервере до двух часов бездействия. После подтверждения сводка заявки, выбранный контакт и последнее вложение поступают Александру в личный чат Telegram. В веб-чате вложение отправляется Александру в Telegram только при выборе этой опции. При сбое доставки файл сохраняется на сервере netcup."] : [])
            ],
            links: [{ label: "Условия API DeepSeek", href: "https://cdn.deepseek.com/policies/en-US/deepseek-open-platform-terms-of-service.html" }]
          }] : []),
          {
            "title": "Получатели и международная обработка",
            "paragraphs": [
              "В предоставлении страниц участвует GitHub; в общении через бота — Telegram и владелец бота; в доставке писем — Google и почтовый провайдер отправителя. Эти сервисы могут обрабатывать сведения за пределами России и ЕЭЗ в соответствии со своими условиями. Для сведений о конкретном обращении, его получателях и применимых гарантиях напишите владельцу.",
              "Обычные облачные сообщения Telegram не являются Secret Chats со сквозным шифрованием. Не используйте этот канал для секретов или информации, требующей специального защищённого обмена."
            ]
          },
          {
            "title": "Сроки хранения",
            "paragraphs": [
              "Выбор языка используется в рамках сеанса вкладки и может быть сброшен в любое время. GitHub хранит инфраструктурные журналы по своим правилам; код сайта не устанавливает для них собственного срока.",
              "Обращения в Telegram и почтовая переписка хранятся, пока необходимы для ответа и последующего обсуждения, а далее — при наличии основания для исполнения договора, выполнения закона или защиты прав. При прекращении такой необходимости данные подлежат удалению. Для уточнения срока по вашему обращению или удаления напишите владельцу. Удаление данных у внешних сервисов также зависит от их правил."
            ]
          },
          {
            "title": "Ваши права",
            "paragraphs": [
              "В зависимости от применимого законодательства вы можете запросить сведения об обработке и доступ к данным, их исправление, удаление или ограничение обработки, возразить против неё и получить переносимую копию там, где это право предусмотрено. Если обработка основана на согласии, его можно отозвать; это не отменяет законность предшествующей обработки.",
              "Укажите, какого сообщения или данных касается запрос. Для почтового обращения по возможности напишите с прежнего адреса; для Telegram укажите username или дату обращения, если они известны. Для защиты данных может понадобиться соразмерная проверка личности. Срок ответа и возможные ограничения определяются применимым законом. Вы также можете обратиться в компетентный надзорный орган, в том числе Роскомнадзор или орган защиты данных вашей страны."
            ]
          },
          {
            "title": "Отслеживание, безопасность и изменения",
            "paragraphs": [
              "Сайт не использует данные для межсайтовой поведенческой рекламы и не продаёт обращения. Do Not Track не меняет работу сайта: отслеживание для таких целей здесь не включено. Global Privacy Control не запускает дополнительный сбор данных.",
              "Доступ к обращениям должен быть ограничен целью их обработки; для запросов о безопасности используйте указанный контакт. При существенном изменении обработки будет опубликована новая редакция политики с датой. До использования нового способа сбора будут предоставлены соответствующие сведения."
            ]
          }
        ]
      },
      "cookies": {
        "title": "Данные в браузере",
        "lead": "Как сайт запоминает язык и как удалить эту настройку.",
        "sections": [
          {
            "title": "Языковая настройка",
            "paragraphs": [
              "Ключ portfolio.locale в sessionStorage содержит только en или ru после вашего выбора языка. Настройка используется в рамках сеанса вкладки, без уникального идентификатора и без передачи на сервер.",
              "sessionStorage обычно очищается при завершении сеанса вкладки; восстановление вкладок зависит от браузера. Вы можете сбросить настройку кнопкой ниже или очистить данные сайта в настройках браузера. Обычные ссылки переключения языка работают и без сохранения настройки."
            ]
          },
          {
            "title": "Прежняя настройка",
            "paragraphs": [
              "Предыдущая версия могла хранить portfolio.locale в localStorage без ограничения сеансом. При загрузке портфолио этот прежний ключ удаляется; кнопка ниже также удаляет его. Другие данные браузера и других сайтов не затрагиваются."
            ]
          },
          {
            "title": "Cookies и сторонние технологии",
            "paragraphs": [
              "Код сайта не устанавливает cookies для рекламы или аналитики. Telegram открывается по вашей ссылке.",
              ...(portfolioChatUrl ? ["При открытии чата на сервере агента устанавливается cookie alexander_chat. Она хранит идентификатор, который восстанавливает переписку, и истекает через два часа после последнего запроса к чату. Удалить её можно в настройках браузера."] : []),
              "После перехода в Telegram или другой внешний ресурс его технологии и обработка регулируются правилами соответствующего сервиса. Инфраструктура GitHub Pages также обрабатывает технические сведения по своей политике.",
              "Сохранение явно выбранного языка служит запрошенной настройке интерфейса. Если на сайте появятся дополнительные технологии, требующие согласия или отказа по применимому закону, соответствующий выбор будет предоставлен до их использования."
            ]
          }
        ]
      },
      "legal": {
        "title": "Сведения о владельце сайта",
        "lead": "Профессиональное портфолио Александра Смирнова.",
        "sections": [
          {
            "title": "Связь и содержание",
            "paragraphs": [
              "Для обсуждения вакансии или проекта используйте ссылку на @cflorum_portfolio_bot либо email ниже. По вопросам материалов сайта или персональных данных напишите на email. Конкретные условия работы, стоимость и объём услуг согласуются отдельно.",
              "Описание проектов отражает опыт разработки. Названия и обозначения других организаций используются в контексте этого опыта; их упоминание не означает одобрения или партнёрства с владельцем сайта."
            ]
          },
          {
            "title": "Материалы и внешние ссылки",
            "paragraphs": [
              "Права на материалы и обозначения сохраняются за соответствующими правообладателями. Наличие материала на сайте само по себе не предоставляет лицензию на его повторное использование.",
              "Ссылки на проекты и GitHub ведут на отдельные ресурсы. При переходе ознакомьтесь с их условиями и политиками; настоящие документы описывают это портфолио."
            ]
          }
        ]
      }
    }
  },
  "en": {
    "navigation": "Site documents",
    "back": "Back to the portfolio",
    "updated": portfolioChatUrl ? "Updated 16 December 2026" : "Updated 1 December 2026",
    "email": "Personal data enquiries",
    "address": "Postal address for enquiries",
    "owner": "Site owner",
    "shortPrivacy": "Privacy",
    "clearLanguage": "Clear the saved language choice",
    "languageCleared": "Your saved language choice has been cleared.",
    "labels": {
      "privacy": "Privacy",
      "cookies": "Browser storage",
      "legal": "Site owner"
    },
    "documents": {
      "privacy": {
        "title": "Privacy notice",
        "lead": "How data is handled when you visit this portfolio or get in touch through Telegram or email.",
        "sections": [
          {
            "title": "Who is responsible",
            "paragraphs": [
              "The site owner and contact for personal data enquiries are listed at the beginning of this page. Use this address to ask about processing or request access, correction or deletion."
            ]
          },
          {
            "title": "Visiting the site",
            "paragraphs": [
              "GitHub Pages serves the pages, images and locally hosted fonts. GitHub logs visitors’ IP addresses for security; technical request information is processed under that service’s terms.",
              "This processing supports delivery of the pages and infrastructure security. The site has no advertising pixels, session replay or its own web analytics service."
            ],
            "links": [
              {
                "label": "GitHub Pages and IP address logs",
                "href": "https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages"
              },
              {
                "label": "GitHub Privacy Statement",
                "href": "https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement"
              }
            ]
          },
          {
            "title": "Language choice",
            "paragraphs": [
              "After you choose a language, the browser stores only en or ru in sessionStorage for the tab session. This supports your requested display preference and is not sent to the owner as a separate identifier. The Browser storage page explains this setting and lets you clear it."
            ]
          },
          {
            "title": "Correspondence",
            "paragraphs": [
              "The site links directly to @cflorum_portfolio_bot in the external Telegram service. Telegram opens when you follow the link.",
              "Once you start interacting with the bot, Telegram may provide it with your Telegram ID, name, surname and username where present, along with the messages and attachments you choose to send. This information is used to review the enquiry, respond and discuss the proposed work or project. Telegram’s own processing is governed by its privacy policy.",
              "You can also email the address below directly. The link opens your email application without sending a message automatically. The sender name, address, message and attachments reach the owner through email services.",
              "Responding and discussing work may rely on necessary steps to enter into or perform a contract with you, or a legitimate interest in responding where applicable and compatible with your rights. Processing that requires consent must have it obtained separately. Merely following a link is not blanket consent for any processing purpose.",
              "Do not send passwords, payment credentials, identity documents, medical information or unnecessary information about other people. An enquiry is not published on this site and does not subscribe you to marketing."
            ],
            "links": [
              {
                "label": "Telegram Privacy Policy",
                "href": "https://telegram.org/privacy"
              },
              {
                "label": "Google Privacy Policy — provider of the listed email service",
                "href": "https://policies.google.com/privacy"
              }
            ]
          },
          ...(portfolioChatUrl ? [{
            title: "Chat assistant",
            paragraphs: [
              "When you open the chat, netcup hosts the connection to the assistant. The server uses your IP address to limit request frequency and a cookie to resume your session.",
              "The server may send the text of your current message to the DeepSeek API to answer a question or choose a topic. It handles recognised email addresses and Telegram usernames on the chat server. Web chat files may be stored on the netcup server. Use email or Telegram to reach Aleksandr.",
              "Chat history stays in server memory until two hours of inactivity. Attachments older than two hours are removed at the next server cleanup.",
              ...(portfolioTelegramBot ? ["In the Telegram bot, the server uses your private chat ID to maintain your session and limit request frequency. The server keeps session history until two hours of inactivity. When you confirm submission, the enquiry summary, selected contact and latest attachment are sent to Aleksandr in a private Telegram chat. The web chat sends an attachment to Aleksandr in Telegram only if you select that option. If delivery fails, the file is stored on the netcup server."] : [])
            ],
            links: [{ label: "DeepSeek API terms", href: "https://cdn.deepseek.com/policies/en-US/deepseek-open-platform-terms-of-service.html" }]
          }] : []),
          {
            "title": "Recipients and international processing",
            "paragraphs": [
              "GitHub delivers the pages. Telegram and the bot owner handle bot conversations. Google and the sender’s email provider deliver emails. These services may process information outside Russia and the EEA under their terms. Ask the owner about the recipients and applicable safeguards for a particular enquiry.",
              "Ordinary Telegram cloud messages are not end-to-end encrypted Secret Chats. Do not use this channel for secrets or information requiring a dedicated secure exchange."
            ]
          },
          {
            "title": "Retention",
            "paragraphs": [
              "Your language preference is used for the tab session and can be cleared at any time. GitHub retains infrastructure logs under its policies; this site’s code does not set a separate period for those records.",
              "Telegram enquiries and emails are kept while needed to respond and continue the discussion, and subsequently where a basis exists for performing a contract, complying with law or protecting legal rights. Information should be deleted when no longer needed for those purposes. Contact the owner about retention of a particular enquiry or deletion. Deletion by external services also depends on their rules."
            ]
          },
          {
            "title": "Your rights",
            "paragraphs": [
              "Depending on applicable law, you can ask about processing, request access, correction, deletion or restriction, object to processing, and obtain a portable copy where that right applies. Where processing relies on consent, you may withdraw it without affecting the lawfulness of earlier processing.",
              "Identify the enquiry or information concerned. For email, write from the original address where possible; for Telegram, provide your username or the date of the enquiry if known. A proportionate identity check may be needed to protect your data. Applicable law determines response times and any exceptions. You may also complain to the competent supervisory authority, including Roskomnadzor or your local data protection authority."
            ]
          },
          {
            "title": "Tracking, security and changes",
            "paragraphs": [
              "The site does not use data for cross-context behavioural advertising or sell enquiries. Do Not Track does not change its behaviour: tracking for those purposes is not enabled. Global Privacy Control does not trigger any additional collection.",
              "Access to correspondence should be limited to its processing purposes. Use the contact below for security concerns. Material processing changes will be reflected in a dated update to this notice, with relevant information provided before a new collection method is used."
            ]
          }
        ]
      },
      "cookies": {
        "title": "Browser storage",
        "lead": "How the site remembers your language and how to clear that preference.",
        "sections": [
          {
            "title": "Language preference",
            "paragraphs": [
              "The portfolio.locale sessionStorage key contains only en or ru after you choose a language. It is used for the tab session, without a unique identifier or transmission to a server.",
              "sessionStorage is normally cleared at the end of a tab session; session restoration depends on your browser. Clear the preference below or remove site data in browser settings. Language links also work when storage is unavailable."
            ]
          },
          {
            "title": "Previous preference",
            "paragraphs": [
              "A previous version may have stored portfolio.locale in persistent localStorage. The portfolio removes that old key on load; the button below also removes it. No other browser or website data is cleared."
            ]
          },
          {
            "title": "Cookies and third-party technologies",
            "paragraphs": [
              "The site code does not set advertising or analytics cookies. Telegram opens when you follow its link.",
              ...(portfolioChatUrl ? ["When you open the chat, the assistant’s server sets the alexander_chat cookie. It holds a session identifier to resume your conversation and expires two hours after the last chat request. You can remove it in your browser settings."] : []),
              "Once you visit Telegram or another external resource, its technologies and processing are governed by its own rules. GitHub Pages infrastructure also processes technical information under its policy.",
              "The saved language supports the interface preference you explicitly request. If additional site technologies require consent or an opt-out under applicable law, that choice will be provided before they are used."
            ]
          }
        ]
      },
      "legal": {
        "title": "Site owner",
        "lead": "Aleksandr Smirnov’s professional portfolio.",
        "sections": [
          {
            "title": "Contact and content",
            "paragraphs": [
              "Use @cflorum_portfolio_bot or the email below to discuss a role or project. Email the owner about site materials or personal data. Any scope of work, price and service terms are agreed separately.",
              "Project descriptions concern development experience. Other organisations’ names and marks appear in that context; their mention does not imply endorsement or partnership."
            ]
          },
          {
            "title": "Materials and external links",
            "paragraphs": [
              "Rights in materials and marks remain with their respective rights holders. Their appearance on this site does not itself grant permission to reuse them.",
              "Project and GitHub links lead to separate services. Review those services’ terms and privacy notices when visiting; these documents describe this portfolio."
            ]
          }
        ]
      }
    }
  }
};
