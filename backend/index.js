require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const productRoute = require("./routes/productRoute");
const authRoute = require("./routes/authRoute");
const cartRoute = require("./routes/cartRoute");
const orderRoute = require("./routes/orderRoute");
const wishlistRoute = require("./routes/wishlistRoute");

mongoose
  .connect(process.env.MONGO_URI,{
      dbName: "cartify",
  })
  .then(() => console.log("Mongodb connected successfully"))
  .catch((err) => {
    console.log("Mongodb connection failed : " + err);
    process.exit(1);
  });

const app = express();
const port = process.env.PORT || 5000;


app.use(
  cors({
    origin: process.env.FRONTEND_URL,
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: [
      "Content-Type",
      "Authorization",
      "Cache-Control",
      "Expires",
      "Pragma",
    ],
    credentials: true,
  })
);



app.use(express.json());
app.use(cookieParser());


app.get("/", (req, res) => {
  res.json({ message: "Cartify API is running" });
});

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.use("/api/auth", authRoute);

app.use("/api/products", productRoute);

app.use("/api/cart",cartRoute);

app.use("/api/orders", orderRoute);

app.use("/api/wishlist", wishlistRoute);

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
