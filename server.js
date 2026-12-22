const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");

const app = express();
app.use(express.json());
connectDB();
app.use(cors());
app.use("/users", require("./routes/users"));
const PORT = process.env.PORT || 3333;

app.listen(PORT, () => {
  console.log(`App listening on port ${PORT}`);
});
