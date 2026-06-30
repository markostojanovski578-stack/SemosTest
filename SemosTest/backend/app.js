const express = require("express");
const db = require("./pkg/db");
const universities = require("./controllers/universities");
const faculties = require("./controllers/faculties");


db.init();


const app = express();

app.use(express.json());
app.set("view engine","ejs");




app.get("/universities", universities.page);
app.post("/universities", universities.create);
app.post("/universities/delete/:id", universities.remove)
app.post("/universities/update/:id", universities.update)




app.get("/faculties", faculties.page);
app.post("/faculties", faculties.create);
app.post("/faculties/delete/:id", faculties.remove);
app.post("/faculties/update/:id", faculties.update);



app.get("/",(req,res)=>{ res.redirect("/universities");});



app.listen(3000,()=>{console.log("Server running on port 3000");});