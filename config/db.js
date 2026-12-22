const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const connect = await mongoose.connect(process.env.MONGODB_URI);
    console.log("data base connected successfully");
  } catch (err) {
    console.log("error form catch methord ", err);
  }
};
module.exports = connectDB;
