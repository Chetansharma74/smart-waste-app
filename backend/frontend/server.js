const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./configdb");

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Smart Waste API Running");
});

app.listen(5000, () => console.log("Server running on port 5000"));
