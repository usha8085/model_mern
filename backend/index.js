const express = require("express");
const app = express();
const EmpRoute = require("./Route/empRoute"); 
const cors = require("cors");
const bodyParser = require("body-parser"); 
const mongoose= require("mongoose")
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

mongoose.connect("mongodb://127.0.0.1:27017/anshikadb").then(()=>{
    console.log("db succesfully connected")
})
app.use(cors());
app.use("/employee",EmpRoute);
app.listen(8000,()=>{
    console.log("server run on port 8000")
})
