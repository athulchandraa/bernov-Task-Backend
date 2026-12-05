const tasks=require('../models/taskModel')

//add task

const Task = require("../models/taskModel");

// Create Task
exports.createTaskController = async (req, res) => {
  try {
    const { title, description, priority, assignedTo } = req.body;

    const newTask = await tasks.create({
      title,
      description,
      priority,
      assignedTo
    });

    res.status(201).json({
      success: true,
      message: "Task created successfully",
      task: newTask
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};




// All Task
exports.allTaskController = async (req, res) => {
    console.log("Inside all Task Controller");
  try {
    const allTasks=await tasks.find()
     res.status(201).json({
      success: true,
      message: "All Task Fetched successfully",
      data: allTasks
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Delete Task
exports.deleteTaskController = async (req, res) => {
    console.log("Inside deleteTaskController");
    const{id}=req.params
  try {
    
    const deleteTask=await tasks.findByIdAndDelete({_id:id})
    res.status(200).json({
        message:"Task Deleted",
        data:deleteTask
    })

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


//Get My Task
exports.getMyTaskController = async (req, res) => {
    console.log("Inside getMyTaskController");
    console.log(req.body);
    
    const {email}=req.body
    console.log(email);
    
  try {
    const myTasks=await tasks.find({assignedTo:email})
     res.status(200).json(myTasks);

     console.log(myTasks);
     

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
