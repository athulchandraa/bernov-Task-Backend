const mongoose=require('mongoose')

require("node:dns/promises").setServers(["1.1.1.1","8.8.8.8"]);

const db=process.env.DB_NAME

mongoose.connect(db).then((res)=>{
    console.log("Database connection Success");
    
}).catch(err=>{
    console.log("Connection Failed");
    console.log(err);
})