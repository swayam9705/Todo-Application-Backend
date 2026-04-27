import { Router } from "express"

import {
    createTodo,
    getAllTodos,
    getTodoById,
    updateTodoById,
    toggleCompleteStatus,
    deleteTodo
} from "../controllers/todo.controller.js"

const router = Router()

router.get("/", getAllTodos) // get all the todos
router.post("/add", createTodo) // create todo
router.get("/:todoId", getTodoById) // get a single todo by ID
router.put("/:todoId", updateTodoById) // update an entire todo document
router.patch("/toggle/:todoId", toggleCompleteStatus) // toggles the completion status
router.delete("/:todoId", deleteTodo) // delete a single todo

export default router