const express = require("express");

const app = express();

// Middlewear
app.use(express.json());

// app.get("/", (req, res) => {
//     res.json({message: "API is running"});
// });

app.get("/tasks", (req, res) => {
    res.json(tasks)
})

app.post("/tasks", (req, res) => {
    if (!req.body.title ) {
        return res.status(400).json({
            error: "Title is required"
        })
    };
    
    const newTask = {
        id: tasks.length + 1,
        title: req.body.title,
        completed: false
    }

    tasks.push(newTask);

    res.status(201).json(newTask);
})

app.delete("/tasks/:id", (req, res) => {
    const taskId = Number(req.params.id);
    const task = tasks.find(t => t.id === taskId);
    if (task) {
        tasks = tasks.filter(task => task.id !== taskId);
        res.json(tasks);
    } else {
        return res.status(404).json({
            error:"Task not found."
        });
    }; 
})

app.patch("/tasks/:id", (req,res) => {
    const taskId = Number(req.params.id)
    const task = tasks.find(t => t.id === taskId)
    if (task) {
        if (req.body.title !== undefined) {
            task.title = req.body.title;
        }
        if (req.body.completed !== undefined) {
            task.completed = req.body.completed;
        };
        res.json(task);
    } else {
        return res.status(404).json({
            error: " Task not found"
        })
    }
});

app.put("/tasks/:id", (req, res) => {
    const taskId = Number(req.params.id);
    const task = tasks.find(t => t.id === taskId);

    if (!task) {
        return res.status.json({
            error: "Task not found"
        })
    };

    if (!req.body.title || req.body.completed === undefined) {
        return res.status.json({
            error: "Title and completed are required"
        });
    }
    task.title = req.body.title;
    task.completed = req.body.completed;

    res.json(task)
})

app.listen(3001, () => {
    console.log("Server is running on Port 3001");
});
