const mongoose = require("mongoose");
mongoose
  .connect(
    "mongodb+srv://harshk2807_db_user:cuEski8CjmJrmolb@cluster0.skdusbt.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0"
  )
  .then(() => {
    console.log("Database Connect Successfully");
  })
  .catch((err) => {
    console.log("Something went wrong!");
  });
