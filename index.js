const express = require("express")
const path = require("path")
const app = express()
const rutas = require("./routes/rutas")
require("dotenv").config()


app.set('view engine', 'ejs')
app.use(express.static("public"))
app.use(express.urlencoded({ extended: true }));
var port = process.env.port || 3000;

app.use("/", rutas)

app.listen(port, () => {
    console.log("Servidor en http://localhost:" + port);
});