const express = require("express");
const cors = require("cors");
const db = require("./pkg/db");
const jwt = require("./pkg/middleware/auth");
const auth = require("./handlers/auth");
const academies = require("./handlers/academies");
const courses = require("./handlers/courses");

db.init();




const app = express();

app.use(cors());
app.use(express.json());
//Логин
app.post("/register", auth.register);
app.post("/login", auth.login);

app.use(jwt);

// Академии
app.get("/academies", academies.getAll);

app.get("/academies/:id", academies.getOne);
app.post("/academies", academies.create);
app.put("/academies/:id", academies.update);
app.delete("/academies/:id", academies.remove);
// Курсови
app.get("/courses", courses.getAll);
app.get("/courses/:id", courses.getOne);
app.post("/courses", courses.create);
app.put("/courses/:id", courses.update);
app.delete("/courses/:id", courses.remove);



app.listen(3000, () => { console.log("Server running on port 3000");});