# Agent Connection API

REST API для двух задач: узнать статус заказа и проверить остаток товара. Проект написан на TypeScript с NestJS. Данные хранятся в SQLite, а HTTP-контракт доступен в Swagger UI.

## Быстрый старт

Понадобятся Node.js 22 и npm. Выполни команды из корня проекта:

```bash
npm ci
cp .env.example .env
```

В файле `.env` задай значение `xapikey`. В примерах ниже используется локальный ключ `replace-with-your-local-key`.

```dotenv
xapikey=replace-with-your-local-key
```

Запусти приложение:

```bash
npm run start:dev
```

При первом запуске TypeORM создаст таблицы в файле `database.sqlite`. Когда сервер запустится, открой второй терминал и загрузи тестовые данные:

```bash
npm run seed
```

Сиды добавляют 10 товаров и 10 заказов с идентификаторами от 1 до 10. При повторном запуске записи с этими идентификаторами обновляются.

## Документация и доступ к API

| Ресурс | Локальный адрес |
| --- | --- |
| Swagger UI | [localhost:3000/docs](http://localhost:3000/docs) |
| Спецификация OpenAPI в JSON | [localhost:3000/docs-json](http://localhost:3000/docs-json) |
| Базовый URL API | `http://localhost:3000/api/v1` |

Для запросов к API передавай заголовок `x-api-key` со значением из `xapikey`. В текущей конфигурации Swagger UI схема авторизации ещё не настроена, поэтому примеры ниже передают ключ через `curl`.

## Эндпоинты

| Метод | Маршрут относительно базового URL | Результат |
| --- | --- | --- |
| `GET` | `/orders/getOrderStatusById?id=1` | Статус заказа |
| `GET` | `/products/getProductStockByProductId?id=1` | Остаток товара |

Оба маршрута принимают обязательный query-параметр `id` — целочисленный идентификатор заказа или товара.

### Статус заказа

```bash
curl -i -H 'x-api-key: replace-with-your-local-key' \
  'http://localhost:3000/api/v1/orders/getOrderStatusById?id=1'
```

Пример тела ответа `200 OK` после запуска сидов:

```json
{ "status": 0 }
```

| Статус | Значение |
| --- | --- |
| `0` | Заказ создан |
| `1` | Заказ собран продавцом |
| `2` | Заказ доставлен в пункт выдачи |
| `3` | Заказ получен покупателем |

### Остаток товара

```bash
curl -i -H 'x-api-key: replace-with-your-local-key' \
  'http://localhost:3000/api/v1/products/getProductStockByProductId?id=1'
```

Пример тела ответа `200 OK` после запуска сидов:

```json
{ "stock": 15 }
```

`stock` — количество единиц товара в наличии. Значение `0` означает, что товар есть в базе, но его нет в наличии.

### Ошибки

| HTTP-код | Когда возвращается | Код в теле ответа |
| --- | --- | --- |
| `400 Bad Request` | При корректном ключе параметр `id` отсутствует или не является целым числом | — |
| `401 Unauthorized` | Заголовок `x-api-key` отсутствует или передан неверный ключ | `UNAUTHORIZED` |
| `404 Not Found` | Заказ с указанным `id` не найден | `ORDER_NOT_FOUND` |
| `404 Not Found` | Товар с указанным `id` не найден | `PRODUCT_NOT_FOUND` |

Пример ответа для отсутствующего товара:

```json
{
  "code": "PRODUCT_NOT_FOUND",
  "message": "Product with id 123 not found"
}
```

## Команды проекта

| Команда | Назначение |
| --- | --- |
| `npm run start:dev` | Запустить сервер с перезапуском при изменениях |
| `npm start` | Запустить сервер |
| `npm run build` | Собрать приложение |
| `npm run seed` | Заполнить SQLite тестовыми данными |

## Структура проекта

| Каталог | Содержимое |
| --- | --- |
| [`src/orders/`](src/orders/) | Контроллер, сервис, DTO и сущность заказов |
| [`src/products/`](src/products/) | Контроллер, сервис, DTO и сущность товаров |
| [`src/database/`](src/database/) | Настройки источника данных для CLI TypeORM и сиды |
| [`src/guards/`](src/guards/) | Проверка ключа API |

**Лицензия** ISC.
