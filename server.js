const express = require("express");
const axios = require("axios");

const app = express();
const PORT = 3000;

// Ruta principal
app.get("/", (req, res) => {
    res.send("¡Mi API está funcionando!");
});

// Ruta que consume una API pública
app.get("/usuarios", async (req, res) => {
    try {
        const respuesta = await axios.get("https://jsonplaceholder.typicode.com/users");
        res.json(respuesta.data);
    } catch (error) {
        res.status(500).json({ mensaje: "Error al obtener los usuarios" });
    }
});

app.listen(PORT, () => {
    console.log(`Servidor iniciado en http://localhost:${PORT}`);
});