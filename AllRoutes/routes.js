const express=require('express')
const employeeController=require('../controller/employeeController')
const taskController=require('../controller/taskController')

const route=new express.Router()

route.post('/register',employeeController.registerEmployeeController)

//Login
route.post('/login',employeeController.loginController)

//add Task
route.post('/add-task',taskController.createTaskController)

//All Tasks
route.get('/all-task',taskController.allTaskController)

//All Employee
route.get('/all-employee',employeeController.allEmployeeController)

//Delete Task
route.delete('/delete/:id',taskController.deleteTaskController)

//Get My Task
route.post('/get-task',taskController.getMyTaskController)






module.exports=route