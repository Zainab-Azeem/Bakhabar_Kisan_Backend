const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");



// Routes
const authRoutes = require("./routes/auth.routes");


const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());


app.use(
  cors({
    // origin: "http://localhost:5000", // frontend
     origin:"*",
    credentials: true,
  })
);



// ---------------- ROUTES ----------------
app.use("/auth", authRoutes);






module.exports = app;