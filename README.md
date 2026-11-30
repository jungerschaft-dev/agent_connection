# Agent Connection API

[English](#english) · [Русский](#russian)

## English

A REST API for checking order status and product stock. Built with TypeScript and NestJS, it stores data in SQLite and exposes its OpenAPI documentation through Swagger UI.

### Quick start

Use Node.js 22 and npm. Run the following commands from the project root.

```bash
npm ci
cp .env.example .env
```

Set `xapikey` in `.env`. The examples below use `replace-with-your-local-key` as a placeholder.

```dotenv
xapikey=replace-with-your-local-key
```

Start the application.

```bash
npm run start:dev
```

On first startup, TypeORM creates the tables in `database.sqlite`. Once the server is running, open a second terminal and load the sample data.

```bash
npm run seed
```

The seed scripts add 10 products and 10 orders, each with IDs from 1 to 10. Running the scripts again updates records with those IDs.

### API documentation and authentication

| Resource | Local address |
| --- | --- |
| Swagger UI | [localhost:3000/docs](http://localhost:3000/docs) |
| OpenAPI specification (JSON) | [localhost:3000/docs-json](http://localhost:3000/docs-json) |
| API base URL | `http://localhost:3000/api/v1` |

Send the `x-api-key` header with the value of `xapikey` from `.env`. Swagger UI currently has no API key authentication configuration. The examples below send the key with `curl`.

### Endpoints

| Method | Path relative to the base URL | Result |
| --- | --- | --- |
| `GET` | `/orders/getOrderStatusById?id=1` | Order status |
| `GET` | `/products/getProductStockByProductId?id=1` | Product stock |

Both endpoints require an integer `id` query parameter.

#### Order status

```bash
curl -i -H 'x-api-key: replace-with-your-local-key' \
  'http://localhost:3000/api/v1/orders/getOrderStatusById?id=1'
```

Example `200 OK` response after seeding the database.

```json
{ "status": 0 }
```

| Status | Meaning |
| --- | --- |
| `0` | Order created |
| `1` | Order packed by the seller |
| `2` | Order delivered to the pickup point |
| `3` | Order received by the customer |

#### Product stock

```bash
curl -i -H 'x-api-key: replace-with-your-local-key' \
  'http://localhost:3000/api/v1/products/getProductStockByProductId?id=1'
```

Example `200 OK` response after seeding the database.

```json
{ "stock": 15 }
```

`stock` is the number of units available. A value of `0` means the product is out of stock.

#### Errors

| HTTP status | When it occurs | Code in response body |
| --- | --- | --- |
| `400 Bad Request` | The key is valid and `id` is missing or invalid | — |
| `401 Unauthorized` | The `x-api-key` header is missing or the key is invalid | `UNAUTHORIZED` |
| `404 Not Found` | No order exists with the given `id` | `ORDER_NOT_FOUND` |
| `404 Not Found` | No product exists with the given `id` | `PRODUCT_NOT_FOUND` |

Example response for a missing product.

```json
{
  "code": "PRODUCT_NOT_FOUND",
  "message": "Product with id 123 not found"
}
```

### Project commands

| Command | Purpose |
| --- | --- |
| `npm run start:dev` | Start the server in watch mode |
| `npm start` | Start the server |
| `npm run build` | Build the application |
| `npm run seed` | Load sample data into SQLite |

### Project structure

| Directory | Contents |
| --- | --- |
| [`src/orders/`](src/orders/) | Order controller, service, DTOs, and entity |
| [`src/products/`](src/products/) | Product controller, service, DTOs, and entity |
| [`src/database/`](src/database/) | TypeORM CLI data source and seed scripts |
| [`src/guards/`](src/guards/) | API key validation |

**License** ISC.

---

<a name="russian"></a>

## Русский

REST API для двух задач: узнать статус заказа и проверить остаток товара. Проект написан на TypeScript с NestJS. Данные хранятся в SQLite, а HTTP-контракт доступен в Swagger UI.

### Быстрый старт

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

### Документация и доступ к API

| Ресурс | Локальный адрес |
| --- | --- |
| Swagger UI | [localhost:3000/docs](http://localhost:3000/docs) |
| Спецификация OpenAPI в JSON | [localhost:3000/docs-json](http://localhost:3000/docs-json) |
| Базовый URL API | `http://localhost:3000/api/v1` |

Для запросов к API передавай заголовок `x-api-key` со значением из `xapikey`. В текущей конфигурации Swagger UI схема авторизации ещё не настроена, поэтому примеры ниже передают ключ через `curl`.

### Эндпоинты

| Метод | Маршрут относительно базового URL | Результат |
| --- | --- | --- |
| `GET` | `/orders/getOrderStatusById?id=1` | Статус заказа |
| `GET` | `/products/getProductStockByProductId?id=1` | Остаток товара |

Оба маршрута принимают обязательный query-параметр `id` — целочисленный идентификатор заказа или товара.

#### Статус заказа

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

#### Остаток товара

```bash
curl -i -H 'x-api-key: replace-with-your-local-key' \
  'http://localhost:3000/api/v1/products/getProductStockByProductId?id=1'
```

Пример тела ответа `200 OK` после запуска сидов:

```json
{ "stock": 15 }
```

`stock` — количество единиц товара в наличии. Значение `0` означает, что товар есть в базе, но его нет в наличии.

#### Ошибки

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

### Команды проекта

| Команда | Назначение |
| --- | --- |
| `npm run start:dev` | Запустить сервер с перезапуском при изменениях |
| `npm start` | Запустить сервер |
| `npm run build` | Собрать приложение |
| `npm run seed` | Заполнить SQLite тестовыми данными |

### Структура проекта

| Каталог | Содержимое |
| --- | --- |
| [`src/orders/`](src/orders/) | Контроллер, сервис, DTO и сущность заказов |
| [`src/products/`](src/products/) | Контроллер, сервис, DTO и сущность товаров |
| [`src/database/`](src/database/) | Настройки источника данных для CLI TypeORM и сиды |
| [`src/guards/`](src/guards/) | Проверка ключа API |

**Лицензия** ISC.
