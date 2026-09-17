const mongoose = require("mongoose");
const path = require("path");
require("dotenv").config({ path: path.join(__dirname, "../.env") });

const initData = require("./data.js");
const Product = require("../models/Product.js");

const MONGO_URL = process.env.MONGO_URI;

async function main() {
  await mongoose.connect(MONGO_URL, {
    dbName: "cartify",
  });

  
  console.log("Connected To DB");

  await initDB();
  await mongoose.disconnect();
}

main().catch((err) => {
  console.log(err);
});

const initDB = async () => {
  await Product.deleteMany({});

  await Product.insertMany(initData.data);

  console.log("Data was initialized.");
};
