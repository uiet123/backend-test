# Microservices Structure

## Services
- API Gateway (Port 4000) - MVC style
- Auth Service (Port 4001) - MVC style
- User Service (Port 4002) - MVC style

## Run
Open 3 terminals at project root:

```bash
npm run micro:auth
npm run micro:user
npm run micro:gateway
```

## Test
- `http://localhost:4000/`
- `http://localhost:4000/auth/login`
- `http://localhost:4000/users`


# Backend Microservices Setup (Auth Service + PostgreSQL + Prisma)

This document describes the step-by-step setup of a **Node.js + TypeScript microservices backend** with:

* API Gateway
* Auth Service
* PostgreSQL database
* Prisma ORM

The goal was to create a **microservices-ready backend architecture** and connect the **Auth Service to PostgreSQL using Prisma**.

---

# 1. Project Structure

Initial project structure:

```
backend-test
│
├ microservices
│   ├ gateway
│   │   └ src
│   │       ├ controllers
│   │       ├ routes
│   │       ├ services
│   │       ├ config
│   │       ├ app.ts
│   │       └ server.ts
│   │
│   ├ services
│   │   ├ auth-service
│   │   │   ├ prisma
│   │   │   │   └ schema.prisma
│   │   │   │
│   │   │   ├ src
│   │   │   │   ├ controllers
│   │   │   │   ├ models
│   │   │   │   ├ routes
│   │   │   │   ├ services
│   │   │   │   ├ config
│   │   │   │   │   └ prisma.ts
│   │   │   │   ├ app.ts
│   │   │   │   └ server.ts
│   │   │   │
│   │   │   └ .env
│   │   │
│   │   └ user-service
│
├ package.json
├ tsconfig.json
└ README.md
```

---

# 2. Install Core Dependencies

Run inside the **project root**:

```
npm install express cors helmet dotenv
```

Install development dependencies:

```
npm install -D typescript ts-node-dev @types/node @types/express
```

---

# 3. Install Prisma

Move to the **auth service** folder:

```
cd microservies/services/auth-service
```

Install Prisma:

```
npm install prisma@5.22.0 --save-dev
npm install @prisma/client@5.22.0
```

---

# 4. Initialize Prisma

Run:

```
npx prisma init
```

This creates:

```
prisma/schema.prisma
.env
```

---

# 5. Configure Database Connection

Update `.env` file:

```
DATABASE_URL="postgresql://postgres:Joker%407973@localhost:5432/testing"
```

Explanation:

```
postgresql://USERNAME:PASSWORD@HOST:PORT/DATABASE
```

---

# 6. Define Prisma Schema

Edit:

```
prisma/schema.prisma
```

Add the **User model**:

```
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model User {
  id        String   @id @default(uuid())
  email     String   @unique
  password  String
  createdAt DateTime @default(now())
}
```

---

# 7. Run Database Migration

Run:

```
npx prisma migrate dev --name init
```

This will:

1. Connect to PostgreSQL
2. Create the `User` table
3. Generate Prisma Client

Database result:

```
testing
 └ tables
     └ User
```

---

# 8. Setup Prisma Client

Create file:

```
src/config/prisma.ts
```

Code:

```
import { PrismaClient } from "@prisma/client";

export const prisma = new PrismaClient();
```

This file creates the **database connection instance**.

---

# 9. Use Prisma in Auth Service

Edit:

```
src/services/authService.ts
```

Example:

```
import { prisma } from "../config/prisma";

export async function login() {

  const users = await prisma.user.findMany();

  return {
    service: "auth-service",
    message: "Users fetched successfully",
    data: users
  };

}
```

---

# 10. Controller

Edit:

```
src/controllers/authController.ts
```

Example:

```
import { Request, Response } from "express";
import { login } from "../services/authService";

export async function loginUser(req: Request, res: Response) {

  const result = await login();

  res.json(result);

}
```

---

# 11. Run Auth Service

From the project root:

```
npm run micro:auth
```

Server starts:

```
Auth Service running on http://localhost:4001
```

---

# 12. Test API

Open browser:

```
http://localhost:4001/auth/login
```

Example response:

```
{
  "service": "auth-service",
  "message": "Users fetched successfully",
  "data": []
}
```

---

# 13. Architecture Flow

```
Client
  ↓
API Gateway
  ↓
Auth Service
  ↓
Prisma ORM
  ↓
PostgreSQL Database
```

---

# Next Implementation Steps

Planned features:

* User Registration API
* Password Hashing (bcrypt)
* JWT Authentication
* Redis Caching
* Service-to-Service Communication
* Production Logging
* Validation Middleware
* Queue / Background Jobs

---
