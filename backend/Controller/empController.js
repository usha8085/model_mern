 const empmodel= require("../model/empmodel")
const DataSave =async (req,res)=>{
    const {name,rollno,fees,city}=req.body;
    const employee=await empmodel.create({
       name:name,
       rollno:rollno,
       fees:fees,
       city:city
    })
    res.send("Data succesfully save!")
    console.log(req.body);
    res.send("oookkk")
}
const Display=async(req,res)=>{
    const employee =await empmodel.find();
    res.send(employee);
}
module.exports={
    DataSave,
    Display
}