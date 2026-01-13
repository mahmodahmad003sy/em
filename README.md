# User Management Service

Сервис управления пользователями (express, typeScript, postgreSQL и typeORM)

## Установка

1. Установите зависимости:

```bash
yarn
```

2. Создайте файл `.env` в корне проекта:

```env
PORT=3000
NODE_ENV=development

DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=em1
DB_PASSWORD=em1
DB_DATABASE=em

JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRES_IN=24h
```

3. Запустите проект в режиме разработки:

```bash
yarn dev
```

5. (Опционально) Создайте администратора:

```bash
yarn create-admin
```

Это создаст пользователя с правами администратора

## API Endpoints

### Аутентификация

- `POST /api/auth/register` - Регистрация
- `POST /api/auth/login` - Авторизация

### Пользователи (требуется авторизация)

- `GET /api/users/:id` - Получение пользователя по UUID (админ или сам пользователь)
- `GET /api/users` - Получение списка всех пользователей (только админ)
- `PATCH /api/users/:id/block` - Блокировка пользователя (админ или сам пользователь)

### Служебные endpoints

- `GET /health` - Проверка работоспособности сервера

## Swagger Documentation

После запуска сервера документация доступна по адресу: `http://localhost:3000/api-docs`
