const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv").config();
const connectDB = require("./config/db");

const app = express();

//connectDB()
app.use(cors());
const PORT = process.env.PORT || 3333;

app.listen(PORT, () => {
  console.log("app listing in port 3333");
});
