const express = require("express");
const morgan = require("morgan");
const dotenv = require("dotenv");
const colors = require("colors");
const cors = require("cors");
const connectDB = require("./config/db");

dotenv.config();

connectDB();

const app = express();

app.use(express.json());
app.use(cors());
app.use(morgan("dev"));

app.use('/api/v1/users', require("./routes/userRouter"));
app.use('/api/v1/todo', require("./routes/todoRouter"))
app.use('/api/v1/test', require("./routes/testRouter"));

const PORT = process.env.PORT || 8000;
process.env.DEV_MODE = process.env.DEV_MODE || "development";

app.listen(PORT, () => {
    console.log(`Node server running in ${process.env.DEV_MODE} mode on port ${PORT}`.bgMagenta.white);
});