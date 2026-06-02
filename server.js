require("dotenv").config();
const app = require("./src/data/app");
const connectDB = require("./src/data/data");

app.listen(3000, () => {
  console.log("Server is running on 3000");
});

connectDB();
