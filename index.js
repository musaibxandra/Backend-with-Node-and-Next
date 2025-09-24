require('dotenv').config();
const express = require('express');
const app = express();
const port = 4000;

app.get("/", (req, res) => {
    res.send("Whatup World!!!!!")
});

app.get("/twitter", (req, res) => {
    res.send("musaib xandra whatup bro World!!!!!")
});
app.get("/Login", (req, res) => {
    res.send("<h1>Welcome, whatup  World!!!!!</h1>")
});

app.listen(port, () => {
    console.log(`Example app port listening, ${port}`)
})