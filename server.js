const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

let todos = [
    { id: 1, text: "Belajar Express.js", completed: false },
    { id: 2, text: "Membuat REST API", completed: false },
    { id: 3, text: "Testing dengan Postman", completed: true }
];

app.get("/api/todos", (req, res) => {
    res.json({
        success: true,
        message: "Data to-do berhasil diambil",
        data: todos
    });
});

app.post("/api/todos", (req, res) => {
    const text = req.body.text;

    if (!text || text.trim() === "") {
        return res.status(400).json({
            success: false,
            message: "Text tidak boleh kosong"
        });
    }

    const todoBaru = {
        id: todos.length > 0 ? todos[todos.length - 1].id + 1 : 1,
        text: text.trim(),
        completed: false
    };
    todos.push(todoBaru);

    res.json({
        success: true,
        message: "To-do berhasil ditambahkan",
        data: todoBaru
    });
});

app.delete("/api/todos/:id", (req, res) => {
    const id = Number(req.params.id);
    const index = todos.findIndex((todo) => todo.id === id);

    if (index === -1) {
        return res.status(404).json({
            success: false,
            message: "To-do tidak ditemukan"
        });
    }

    todos.splice(index, 1);
    res.json({ success: true, message: "To-do berhasil dihapus" });
});
app.listen(PORT, () => {
    console.log("Server aktif di http://localhost:" + PORT);
});