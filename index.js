const express = require('express');
const app = express();
const path = require('path');
const fs = require('fs');
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(__dirname, 'public')));
app.set("view engine", "ejs");

app.get("/",(req, res)=>{
    fs.readdir(`./files`, (err, files)=>{
       res.render("index.ejs", { files:files });
    })
})
const toCamelCase = (str)=>{
     return str
        .toLowerCase()
        .split(" ")
        .map((word, index) => {
            if (index === 0) return word;
            return word.charAt(0).toUpperCase() + word.slice(1);
        })
        .join("");
}
app.post("/create",(req,res)=>{
    const title = req.body.title;
    const fileName = toCamelCase(title);
    fs.writeFile(`./files/${fileName}.txt`,req.body.details, (err) => {
        if (err) throw err;
        res.redirect("/");
    })
})
app.get("/files/:filename",(req,res)=>{
    fs.readFile(`./files/${req.params.filename}`,"utf-8", (err, fileData)=>{
    res.render("details.ejs", { fileData:fileData, filename:req.params.filename });
    })
})
app.get("/delete/:filename",(req,res)=>{
    const fileName = req.params.filename;
    fs.unlink(`./files/${fileName}`, ()=>{
            res.redirect('/');
    })
})
app.get("/edit/:filename",(req,res)=>{
    fs.readFile(`./files/${req.params.filename}`,"utf-8", (err, fileData)=>{
    res.render("edit.ejs", { fileData:fileData, filename:req.params.filename });
    })
})
app.post("/edit",(req,res)=>{
    const title = req.body.title;
    const details = req.body.details;
        fs.writeFile(`./files/${title}.txt`,details,()=>{
            res.redirect("/");
        });
    })

app.listen(3000,()=>{
    console.log("server is listening on port 3000");
})