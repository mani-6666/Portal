const express = require('express');
const dotenv = require("dotenv").config();
const mongoose = require("mongoose");
const Routes = require("./routes/route");

const dbConnect = async () =>{
    try {
        const conn = await mongoose.connect(process.env.CONNECTION_STRING);
        console.log(`Database connected :${conn.connection.host}, ${conn.connection.name}`
        );
    }catch (error) {
        console.error(error.message); 
        process.exit(1)
    }
};

dbConnect(); 

const app = express();

app.use(express.json());

//ROUTES
app.use("/api/auth", Routes)
app.use("/api/users", Routes)
app.use("/api/forgot_password", Routes)

//sTART SERVER
 const PORT = process.env.PORT || 3002;
 app.listen(PORT,()=>{
     console.log(`server started on port ${PORT}`);
 })