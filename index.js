const express=require("express");
const { userInfo } = require("os");
const app=express();
const path=require("path");
const { v4 : uuidv4 } =require('uuid');
//import { v4 as uuidv4 } from 'uuid'; not use

const port=8080;
app.use(express.urlencoded({extended:true}));
app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.static(path.join(__dirname,"public")));


const methodOverride = require('method-override');


 
// override with POST having ?_method=DELETE
app.use(methodOverride('_method'));

let posts=[
    {   
        id:uuidv4() ,
        username:"jaydivya",
        content:"hello i am a b.tech student",
    },
    {
         id:uuidv4() ,
      username:"ankit",
      content:" i am very hardworking person",

    },
    {
         id:uuidv4() ,
      username:"aman",
      content:"i am aman pandit " , 
    }

];
app.get("/posts",(req,res)=>{
   res.render("index.ejs",{posts}); 
});

app.get("/posts/new",(req,res)=>{
      res.render("new.ejs");
});

app.post("/posts",(req,res)=>{
    //console.log(req.body);
   
    let{username,content}=req.body;
     let id=uuidv4();
    posts.push({id,username,content});
   // res.send("post request is working fine");
     res.redirect("/posts");
});

app.get("/posts/:id",(req,res)=>{
    let {id}=req.params;
   // console.log(id);
    //res.send("req is working");
    let post=posts.find((p)=>id===p.id);
    //console.log(post);
    res.render("show.ejs",{post});
});
app.patch("/posts/:id",(req,res)=>{
   let {id}=req.params;
    //console.log(id);
   let newcontent=req.body.content;
    let post=posts.find((p)=>id===p.id);
   post.content=newcontent;
 //console.log(post);
   //console.log( newcontent);
   // res.send("patch req is working ");
   res.redirect("/posts");
});
app.get("/posts/:id/edit",(req,res)=>{
   let {id}=req.params;
let post=posts.find((p)=>id===p.id);
  res.render("edit.ejs",{post});
});
app.delete("/posts/:id",(req,res)=>{
     let {id}=req.params;
      posts=posts.filter((p)=>id!==p.id);
      res.redirect("/posts");
    // res.send("delete succes");
});
app.listen(port,()=>{
    console.log("server is listening...");
    
});