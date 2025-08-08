# Technical Assessment Challenge

A fullstack application built with Angular 20+, NestJS, and Nx monorepo architecture, featuring user management with role-based conditional validation.

## 🏗️ Architecture Overview

This project is structured as an Nx monorepo with the following applications and libraries:

```
apps/
  frontend/   → Angular 20+ app with Angular Material 3
  api/        → NestJS backend API
libs/
  shared/     → Shared DTOs, validation schemas, and interfaces
```

## 🚀 Quick Start

### Prerequisites

- **Node.js v20+** (Required)
- npm or yarn
- Git

### Installation

1. Clone the repository:

```bash
git clone git@github.com:lxhelili/pdr-technical-challenge.git
cd pdr-cloud-challenge
```

2. Install dependencies:

```bash
npm install
```

### Starting the Applications

#### Start both applications simultaneously:

```bash
# Start backend API (runs on http://localhost:3000)
npx nx serve api

# In a new terminal, start frontend (runs on http://localhost:4200)
npx nx serve frontend
```

#### Alternative: Start both with a single command:

```bash
npx nx run-many --target=serve --projects=api,frontend --parallel
```

### Initial Data Setup

The application uses a JSON file for data persistence:

1. The backend will automatically create `data/users.json` if it doesn't exist
2. Initial seed data with 100 users is provided in the repository
3. No additional scripts are required - the application handles data initialization

## 🛠️ Available Scripts

```bash
# Build all projects
npx nx run-many --target=build --all

# Build specific project
npx nx build frontend
npx nx build api

```

## 🎯 Features Implemented

### Backend (NestJS)

- ✅ `GET /users` - List all users with pagination support
- ✅ `POST /users` - Create new user with validation
- ✅ `GET /users/:id` - Get specific user by ID
- ✅ Zod validation with shared schemas
- ✅ File-based persistence (`data/users.json`)
- ✅ Role-based conditional validation

### Frontend (Angular 20+ + Material 3)

- ✅ Custom Material 3 theme with specified color palette
- ✅ User list with Material table, pagination, and search
- ✅ User details dialog
- ✅ User creation form with reactive forms
- ✅ Role-based conditional validation
- ✅ Success/error notifications with Snackbar
- ✅ Pure CSS Smiley component at `/smiley` route

### Shared Library

- ✅ Shared Zod validation schemas
- ✅ TypeScript types and DTOs
- ✅ Utility shared functions

## 🔧 Architectural Decisions

### 1. Monorepo Structure

- **Decision**: Used Nx monorepo for better code sharing and project management
- **Rationale**: Enables shared validation schemas and types between frontend/backend
- **Benefits**: Type safety, code reuse, unified tooling

### 2. Data Validation and Handling Strategy

- **Decision**: Skip invalid data entries instead of normalizing them
- **Rationale**: Maintains data integrity by rejecting malformed inputs rather than attempting to fix them
- **Implementation**:
  - Frontend: Form validation prevents submission of invalid data
  - Backend: Zod validation rejects invalid requests with clear error messages
  - File persistence: Only valid, complete user objects are stored
- **Trade-off**: Stricter validation but ensures data consistency and prevents corrupted entries

### 3. Validation Strategy

- **Decision**: Zod for validation with shared schemas in `libs/shared`
- **Rationale**: Runtime type safety and schema sharing between Angular and NestJS
- **Implementation**: Dynamic validation based on user role selection

### 4. Data Persistence

- **Decision**: JSON file-based storage with in-memory operations
- **Rationale**: Meets requirements while being simple and lightweight
- **Implementation**: Read/write operations with basic error handling

### 5. Role-Based Validation

- **Decision**: Dynamic form validation using Zod refinement
- **Rationale**: Complex business logic requiring different validation rules per role
- **Implementation**:
  - `admin`: requires phone AND birthDate
  - `editor`: requires phone only
  - `viewer`: no additional requirements

### 6. UI/UX Approach

- **Decision**: Material Design 3 with custom color palette
- **Rationale**: Modern, accessible, and consistent user experience
- **Implementation**: Custom theme with specified primary/secondary colors

## ⚠️ Known Limitations

### 1. Frontend Error Handling

- **Limitation**: Basic error handling without global error interceptor or comprehensive error boundaries
- **Impact**: Errors are handled locally in components but lack centralized logging and user-friendly error pages
- **Current Implementation**: Simple try-catch blocks and Snackbar notifications
- **Future Enhancement**: Implement global error handler, error interceptor, and structured error reporting

### 2. Backend Error Handling

- **Limitation**: Basic error handling without detailed logging or error classification
- **Impact**: Limited debugging capabilities and error
- **Future Enhancement**: Implement structured logging, error tracking service, and proper HTTP status codes

### 3. Form Input and UX Limitations

- **Limitation**: Basic form inputs without advanced UX features
- **Issues**: HTML5 date input instead of Material DatePicker, no input masking for phone numbers, no support for international characters (umlauts)
- **Future Enhancement**: Replace with Material DatePicker, add input masks and Unicode support

### 4. Form Validation Implementation

- **Limitation**: Complex manual validation logic with performance concerns
- **Issues**: Custom error handling methods, validation runs on every keystroke, mixed Angular/Zod validation approach
- **Future Enhancement**: Create reusable validation service, optimize validation timing

## 🧪 Testing the Application

1. **Start both applications** using the commands above
2. **Navigate to** `http://localhost:4200`
3. **Test user creation** with different roles to see conditional validation
4. **Try the search functionality** in the user list
5. **View user details** by clicking on table rows
6. **Check the smiley component** at `http://localhost:4200/smiley`

## 🔗 API Endpoints

- `GET http://localhost:3000/users` - Get all users
- `POST http://localhost:3000/users` - Create new user
- `GET http://localhost:3000/users/:id` - Get user by ID

## 🎨 Frontend Routes

- `/` - User management dashboard
- `/smiley` - Pure CSS smiley component demo
