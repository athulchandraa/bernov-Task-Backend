
const users =require('../models/employeeModel') 
const bcrypt = require("bcrypt");

// Employee Registration
exports.registerEmployeeController = async (req, res) => {
    console.log("Inside Register Controller");
    console.log(req.body);
    
  try {
    const { name, email, password , role} = req.body;
    // Check existing user
    const existingUser = await users.findOne({ email });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "User already exists. Please login."
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create employee
    const newEmployee = await users.create({
      name,
      email,
      password: hashedPassword,
      role
    });


    res.status(201).json({
      success: true,
      message: "Employee registered successfully",
      data:newEmployee
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// Employee Login
exports.loginController = async (req, res) => {

    console.log("Inside Login Controller");
    
  try {
    const {email, password } = req.body;
    // Check existing user
    const existingUser = await users.findOne({ email });

    if (existingUser) {
        
        const isPasswordMatch=await bcrypt.compare(password,existingUser.password)

        if(isPasswordMatch){
            res.status(200).json({
                message:"User Fetched",
                data:existingUser
            })
        }else{
            res.status(404).json({
                message:"User Authentication Failed",
            })
        }
    }

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// All Employee
exports.allEmployeeController = async (req, res) => {

    console.log("Inside allEmployeeController");
    
  try {
    // Check existing user
    const allEmployee = await users.find({role:{$ne:"admin"}});

    res.status(200).json({
                message:"All Users Fetched",
                data:allEmployee
            })

    

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};




