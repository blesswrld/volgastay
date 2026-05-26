# VolgaStay — маркетплейс бронирования (портфолио)

Демо-приложение краткосрочной аренды квартир в Казани: карта, фильтры в URL, календарь занятости и многошаговое бронирование без бэкенда.

## Стек

- Next.js 16 (App Router) + TypeScript
- Tailwind CSS 4
- Leaflet / react-leaflet (OpenStreetMap)
- react-day-picker, Zustand, date-fns
- Radix UI (popover, dialog)

## Возможности

- Главная: split-view список + карта, синхронизация hover/клик
- Фильтры и поиск в query string (шаринг ссылки)
- 25 mock-объектов в `data/listings.json`
- Страница объекта: галерея, удобства, отзывы, календарь
- Бронирование: wizard из 3 шагов, расчёт цены
- «Мои поездки»: localStorage

## Запуск

```bash
npm install
npm run dev
```

Откройте [http://localhost:3000](http://localhost:3000).

## Сборка

```bash
npm run build
npm start
```

> Сборка использует `--webpack` из‑за бага Turbopack с кириллицей в пути проекта (OneDrive/Документы). На Vercel путь ASCII — можно убрать флаг.

## Деплой на Vercel

1. Загрузите репозиторий на GitHub
2. [vercel.com](https://vercel.com) → Import Project
3. Framework Preset: Next.js, без доп. настроек

## Структура

```
app/                 # маршруты
components/          # UI
data/listings.json   # mock-данные
lib/                 # фильтры, цены, даты
store/               # Zustand (черновик брони)
types/
```

## Примечание

Оплата и авторизация не реализованы — проект для демонстрации UI/UX и frontend-архитектуры.
