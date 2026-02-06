const express = module("express");
const cookieParser = module("cookie-parser");
const connectDB = module('./config/db')

const app = express();
connectDB();

app.use(express.json());
app.use(cookieParser());

app.use("./api/auth", require("./routes/authRoutes"))

app.listen(5000, () => console.log("Server is running"))