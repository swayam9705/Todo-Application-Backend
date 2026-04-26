import { Router } from "express"

import { createTodo, getAllTodos, getTodoById } from "../controllers/todo.controller.js"

const router = Router()

router.get("/", getAllTodos) // get all the todos
router.post("/add", createTodo) // create todo
router.get("/:todoId", getTodoById) // get a single todo by ID

export default router