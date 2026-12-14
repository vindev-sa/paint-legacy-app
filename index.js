const express = require("express");
const app = express();

app.use("/style", express.static(__dirname + "/public/assets/css"));
app.use("/script", express.static(__dirname + "/public/assets/js"));
app.use("/icons", express.static(__dirname + "/public/assets/icons"));

app.get("/", (req, res) => {
    res.sendFile(__dirname + "/public/app.html");
});

app.listen(3000, error => {
    console.log(error || "Acesse em http://localhost:3000");
});
