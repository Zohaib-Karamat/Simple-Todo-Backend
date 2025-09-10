import express from "express";
import { createTask, deleteAllTasks, deleteTaskById, getAllTasks, getSpecificTask, updateTaskById } from "../controllers/taskController.js";


const route = express.Router();

route.post("/create",createTask)
route.get("/getall",getAllTasks)
route.get("/getone/:id",getSpecificTask)
route.put("/update/:id",updateTaskById)
route.delete("/deleteall",deleteAllTasks)
route.delete("/deleteone/:id",deleteTaskById)

export default route;