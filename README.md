# playground-store
<img width="1355" height="634" alt="Снимок экрана 2026-11-28 210915" src="https://github.com/user-attachments/assets/a3783fee-8086-4304-878c-fb8b1ed72a54" />
<img width="1350" height="631" alt="Снимок экрана 2026-11-28 210927" src="https://github.com/user-attachments/assets/7e6f32fc-e062-4aee-b165-803cdeba5cdd" />
<img width="1348" height="628" alt="Снимок экрана 2026-11-28 210937" src="https://github.com/user-attachments/assets/b1ba2042-b418-4104-879c-ae8fe2024b75" />
<img width="623" height="515" alt="Снимок экрана 2026-11-28 210954" src="https://github.com/user-attachments/assets/c3aac123-3357-41b8-bdae-3299c15add5b" />
<img width="556" height="629" alt="Снимок экрана 2026-11-28 211007" src="https://github.com/user-attachments/assets/d6d61d37-9248-416e-b556-feee733fefc7" />
# PLAYGROUND — витрина цифрового магазина игр

Адаптивный фронтенд-прототип магазина цифровых игр на чистом HTML, CSS и JavaScript в тёмной теме.

🔗 **Живое демо:** [Открыть сайт на Netlify](https://creative-longma-a59817.netlify.app/)

## Что реализовано
- **Каталог и фильтрация:** фильтрация по жанрам (*Экшен*, *Приключения*, *RPG*, *Спорт*) и кнопка быстрого отбора игр со скидкой.
- **Живой поиск:** поиск по названию, жанру и платформе с поддержкой горячей клавиши `/`.
- **Карточка товара:** модальное окно (`<dialog>`) с подробным описанием игры, рейтингом и добавлением в корзину.
- **Корзина:** выдвижная панель с подсчётом суммы, изменением количества товаров и сохранением состояния в `localStorage`.
- **Демо-оформление заказа:** форма подтверждения заказа с генерацией номера и пометкой о тестовом режиме без реальной оплаты.
- **Адаптивность:** корректное отображение на десктопе, планшете и смартфоне (от `320px`).

## Скриншоты
![Главный экран](<img width="1355" height="634" alt="Снимок экрана 2026-11-28 210915" src="https://github.com/user-attachments/assets/a3783fee-8086-4304-878c-fb8b1ed72a54" />)
![Каталог и корзина](<img width="556" height="629" alt="Снимок экрана 2026-11-28 211007" src="https://github.com/user-attachments/assets/d6d61d37-9248-416e-b556-feee733fefc7" />)
![Мобильная версия](<img width="1350" height="631" alt="Снимок экрана 2026-11-28 210927" src="https://github.com/user-attachments/assets/7e6f32fc-e062-4aee-b165-803cdeba5cdd" />)

## Стек технологий
- HTML5 (семантическая разметка, `<dialog>`, атрибуты доступности `aria-*`)
- CSS3 (CSS-переменные, Grid, Flexbox, адаптивные медиазапросы)
- Vanilla JavaScript (ES6+, работа с DOM и `localStorage`)
