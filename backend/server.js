const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(express.json());
app.use(cors());

mongoose.connect("mongodb://127.0.0.1:27017/mernDB")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

const productRoutes = require("./routes/product");
app.use("/api", productRoutes);

app.listen(8000, () => console.log("Server running on port 8000"));
