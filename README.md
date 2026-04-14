# Node.js Authentication API (TypeScript + JWT)

A simple authentication system built with **Node.js**, **Express**, and **TypeScript**, featuring:

- JWT Access Tokens
- Refresh Tokens
- Token Blacklisting (Logout)
- Protected Routes

---

## Features

- User Registration
- User Login
- Access Token (short-lived)
- Refresh Token (long-lived)
- Token Refresh Endpoint
- Logout with Token Revocation
- Protected Route (`/profile`)

---

## Tech Stack

- TypeScript
- Node.js
- Express.js

---

## Project Structure

```
├── contracts/                      # Postman collections
├── src/
│   ├── controllers
│   │   └── auth.controller.ts
│   ├── middleware
│   │   └── auth.middleware.ts
│   ├── routes
│   │   └── auth.routes.ts
│   ├── store
│   │   └── token.store.ts
│   ├── utils
│   │   └── jwt.ts
│   ├── app.ts                      # Express app setup
│   └── server.ts                   # App entry point
├── .env.example                    # .env template
├── package.json
└── tsconfig.json
```

---

## Environment Setup

- Rename .env.example → .env
- Open the file and update the required variables

---

## Installation

Clone the Repository

```
git clone https://github.com/jttorate/nodejs-auth-ts.git
```

Running the App Locally

```bash
cd nodejs-auth-ts         # go to base directory
npm install               # install dependencies
npm run dev               # run server in development mode (with ts-node-dev)
```

Once the server is running, open your browser and visit:

```
http://localhost:4000
```

---

## API Endpoints

- **Register**
  - `POST /auth/register`
  - Body:
    ```json
    {
      "email": "test@mail.com",
      "password": "123456"
    }
    ```

- **Login**
  - `POST /auth/login`
  - Body:
    ```json
    {
      "email": "test@mail.com",
      "password": "123456"
    }
    ```
  - Response:
    ```json
    {
      "accessToken": "short_lived_token",
      "refreshToken": "long_lived_token"
    }
    ```

- **Get Profile (Protected)**
  - `GET /auth/profile`
  - Headers:
    ```http
    Authorization: Bearer <token>
    ```

- **Refresh Token**
  - `POST /auth/refresh`
  - Body:
    ```json
    {
      "refreshToken": "your_refresh_token"
    }
    ```
  - Response:
    ```json
    {
      "accessToken": "new_access_token"
    }
    ```

- **Logout**
  - `GET /auth/logout`
  - Headers:
    ```http
    Authorization: Bearer <token>
    ```
  - Body:
    ```json
    {
      "refreshToken": "your_refresh_token"
    }
    ```
