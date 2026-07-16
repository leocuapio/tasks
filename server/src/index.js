require("dotenv/config");
const express = require("express");
const taskRoutes = require("./routers/taskRoutes")

const app = express();

// Middlewear
app.use(express.json());

app.use("/tasks", taskRoutes);

app.listen(3001, (error) => {
    if (error) {
        console.error("Failed to start server:", error.message);
        process.exit(1);
    }

    console.log("Server is running on Port 3001");
});
