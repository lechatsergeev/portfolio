# Портфолио @lechatsergeev

Портфолио графического дизайнера с детальным кейсом кофейни «Будем Знакомы».

## 🚀 Быстрый старт

### Локальная разработка

```bash
npm install
npm run dev
```

### Деплой на GitHub Pages

1. Создайте репозиторий на GitHub
2. Подключите локальный проект к репозиторию:

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/ваш-username/ваш-репозиторий.git
git push -u origin main
```

3. Включите GitHub Pages в настройках репозитория:
   - Settings → Pages
   - Source: Deploy from a branch
   - Branch: main / (root)
   - Save

4. Сайт будет доступен по адресу: `https://ваш-username.github.io/ваш-репозиторий/`

### Автоматический деплой с GitHub Actions

Создайте файл `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]

permissions:
  contents: read
  pages: write
  id-token: write

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: 18
      - run: npm ci
      - run: npm run build
      - uses: actions/upload-pages-artifact@v2
        with:
          path: ./dist

  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - uses: actions/deploy-pages@v2
        id: deployment
```

## 🤖 Настройка Telegram-бота для приёма заказов

### 1. Создание бота

1. Откройте [@BotFather](https://t.me/BotFather) в Telegram
2. Отправьте `/newbot`
3. Следуйте инструкциям для создания бота
4. Сохраните токен бота (формат: `1234567890:ABCdefGHIjklMNOpqrsTUVwxyz`)

### 2. Создание канала для заказов

1. Создайте приватный канал в Telegram
2. Добавьте бота в качестве администратора канала
3. Получите ID канала (можно использовать [@userinfobot](https://t.me/userinfobot))

### 3. Настройка серверной части на Render

1. Создайте аккаунт на [Render.com](https://render.com)
2. Создайте новый Web Service
3. Подключите репозиторий с backend-кодом
4. Добавьте переменные окружения:
   - `TELEGRAM_BOT_TOKEN`: ваш токен бота
   - `TELEGRAM_CHANNEL_ID`: ID канала для заказов

### 4. Backend код (пример на Node.js/Express)

```javascript
const express = require('express');
const TelegramBot = require('node-telegram-bot-api');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const bot = new TelegramBot(process.env.TELEGRAM_BOT_TOKEN);
const channelId = process.env.TELEGRAM_CHANNEL_ID;

app.post('/api/orders', async (req, res) => {
  const { name, phone, product, quantity } = req.body;
  
  const message = `
📦 Новый заказ!

👤 Имя: ${name}
📞 Телефон: ${phone}
☕ Товар: ${product}
📊 Количество: ${quantity}
  `;

  try {
    await bot.sendMessage(channelId, message);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(process.env.PORT || 3000);
```

### 5. Подключение фронтенда к API

В вашем React-приложении обновите URL API:

```typescript
const API_URL = 'https://ваш-сервис.onrender.com';

async function submitOrder(orderData) {
  const response = await fetch(`${API_URL}/api/orders`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(orderData),
  });
  return response.json();
}
```

## 📝 Структура проекта

```
/
├── App.tsx                    # Главный компонент приложения
├── components/
│   ├── figma/
│   │   └── ImageWithFallback.tsx  # Компонент для изображений
│   └── ui/                    # UI компоненты
├── styles/
│   └── globals.css           # Глобальные стили
└── README.md                 # Этот файл
```

## 🎨 Технические детали

- **Framework**: React + TypeScript
- **Styling**: Tailwind CSS v4.0
- **UI Components**: shadcn/ui
- **Icons**: Lucide React
- **Images**: Unsplash API

## 📊 Функциональность

### Реализовано:
- ✅ Адаптивный дизайн
- ✅ Плавная навигация с якорями
- ✅ Чередующиеся изображения в кейсе
- ✅ Детальное описание процесса работы
- ✅ Контактная информация

### В разработке:
- 🔄 Интеграция с live-сайтом кофейни
- 🔄 Форма заказа с валидацией
- 🔄 Аналитика и метрики

## 🔒 Безопасность

**Важно**: Figma Make не предназначен для сбора PII (персональных данных) или работы с конфиденциальной информацией. Используйте проект только для демонстрационных целей.

## 📞 Контакты

- Telegram: @your_telegram
- Телефон: +7 (900) 000-00-00

---

© 2024 @lechatsergeev. Все права защищены.
