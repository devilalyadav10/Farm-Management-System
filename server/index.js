const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const errorHandler = require("./middleware/error");
const homeRoutes = require('./routes/homeRoutes');   
dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use("/api/users", require("./routes/userRoutes"));
app.use("/api/products", require("./routes/productRoutes"));
app.use("/api/orders", require("./routes/orderRoutes"));
app.use('/api/home', homeRoutes);

app.get("/", (req, res) => {
    res.send("API Running");
});

// Error Handler Middleware
app.use(errorHandler);

const startServer = async () => {
    console.log("⏳ Starting server...");

    await connectDB(); // if this fails, it will crash clearly

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
        console.log(`🚀 Server running on port ${PORT}`);
    });
};

startServer();