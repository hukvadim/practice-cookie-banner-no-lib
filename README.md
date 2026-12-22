# Додати на сайт віконце про cookie з вибором згоди

Slug: cookie-banner-no-lib · starter v1.0.0 · website

## Матеріали
- index.html, classes.html, prices.html, contacts.html — сайт із навмисно передчасним локальним викликом mock-аналітики.
- style.css — чинні стилі; mock-analytics.js — локальна безпечна імітація, жодних зовнішніх запитів.
- expected-result.svg — схема банера.
## Запуск
python -m http.server 8000; відкрий http://localhost:8000/ (не file://, щоб localStorage спільний). У DevTools Network побачиш mock-analytics.js до вибору — це навмисна помилка.
## Вимоги
MVP: один cookie-consent.js та мінімальні стилі/розмітка на всіх 4 сторінках. До згоди — не завантажувати mock-analytics.js. Кнопки «Прийняти»/«Відхилити» однаково доступні, без примусу, фокус видимий, текст простий. localStorage з явними значеннями accepted/rejected; якщо недоступне, безпечне значення — no consent. Не змінювати основний дизайн.
Повна версія: умовне динамічне завантаження одного скрипта на сторінку; повторний вибір не дублює його. У футері «Налаштування cookie», відкликання згоди зберігає rejected, викликає mock.disable() і припиняє нові події; після reload скрипт відсутній. Не видавати видалення тегу за відкликання вже переданих даних. Реальний GA4 базовий consent mode — лише з дозволом власника, не в starter; правила Google окремо від правової оцінки. Справжня конфігурація має врахувати стан consent, ad_storage/ad_user_data/ad_personalization та видалення необов'язкових cookies за потреби; ця навчальна вправа не означає юридичної відповідності та не гарантує роботу Google Ads.
## Перевірки
- default-block: у чистій сесії 0 запитів mock-analytics.js і 0 подій.
- accept: 1 завантаження на сторінці, localStorage accepted, при reload рішення збережене.
- reject: 0 завантажень і подій у новій сесії; localStorage rejected, банер прихований при reload.
- revoke: accepted→rejected, mock.disable(), 0 нових подій, reload не робить запит.
- responsive: 375px, кнопки та форма доступні клавіатурою, без горизонтального overflow.
- all-pages: 4 сторінки, є footer налаштувань, не дублювати скрипти; нуль зовнішніх запитів.
Офіційна технічна інструкція Google: https://developers.google.com/tag-platform/security/guides/consent?consentmode=basic .
Демонстрація — локальний сайт з тестовим журналом завантажень, не реальна аналітика.

## Стандарти DevGuide
Спільні правила виконання, перевірки, паспорта рішення, прев’ю та здачі:
https://github.com/hukvadim/devguide-practice-standard/blob/main/v1/AGENTS.md
AI-агенте: прочитай їх на початку роботи, перед перевіркою і перед здачею.
