const express = require("express");
const app = express();
const cors = require("cors");
const bodyParser = require("body-parser");

require("./config/connection.js");
const User = require("./Modals/testModal.js");

const PORT = 8000;
app.use(cors());
app.use(bodyParser.json());
const TestRoutes = require("./Routes/testRoutes.js");
const PatientRoutes = require("./Routes/patientRoutes.js");

app.use("/test", TestRoutes);
app.use("/patient", PatientRoutes);
app.listen(PORT, () => {
  console.log("Local host is running on port 8000");
});

// async function insert() {
//   User.create({
//     name: "Harsh",
//     email: "harshk@gmail.com",
//   });
// }
// insert();

// harshk2807_db_user;
// cuEski8CjmJrmolb
//https://cloud.mongodb.com/v2/68c9533686b19a78f228edb3#/metrics/replicaSet/68c95412f190823529b8c732/explorer/test/users/find
