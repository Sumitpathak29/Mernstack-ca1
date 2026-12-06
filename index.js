import express from "express"
const app = express();
const port =3000;

app.get("/",(req,res) =>{
    res.send("hello world")
});

app.post("/student/1",(req,res)=>{
    res.send("")
});

app.put("/student/1",(req,res)=>{
    res.send("")
});

app.listen(3000,()=>
    console.log("server 3000 is running")
)
