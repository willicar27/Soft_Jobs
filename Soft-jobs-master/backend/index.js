import express from 'express';
import { softModel } from './models/soft.model.js';
import jwt from 'jsonwebtoken'
import cors from 'cors';
const app = express();

app.use(cors());
app.use(express.json());

app.listen(3000, console.log("Servidor operativo"));

app.get("/", async (req, res) => {
    res.send("hola");
});

app.post("/usuarios", async (req, res) => {
    try {
        const usuario = req.body;
        await softModel.registrarUsuario(usuario);
        res.json({ message:"Usuario creado con Exito" });
    } catch (error) {
        res.status(500).json({ error: error.message || "Error interno" });
    }
});

app.post("/login", async (req, res) => {
    try {
        const {email, password } = req.body;
        await softModel.verificarCredenciales(email, password);
        const token = jwt.sign({ email }, "az_AZ", {expiresIn: "1h"});
        res.send(token);
    } catch (error) {
        console.log(error);
        res.status(error.code || 500).send(error)
    }
});

app.get("/usuarios/:id", async (req, res) => {
    try {
        const Authorization = req.header("Authorization");
        const token = Authorization.split("")[1];
        const decoded = jwt.verify(token, "az_AZ");
        const { email } = decoded;

        res.status(200).send(`El ${email} se encuentra autenticado`);
    } catch {
        res.status(error.code || 401).send("El usuario no se encuentra autenticado")
    }
});