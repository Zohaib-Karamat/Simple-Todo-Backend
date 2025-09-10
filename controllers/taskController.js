import taskModel from "../model/taskModel.js";

export const createTask = async (req,res) => {
    try {
        const newTask = new taskModel(req.body);
        const {title} = newTask;
        const taskExists = await taskModel.findOne({title});
        if (taskExists) {
            console.log("User already exists");
            res.status(400).json({message: "User already exists!."});
        }
        const newData = await newTask.save();
        res.status(200).json({message: newData})
        console.log("Task created successfully")
    } catch (error) {
        console.log("Error"+error);
        res.status(500).json({message: error.message})
    }
}

export const getAllTasks = async (req,res) => {
    try {
        const newData = await taskModel.find();
        if (newData.length === 0 || !newData) {
            console.log("No data found!")
            res.status(404).json({message: "No data found!"})
        }
        console.log("Data fetched successfully.")
        res.status(200).json(newData);
    } catch (error) {
        console.log(error)
        res.status(500).json({message:error.message})
    }
}

export const getSpecificTask = async (req,res) => {
    try {
        const id = req.params.id;
        const data = await taskModel.findById(id);
        if (!data) {
            console.log("No data found!")
            res.status(404).json({message: "No data found!"})
        }
        console.log("Data fetched successfully.")
        res.status(200).json(data);
    } catch (error) {
        console.log(error)
        res.status(500).json({message:error.message})
    }
} 

export const deleteAllTasks = async (req,res) => {
    try {
        const newData = await taskModel.find();
        if (newData.length === 0 || !newData) {
            console.log("No data found!")
            res.status(404).json({message: "No data found!"})
        }
        await taskModel.deleteMany({});
        console.log("Data deleted successfully.")
        res.status(200).json({message: "Data deleted successfully."});
    } catch (error) {
        console.log(error)
        res.status(500).json({message:error.message})
    }
}

export const deleteTaskById = async (req,res) => {
    try {
        const id = req.params.id;
        const data = await taskModel.findById(id);
        if(!data){
            console.log("Data not found!")
            res.status(404).json({message: "Data not found!"})
        }
        await taskModel.findByIdAndDelete(id);
        res.status(200).json({message: "Task deleted successfully."});
        console.log("Task deleted successfully.")
    } catch (error) {
        console.log(error);
        res.status.json({message:error.message})
    }
}

export const updateTaskById = async (req,res) => {
    try {
        const id = req.params.id;
        const data = await taskModel.findById(id);
        if(!data){
            console.log("Data not found!")
            res.status(404).json({message: "Data not found!"})
        }
        const updateData = await taskModel.findByIdAndUpdate(id,req.body,{new:true});
        res.status(200).json(updateData);
        console.log("User deleted successfully.")
    } catch (error) {
        console.log(error);
        res.status.json({message:error.message})
    }
}