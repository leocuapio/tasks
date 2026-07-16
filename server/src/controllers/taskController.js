require("dotenv/config");

const { PrismaClient } = require("@prisma/client");
const { PrismaPg } = require("@prisma/adapter-pg");

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

async function getTasks (req, res) {
    const tasks = await prisma.task.findMany();
    res.json(tasks);
}

async function postTask (req, res) {
    if (!req.body.title ) {
        return res.status(400).json({
            error: "Title is required"
        })
    };


    const createdTask = await prisma.task.create({
        data: {title: req.body.title}
    });

    res.status(201).json(createdTask);
};

async function delTask (req, res) {
    const taskId = Number(req.params.id);
    const task = await prisma.task.findUnique({
        where: {id: taskId}
    })
    if (task) {
        const deletedTask = await prisma.task.delete({
            where: {id: taskId}
        })
        res.json(deletedTask);
    } else {
        return res.status(404).json({
            error:"Task not found."
        });
    }; 
};

async function putTask(req, res) {
    const taskId = Number(req.params.id);
    const task = await prisma.task.findUnique({
        where: {id: taskId}
    })
    if (!task) {
        return res.status(404).json({
            error: "Task not found"
        })
    };

    if (!req.body.title || req.body.completed === undefined) {
        return res.status(404).json({
            error: "Title and completed are required"
        });
    }
    // task.title = req.body.title;
    // task.completed = req.body.completed;
    const updatedTask = await prisma.task.update({
        where: {id: taskId},
        data: {
            title: req.body.title,
            completed: req.body.completed
        }
    })

    res.json(updatedTask)
};

async function patchTask(req, res) {
    const taskId = Number(req.params.id)
    const task = await prisma.task.findUnique({
        where: {id: taskId}
    })
    if (task) {
        if (req.body.title !== undefined || req.body.completed !== undefined) {
            const updatedTask = await prisma.task.update({
                where: {
                    id: taskId,
                },
                data: {
                    title: req.body.title,
                    completed: req.body.completed
                }
            })
            res.json(updatedTask);
        } else {
            return res.status(400).json({
                error: "No fields provided"
            });
        }
    } else {
        return res.status(404).json({
            error: " Task not found"
        })
    }
    
}

module.exports = {
    getTasks,
    postTask,
    delTask,
    putTask,
    patchTask
};
