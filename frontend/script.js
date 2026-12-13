const API_URL = "http://localhost:3000/api/todos";

const input = document.querySelector("#input-tugas");
const btnTambah = document.querySelector("#btn-tambah");
const pesanError = document.querySelector("#pesan-error");
const daftar = document.querySelector("#daftar");

function tampilkan(todos) {
    daftar.textContent = "";
    todos.forEach((todo) => {
        const item = document.createElement("li");
        const teks = document.createElement("span");
        teks.textContent = todo.text;
        if (todo.completed) item.classList.add("selesai");

        const btnHapus = document.createElement("button");
        btnHapus.textContent = "Hapus";
        btnHapus.addEventListener("click", () => hapusTodo(todo.id));

        item.appendChild(teks);
        item.appendChild(btnHapus);
        daftar.appendChild(item);
    });
}

async function ambilTodos() {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) {
            throw new Error("Status respons: " + response.status);
        }
        const hasil = await response.json();
        tampilkan(hasil.data);
    } catch (error) {
        console.log("Detail error:", error.message);
        daftar.textContent = "Maaf, data gagal dimuat";
    }
}

async function tambahTodo(text) {
    const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text })
    });
    if (response.ok) {
        ambilTodos();
    }
}

async function hapusTodo(id) {
    const response = await fetch(API_URL + "/" + id, { method: "DELETE" });
    if (response.ok) {
        ambilTodos();
    }
}

btnTambah.addEventListener("click", () => {
    const teks = input.value.trim();
    if (teks === "") {
        pesanError.textContent = "Tugas tidak boleh kosong!";
        return;
    }
    pesanError.textContent = "";
    tambahTodo(teks);
    input.value = "";
});

ambilTodos();