import Todo from "../models/todo.model.js"
import mongoose from "mongoose"

import asyncHandler from "../middlewares/asyncHandler.js"

export const createTodo = asyncHandler(async (req, res) => {
    const { title, description } = req.body

    // validation
    if (!title || title.trim() == "") {
        return res
            .status(400)
            .json({
                success: false,
                message: "Title is required"
            })
    }

    const newTodo = await Todo.create({
        title,
        description
    })

    return res
        .status(201)
        .json({
            success: true,
            message: "Todo created successfully",
            todo: newTodo
        })


})

export const getAllTodos = asyncHandler(async (req, res) => {
    const { search, sort, page = 1, limit = 10 } = req.query

    // base query
    let query = {}

    // search by title
    if (search) {
        query.title = { $regex: search, $options: "i" } // i for case insensitive
    }

    // sorting
    let sortOption = {}
    if (sort === "asc") sortOption.createdAt = 1
    else sortOption.createdAt = -1 // -1 for desceding order by default


    // pagination
    const skip = (page - 1) * limit

    const todos = await Todo.find(query)
        .sort(sortOption)
        .skip(skip)
        .limit(parseInt(limit))

    const totalTodos = await Todo.countDocuments()

    return res.status(200).json({
        success: true,
        message: "Todos fetched successfully",
        total: totalTodos,
        page: Number(page),
        limit: Number(limit),
        data: todos,
    })
})

export const getTodoById = asyncHandler(async (req, res) => {


    const { todoId } = req.params

    // validate the todoId based on mongoose
    if (!mongoose.Types.ObjectId.isValid(todoId)) {
        return res.status(400).send({
            success: false,
            message: "Invalid Todo ID"
        })
    }

    const todo = await Todo.findById(todoId)

    if (!todo) {
        return res.status(400)
            .send({
                success: false,
                message: `Unable to find the todo with Id ${todoId}.`,
            })
    }

    return res.status(200)
        .send({
            success: true,
            message: "Getting todo by Id",
            todo
        })
})

export const updateTodoById = asyncHandler(async (req, res) => {
    const { todoId } = req.params
    const { title, description } = req.body

    if (!mongoose.Types.ObjectId.isValid(todoId)) {
        return res.status(400).send({
            success: false,
            message: "Invalid Todo ID"
        })
    }

    // Valid input
    if (title === "" || title.trim() === "") {
        return res.status(400).send({
            success: false,
            message: "Title is required"
        })
    }

    // updated todo
    const updatedTodo = await Todo.findByIdAndUpdate(todoId, { title, description }, { new: true, runValidators: true })

    if (!updatedTodo) {
        return res.status(404).send({
            success: false,
            message: "Todo is not found."
        })
    }

    return res.status(200).send({
        success: true,
        message: "Successfully updated the Todo",
        updatedTodo
    })

})

export const toggleCompleteStatus = asyncHandler(async (req, res) => {
    const { todoId } = req.params

    if (!mongoose.Types.ObjectId.isValid(todoId)) {
        return res.status(400).send({
            success: false,
            message: "Invlid todo ID"
        })
    }

    // get current todo
    const todo = await Todo.findById(todoId)
    todo.isComplete = !todo.isComplete

    await todo.save()
    return res.status(200).send({
        success: true,
        message: "Todo toggled successfully",
        todo
    })
})

export const deleteTodo = asyncHandler(async (req, res) => {
    const { todoId } = req.params

    if (!mongoose.Types.ObjectId.isValid(todoId)) {
        return res.status(400).send({
            success: false,
            message: "Invalid Todo ID"
        })
    }

    // delete todo
    const todo = await Todo.findByIdAndDelete(todoId)

    if (!todo) {
        return res.status(400).send({
            success: false,
            message: "Todo not found"
        })
    }

    return res.status(200).send({
        success: true,
        message: "Todo deleted successfully.",
    })
})