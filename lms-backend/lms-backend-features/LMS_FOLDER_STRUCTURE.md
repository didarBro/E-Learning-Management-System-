# LMS Folder Structure

This document outlines the folder structure of the Learning Management System (LMS) project.

## Project Structure

```
llms/
├── prisma/
│   ├── migrations/
│   │   ├── 20251109065515_add_auth_user_fields/
│   │   │   └── migration.sql
│   │   └── migration_lock.toml
│   ├── schema.prisma
│   └── seed.ts
│
├── src/
│   ├── app.controller.ts
│   ├── app.module.ts
│   ├── app.service.ts
│   ├── main.ts
│   │
│   ├── common/
│   │   ├── filters/
│   │   │   └── http-exception.filter.ts
│   │   ├── interceptors/
│   │   │   └── transform.interceptor.ts
│   │   └── services/
│   │       └── prisma.service.ts
│   │
│   ├── lib/
│   │   └── utils/
│   │       ├── index.ts
│   │       ├── response.util.ts
│   │       ├── password.util.ts
│   │       ├── jwt.util.ts
│   │       ├── date.util.ts
│   │       └── validation.util.ts
│   │
│   └── modules/
│       ├── auth/
│       │   ├── auth.controller.ts
│       │   ├── auth.module.ts
│       │   ├── auth.repository.ts
│       │   ├── auth.service.ts
│       │   ├── decorators/
│       │   ├── dto/
│       │   │   ├── index.ts
│       │   │   ├── login.dto.ts
│       │   │   ├── refresh-token.dto.ts
│       │   │   └── register.dto.ts
│       │   ├── entities/
│       │   │   └── user.entity.ts
│       │   ├── guards/
│       │   └── strategies/
│       │
│       ├── course/
│       │   ├── course.controller.ts
│       │   ├── course.module.ts
│       │   ├── course.repository.ts
│       │   ├── course.service.ts
│       │   ├── dto/
│       │   │   ├── create-course.dto.ts
│       │   │   ├── index.ts
│       │   │   └── update-course.dto.ts
│       │   └── entities/
│       │       └── course.entity.ts
│       │
│       ├── section/
│       │   ├── section.controller.ts
│       │   ├── section.module.ts
│       │   ├── section.repository.ts
│       │   ├── section.service.ts
│       │   ├── dto/
│       │   │   ├── create-section-request.dto.ts
│       │   │   ├── create-section.dto.ts
│       │   │   ├── index.ts
│       │   │   └── update-section.dto.ts
│       │   └── entities/
│       │       └── section.entity.ts
│       │
│       └── topic/
│           ├── topic.controller.ts
│           ├── topic.module.ts
│           ├── topic.repository.ts
│           ├── topic.service.ts
│           ├── dto/
│           │   ├── create-topic-request.dto.ts
│           │   ├── create-topic.dto.ts
│           │   ├── index.ts
│           │   └── update-topic.dto.ts
│           └── entities/
│               └── topic.entity.ts
│
├── API_CONTRACT_AUTH_PROFILE.md
├── Course_Management_API.postman_collection.json
├── jest.config.js
├── nest-cli.json
├── package.json
├── package-lock.json
└── tsconfig.json
```

## Directory Descriptions

### Root Level
- **prisma/**: Database schema, migrations, and seed files
- **src/**: Main application source code
- Configuration files: `package.json`, `tsconfig.json`, `jest.config.js`, `nest-cli.json`

### src/common/
Shared utilities and common functionality:
- **filters/**: Exception filters for error handling
- **interceptors/**: Response transformation interceptors
- **services/**: Shared services (e.g., Prisma service)

### src/lib/
Reusable library code and utility functions:
- **utils/**: Centralized utility functions that can be used across the entire project
  - **response.util.ts**: API response formatting (success/error responses)
  - **password.util.ts**: Password hashing and comparison utilities
  - **jwt.util.ts**: JWT token generation, verification, and token pair creation
  - **date.util.ts**: Date and time utilities (duration parsing, expiry calculation)
  - **validation.util.ts**: Entity existence validation functions
  - **index.ts**: Central export file for all utilities

### src/modules/
Feature modules following NestJS modular architecture:

#### auth/
Authentication and authorization module:
- Controllers, services, and repositories
- DTOs for login, registration, and token refresh
- Entities for user management
- Guards and strategies for JWT authentication

#### course/
Course management module:
- CRUD operations for courses
- DTOs for creating and updating courses
- Course entity definitions

#### section/
Section management module:
- CRUD operations for course sections
- DTOs for section operations
- Section entity definitions

#### topic/
Topic management module:
- CRUD operations for topics
- DTOs for topic operations
- Topic entity definitions

## Architecture Pattern

This project follows the **NestJS modular architecture** pattern where each feature module contains:
- **Controller**: Handles HTTP requests and responses
- **Service**: Contains business logic
- **Repository**: Handles database operations
- **DTOs**: Data Transfer Objects for request/response validation
- **Entities**: Type definitions for database models
- **Module**: Module configuration and dependency injection setup

