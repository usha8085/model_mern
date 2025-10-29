import axios from "axios";
import { useState,useEffect } from "react";

const Display=()=>{
   const [mydata,setdata]=useState([]);
   const loadData=async()=>{
    let api="http://localhost:8000/employees/display";
    const response=await axios.get(api);
    console.log(response.data);
    setdata(response.data)
   } 
   useEffect(()=>{
    loadData();
   },[]);

const ans = mydata.map((key)=>{
    return(
        <>
        <tr>
            <td>{key.name}</td>
            <td>{key.rollno}</td>
            <td>{key.fees}</td>
            <td>{key.city}</td>

        </tr>
        
        </>
    )
})

return(
    <>
    <h2>welcome to the Display</h2>

    <table border="1px solid red " >

        <tr>
            <th >name</th>
            <th>rollno</th>
            <th>fees</th>
            <th>city</th>

        </tr>
        {ans}
    </table>
    </>
)
}
export default Display;