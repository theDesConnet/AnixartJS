<div align="center">

# AnixartJS

Неофициальная TypeScript-библиотека для работы с API Anixart в Node.js

[![Версия npm](https://flat.badgen.net/npm/v/anixartjs)](https://www.npmjs.com/package/anixartjs)
[![jsDelivr](https://data.jsdelivr.com/v1/package/npm/anixartjs/badge)](https://www.jsdelivr.com/package/npm/anixartjs)
[![Лицензия](https://img.shields.io/github/license/theDesConnet/AnixartJS?style=flat-square)](LICENSE)
[![Открытые вопросы](https://flat.badgen.net/github/open-issues/theDesConnet/AnixartJS)](https://github.com/theDesConnet/AnixartJS/issues)

[Документация](https://anixartjs.ds1n.cc/) · [Справочник API](https://anixartjs.ds1n.cc/reference/) · [Примеры](examples/README.md) · [Переход с v0.x](#миграция)

</div>

> [!IMPORTANT]
> **AnixartJS v1.x частично несовместима с v0.x.** Перед обновлением проверьте настройки клиента, авторизацию, вызовы методов и типы ответов по [плану миграции](#миграция).

> [!WARNING]
> Проект создан исключительно в ознакомительных целях. Автор осуждает и не поддерживает создание авторегов, ботов для накрутки лайков, спам-ботов и любых других инструментов, направленных на абуз или злоупотребление API Anixart.

## Возможности

Если знаете только название аниме, начните с `client.endpoints.search.releases()`. Выберите нужный релиз из результатов поиска и передайте его ID в `client.endpoints.release.get(id)`, чтобы получить подробную информацию о нём.

Через тот же клиент можно посмотреть расписание выхода серий, добавить релиз в закладки или оставить комментарий.

## Быстрый старт

Установите пакет в проекте Node.js. В него входят сборка CommonJS и декларации типов для TypeScript.

```bash
npm install anixartjs@1
```

Сохраните код в `release.cjs`. Скрипт запросит релиз по ID и выведет его название и рейтинг.

```javascript
const { Anixart, AnixartError, HttpError } = require("anixartjs");

async function main() {
  const client = new Anixart({});
  const { release } = await client.endpoints.release.get(101);

  console.log(release.title_ru, release.rating);
}

main().catch((error) => {
  process.exitCode = 1;

  if (error instanceof AnixartError) {
    console.error("Ошибка Anixart", error.code, error.codeName);
  } else if (error instanceof HttpError) {
    console.error("Ошибка HTTP или формата ответа", error.status);
  } else {
    console.error(error instanceof Error ? error.message : "Запрос не выполнен");
  }
});
```

Запустите скрипт из папки проекта.

```bash
node release.cjs
```

### TypeScript

В этом примере функция возвращает логин пользователя. Вызывающий код может отменить запрос через `AbortController`.

```typescript
import { Anixart } from "anixartjs";

const client = new Anixart({});

export async function getLogin(profileId: number, signal?: AbortSignal) {
  const options = { timeoutMs: 15_000, signal };
  const { profile } = await client.endpoints.profile.get(profileId, options);

  return profile.login;
}
```

## Авторизация

Если у вас уже есть токен, передайте его при создании клиента. Храните токен и пароль в переменных окружения или хранилище секретов.

```typescript
import { Anixart } from "anixartjs";

const token = process.env.ANIXART_TOKEN;
if (!token) throw new Error("Задайте ANIXART_TOKEN");

const client = new Anixart({ token });
```

Чтобы заменить токен, вызовите `client.setToken(newToken)`. Вызов `client.setToken(undefined)` удаляет токен из клиента. На сервере он остаётся действительным.

<details>
<summary>Вход по логину и паролю</summary>

Задайте `ANIXART_LOGIN` и `ANIXART_PASSWORD`. Функция вернёт клиент с установленным токеном для дальнейших запросов.

```typescript
import { Anixart } from "anixartjs";

export async function signIn() {
  const { ANIXART_LOGIN: login, ANIXART_PASSWORD: password } = process.env;
  if (!login || !password) {
    throw new Error("Задайте ANIXART_LOGIN и ANIXART_PASSWORD");
  }

  const client = new Anixart({});
  const { profileToken } = await client.endpoints.auth.signIn(
    { login, password },
    { timeoutMs: 15_000 }
  );

  if (!profileToken?.token) {
    throw new Error("Anixart не вернул токен авторизации");
  }

  client.setToken(profileToken.token);
  return client;
}
```

</details>

## Настройки клиента и запросов

Передайте общие настройки в `new Anixart({ ... })`. Большинство методов принимают настройки отдельного запроса последним аргументом.

| Параметр | Где задаётся | Назначение |
| --- | --- | --- |
| `baseUrl` | Клиент | Базовый адрес API. По умолчанию `https://api.anixsekai.com` |
| `token` | Клиент | Токен аккаунта |
| `userAgent` | Клиент | Значение HTTP-заголовка `User-Agent` |
| `timeoutMs` | Запрос | Время ожидания в миллисекундах |
| `signal` | Запрос | Сигнал отмены от `AbortController` |
| `apiVersion` | Запрос | Версия API. От неё может зависеть структура ответа |
| `throwOnAnixartError` | Клиент или запрос | Выбрасывать `AnixartError` при ошибке API. По умолчанию `true` |

Текущий адрес API можно получить через `client.getBaseUrl()` и изменить через `client.setBaseUrl(url)`. Метод `Anixart.getEndpointUrls()` возвращает список адресов API.

При `throwOnAnixartError: false` проверяйте код ответа Anixart самостоятельно. Сетевые ошибки, ошибки HTTP, отмену запроса (`AbortError`) и превышение времени ожидания (`TimeoutError`) по-прежнему нужно обрабатывать отдельно.

## Документация и примеры

| Задача | Руководство | Пример в репозитории |
| --- | --- | --- |
| Найти релиз по названию | [Поиск релизов](https://anixartjs.ds1n.cc/examples/search.html) | [searchReleases.js](examples/searchReleases.js) |
| Войти в аккаунт | [Авторизация](https://anixartjs.ds1n.cc/guide/authentication.html) | [signIn.js](examples/signIn.js) |
| Ограничить время запроса или отменить его | [Параметры запросов](https://anixartjs.ds1n.cc/guide/requests.html) | [getProfile.js](examples/getProfile.js) |
| Получить несколько страниц закладок | [Пагинация](https://anixartjs.ds1n.cc/guide/pagination.html) | [getBookmarks.js](examples/getBookmarks.js) |
| Подготовить и опубликовать статью | [ArticleBuilder](https://anixartjs.ds1n.cc/examples/article-builder.html) · [Публикация](https://anixartjs.ds1n.cc/examples/create-article.html) | [createArticle.js](examples/createArticle.js) |
| Разобрать ссылку на видео | [Парсеры ссылок](https://anixartjs.ds1n.cc/examples/parsers.html) | [linkParser.js](examples/linkParser.js) |

[Первый запрос](https://anixartjs.ds1n.cc/guide/getting-started.html) · [Обработка ошибок](https://anixartjs.ds1n.cc/guide/errors.html) · [Все классы и типы](https://anixartjs.ds1n.cc/reference/)

## Миграция

Если проект использует **v0.x**, обновите зависимость до **v1.x** в отдельной ветке.

1. Перенесите настройки клиента в объект, который принимает конструктор `Anixart`.
2. Найдите используемые методы в `client.endpoints`. Сверьте порядок аргументов с декларациями типов установленной версии.
3. Проверьте авторизацию. После `auth.signIn()` извлеките `profileToken.token` из ответа и передайте его в `client.setToken()`.
4. Сверьте поля ответов с моделями v1.x. Проверьте места, где код читает данные из ответа или обрабатывает ошибки API.
5. Запустите сборку и тесты приложения. Проверьте вход, запрос с токеном и поведение приложения при ошибке API.

## Проекты на AnixartJS

- [AniDesk](https://github.com/theDesConnet/AniDesk) — неофициальный десктоп-клиент Anixart.
- [AnixApp](https://github.com/Maks1mio/anixapp) — приложение для ПК с поддержкой совместного просмотра.

## Вклад в проект

Сообщить об ошибке или предложить улучшение можно в [Issues](https://github.com/theDesConnet/AnixartJS/issues). При описании ошибки укажите версии Node.js и AnixartJS и приложите минимальный пример без токенов и паролей.

Перед отправкой pull request проверьте сборку и типы из корня репозитория.

```bash
npm install
npm run build
npm run test:typecheck
```

## Лицензия

[GPL-2.0](LICENSE)
