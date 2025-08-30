# Task API

The backend API for the task management application, built with Express.js, TypeScript, and Prisma.

## Setup Instructions

Follow these steps to set up and run the backend API locally.

### Prerequisites

- Node.js (v18 or higher)
- pnpm (package manager)
- MySQL database

### Installation

1.  Navigate to the `task-api` directory:
    ```bash
    cd task-api
    ```
2.  Install dependencies:
    ```bash
    pnpm install
    ```

### Database Configuration

1.  Create a `.env` file in the `task-api` directory by copying `.env.example`:
    ```bash
    cp .env.example .env
    ```
2.  Update the `DATABASE_URL` in the `.env` file to point to your MySQL database. Example:
    ```
    DATABASE_URL="mysql://user:password@localhost:3306/taskdb"
    ```
3.  Run Prisma migrations to set up the database schema:
    ```bash
    pnpm prisma migrate dev
    ```

### Running the Backend

-   **Development Mode (with hot-reloading):**
    ```bash
    pnpm run dev
    ```
    The API will be available at `http://localhost:3000`.

-   **Production Mode (build and start):**
    ```bash
    pnpm run build
    pnpm start
    ```

## API Documentation

The backend API exposes the following endpoints for managing tasks. All endpoints are prefixed with `/api`.

### Task Model

| Field       | Type        | Description                               |
| :---------- | :---------- | :---------------------------------------- |
| `id`        | `number`    | Unique identifier for the task            |
| `title`     | `string`    | Title of the task                         |
| `description` | `string?`   | Optional description of the task          |
| `status`    | `TaskStatus`| Current status of the task (pending, in_progress, completed) |
| `due_date`  | `string?`   | Optional due date (YYYY-MM-DD format)     |
| `created_at`| `string`    | Timestamp when the task was created       |
| `updated_at`| `string`    | Timestamp when the task was last updated  |

`TaskStatus` can be one of: `pending`, `in_progress`, `completed`.

### Endpoints

#### `GET /api/tasks`

Retrieves a list of tasks.

-   **Query Parameters:**
    -   `status`: Filter by task status (`pending`, `in_progress`, `completed`)
    -   `due_date`: Filter by due date (`today`, `tomorrow`, `older`)
    -   `page`: Page number for pagination (default: 1)
    -   `pageSize`: Number of tasks per page (default: 10)
-   **Example Request:**
    ```bash
    curl "http://localhost:3000/api/tasks?status=pending&page=1&pageSize=5"
    ```
-   **Example Response (200 OK):**
    ```json
    {
      "status": "success",
      "message": "Tasks retrieved successfully",
      "data": [
        {
          "id": 1,
          "title": "Buy groceries",
          "description": "Milk, eggs, bread",
          "status": "pending",
          "due_date": "2025-09-01",
          "created_at": "2025-08-30T10:00:00.000Z",
          "updated_at": "2025-08-30T10:00:00.000Z"
        }
      ],
      "pagination": {
        "total": 1,
        "page": 1,
        "pageSize": 5
      }
    }
    ```

#### `GET /api/tasks/:id`

Retrieves a single task by ID.

-   **Path Parameters:**
    -   `id`: The ID of the task.
-   **Example Request:**
    ```bash
    curl "http://localhost:3000/api/tasks/1"
    ```
-   **Example Response (200 OK):**
    ```json
    {
      "status": "success",
      "message": "Task retrieved successfully",
      "data": {
        "id": 1,
        "title": "Buy groceries",
        "description": "Milk, eggs, bread",
        "status": "pending",
        "due_date": "2025-09-01",
        "created_at": "2025-08-30T10:00:00.000Z",
        "updated_at": "2025-08-30T10:00:00.000Z"
      }
    }
    ```
-   **Example Response (404 Not Found):**
    ```json
    {
      "status": "error",
      "message": "Task not found"
    }
    ```

#### `POST /api/tasks`

Creates a new task.

-   **Request Body:**
    ```json
    {
      "title": "New Task Title",
      "description": "Optional description",
      "status": "pending",
      "due_date": "2025-09-05"
    }
    ```
-   **Example Request:**
    ```bash
    curl -X POST "http://localhost:3000/api/tasks" \
      -H "Content-Type: application/json" \
      -d '{
        "title": "Plan vacation",
        "description": "Research destinations and book flights",
        "status": "pending",
        "due_date": "2025-10-15"
      }'
    ```
-   **Example Response (201 Created):**
    ```json
    {
      "status": "success",
      "message": "Task created successfully",
      "data": {
        "id": 2,
        "title": "Plan vacation",
        "description": "Research destinations and book flights",
        "status": "pending",
        "due_date": "2025-10-15",
        "created_at": "2025-08-30T10:30:00.000Z",
        "updated_at": "2025-08-30T10:30:00.000Z"
      }
    }
    ```
-   **Example Response (422 Unprocessable Entity - Validation Error):**
    ```json
    {
      "status": "error",
      "message": "Validation error",
      "errors": [
        {
          "code": "invalid_type",
          "expected": "string",
          "received": "undefined",
          "path": ["title"],
          "message": "Required"
        }
      ]
    }
    ```

#### `PUT /api/tasks/:id`

Updates an existing task.

-   **Path Parameters:**
    -   `id`: The ID of the task to update.
-   **Request Body:**
    ```json
    {
      "title": "Updated Task Title",
      "description": "Updated description",
      "status": "in_progress",
      "due_date": "2025-09-10"
    }
    ```
-   **Example Request:**
    ```bash
    curl -X PUT "http://localhost:3000/api/tasks/1" \
      -H "Content-Type: application/json" \
      -d '{
        "title": "Updated Task Title",
        "description": "Updated description for task 1",
        "status": "completed",
        "due_date": "2025-09-01"
      }'
    ```
-   **Example Response (200 OK):**
    ```json
    {
      "status": "success",
      "message": "Task updated successfully",
      "data": {
        "id": 1,
        "title": "Buy groceries",
        "description": "Milk, eggs, bread",
        "status": "completed",
        "due_date": "2025-09-01",
        "created_at": "2025-08-30T10:00:00.000Z",
        "updated_at": "2025-08-30T11:00:00.000Z"
      }
    }
    ```
-   **Example Response (404 Not Found):**
    ```json
    {
      "status": "error",
      "message": "Task not found"
    }
    ```
-   **Example Response (422 Unprocessable Entity - Validation Error):**
    ```json
    {
      "status": "error",
      "message": "Validation error",
      "errors": [
        {
          "code": "invalid_enum_value",
          "received": "invalid_status",
          "expected": ["pending", "in_progress", "completed"],
          "path": ["status"],
          "message": "Invalid enum value. Expected 'pending' | 'in_progress' | 'completed', received 'invalid_status'"
        }
      ]
    }
    ```

#### `DELETE /api/tasks/:id`

Deletes a task.

-   **Path Parameters:**
    -   `id`: The ID of the task to delete.
-   **Example Request:**
    ```bash
    curl -X DELETE "http://localhost:3000/api/tasks/1"
    ```
-   **Example Response (200 OK):**
    ```json
    {
      "status": "success",
      "message": "Task deleted successfully",
      "data": null
    }
    ```
-   **Example Response (404 Not Found):**
    ```json
    {
      "status": "error",
      "message": "Task not found"
    }
    ```

## Assumptions and Design Decisions

-   **Database:** MySQL is used as the primary database, managed by Prisma ORM.
-   **Backend Framework:** Express.js is used for building the RESTful API.
-   **Error Handling:** Centralized error handling middleware is used to provide consistent error responses.
-   **Validation:** Zod is used for schema validation on incoming request bodies.
-   **Logging:** Pino is used for structured logging in the backend.
-   **Environment Variables:** Sensitive information like `DATABASE_URL` is managed via `.env` files.
