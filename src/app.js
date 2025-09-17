import express from 'express';
import mongoose from 'mongoose';
import dotenv from "dotenv";
import usersRouter from './routes/users.router.js';
import petsRouter from './routes/pets.router.js';
import mocksRouter from './routes/mocks.router.js';

dotenv.config();
const URL_MONGO = process.env.MONGO_URI;

const app = express();
const PORT = 8080;

app.use(express.json());

mongoose.connect(URL_MONGO, {
    dbName: "CoderApp",
}).then(() => { 
    console.log("Conectado a la base de datos MongoDB");
}).catch((error) => {
    console.error("Error al conectar a la base de datos:", error);
});

app.use('/api/users', usersRouter);
app.use('/api/pets', petsRouter);
app.use('/api/mocks', mocksRouter);

app.get('/', (req, res) => {
    res.json({
        message: 'API funcionando correctamente',
    });
});

app.listen(PORT, () => {
    console.log(`Servidor escuchando en el puerto ${PORT}`);
});