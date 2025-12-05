import express from "express";
import bodyParser from "body-parser";

const app = express();
const port = 3000;

app.use(bodyParser.urlencoded({extended:true}));

app.use(express.static("public"));

let posts = [
    { id: 1, title: "First post", content: "Hello world"},
    {id: 2, title: "Another post", content: "More text"}    
];

app.get("/", (req, res) => {
    res.render("index.ejs", {
        savedPosts: posts
    });
});
app.get("/form", (req, res) => {
    res.render("form.ejs")
})
app.post("/submit", (req, res) => {
    const newId = posts.length + 1
   const newPost = {
    id: newId,
    title: req.body["title"],
    content: req.body["content"]
   }
   posts.push(newPost);
   
   res.redirect("/")
   
})
app.post("/edit/:id", (req, res) => {
    const postId = parseInt(req.params.id);
    const {title, content} = req.body;

    const post = posts.find(p => p.id === postId);

    if(!post) {
        return res.send("Post not found");
    }
    post.title = title;
    post.content = content;

    res.redirect("/")
})
app.get("/edit/:id", (req, res) => {
    const postId = parseInt(req.params.id);
    const post = posts.find(p => p.id === postId);

    if(!post) {
        return res.send("Post not found");
    }
    res.render("edit.ejs", {post});
});
app.post("/delete/:id", (req, res) => {
    const postId = parseInt(req.params.id);
    posts = posts.filter(post => post.id !== postId);

    res.redirect("/")
})
app.get("/contact", (req, res) => {
    res.render("contact.ejs")
});
app.get("/about", (req, res) => {
    res.render("about.ejs")
});


app.listen(port, () => {
    console.log(`server running on port ${port}`)
});