import Todo from "../models/todo.model.js"
import mongoose from "mongoose"

export const createTodo = async (req, res) => {
    try {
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

    }
    catch (err) {
        return res
            .status(500)
            .json({
                success: false,
                message: "Internal server error",
                error: err
            })
    }
}

export const getAllTodos = async (req, res) => {
    try {
        const { search, sort, page=1, limit=10 } = req.query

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
    }
    catch (err) {
        return res.status(500)
            .json({
                success: false,
                message: "Internal server error",
                error: err
            })
    }
}

export const getTodoById = async (req, res) => {
    
    try {
        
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
    } catch (err) {
        return res.status(500)
                .send({
                    success: false,
                    message: "Internal Server Error.",
                    error: err.message
                })
    }
}