# Todo Application Backend

A robust RESTful API built with Node.js, Express, and MongoDB for managing a Todo list. This backend provides full CRUD functionality, pagination, searching, and sorting capabilities.

## 🚀 Features

* **Full CRUD**: Create, Read, Update, and Delete todos.
* **Advanced Querying**: Search todos by title and sort by creation date.
* **Pagination**: Efficiently handle large datasets with page and limit parameters.
* **Status Toggling**: Easily mark todos as complete or incomplete.
* **Robust Validation**: MongoDB ObjectId validation and input sanitization.
* **Centralized Error Handling**: Uses an `asyncHandler` middleware for clean, consistent error responses.

## 🛠️ Tech Stack

* **Node.js**: JavaScript runtime environment.
* **Express.js**: Web framework for Node.js.
* **MongoDB**: NoSQL database for data storage.
* **Mongoose**: ODM (Object Data Modeling) for MongoDB.

## 📡 API Endpoints

### 1. Create a Todo
* **Endpoint**: `POST /api/todos`
* **Body**:
```json
{
  "title": "Task Title",
  "description": "Optional description"
}
```
* **Success**: `201 Created`

### 2. Get All Todos
* **Endpoint**: `GET /api/todos`
* **Query Parameters**:
  * `search`: Search by title (case-insensitive).
  * `sort`: `asc` or `desc` (default: `desc`).
  * `page`: Page number (default: `1`).
  * `limit`: Items per page (default: `10`).
* **Success**: `200 OK`

### 3. Get Todo by ID
* **Endpoint**: `GET /api/todos/:todoId`
* **Success**: `200 OK`

### 4. Update Todo
* **Endpoint**: `PUT /api/todos/:todoId`
* **Body**:
```json
{
  "title": "Updated Title",
  "description": "Updated description"
}
```
* **Success**: `200 OK`

### 5. Toggle Completion Status
* **Endpoint**: `PATCH /api/todos/toggle/:todoId`
* **Description**: Inverts the `isComplete` status.
* **Success**: `200 OK`

### 6. Delete Todo
* **Endpoint**: `DELETE /api/todos/:todoId`
* **Success**: `200 OK`

---

## 💻 Getting Started

### Prerequisites
* Node.js installed
* MongoDB instance (Local or Atlas)

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/swayam9705/Todo-Application-Backend.git
cd ./Todo-Application-Backend
```

2. **Install dependencies**
```bash
npm install
```

3. **Environment Setup**
Create a `.env` file in the root directory and add your configuration:
```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
```

4. **Run the application**
```bash
# Development mode
npm run dev

# Production mode
npm start
```

## 🏗️ Project Structure

```text
├── src
│   ├── controllers    # Route logic (createTodo, getAllTodos, etc.)
│   ├── models         # Mongoose schemas (todo.model.js)
│   ├── middlewares    # Custom middlewares (asyncHandler, errorMiddleware)
│   ├── routes         # API route definitions
│   └── app.js         # Express app configuration
└── server.js          # Entry point and DB connection
```