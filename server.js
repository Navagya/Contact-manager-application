// const express = require("express");
// const mongoose = require("mongoose");
// const dotenv = require("dotenv").config();
// const errorHandler = require("./middleware/errorHandler");
// const connectDB = require("./config/dbConnection");

// const app = express();
// const port = process.env.PORT || 5001;

// // 🔌 Connect to MongoDB
// connectDB();

// app.use(express.json());

// // 📦 Routes
// app.use("/api/contacts", require("./routes/contactRoutes"));

// // ✅ DB Connection Test Route
// app.get("/api/db-status", (req, res) => {
//     const status = {
//         0: "Disconnected",
//         1: "Connected",
//         2: "Connecting",
//         3: "Disconnecting",
//     };

//     res.status(200).json({
//         connection: status[mongoose.connection.readyState],
//     });
// });

// // 🛠 Error Handler
// app.use(errorHandler);

// // 🚀 Start Server
// app.listen(port, () => {
//     console.log(`Server running on port ${port}`);
// });

const express=require("express");
const errorHandler=require("./middleware/errorHandler");
const dotenv=require("dotenv").config();
const connectDB = require("./config/dbConnection");

const app=express();

const port = process.env.PORT || 5000;
connectDB();

app.use(express.json());
app.use("/api/contacts",require("./routes/contactRoutes"));
app.use(errorHandler);

app.listen(port,()=>{
    console.log(`Server running on the port ${port}`);
});
