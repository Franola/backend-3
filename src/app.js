import express from 'express';
import mongoose from 'mongoose';
import dotenv from "dotenv";
import usersRouter from './routes/users.router.js';
import petsRouter from './routes/pets.router.js';
import adoptionsRouter from './routes/adoption.router.js';
import mocksRouter from './routes/mocks.router.js';
import swaggerUi from "swagger-ui-express";
import swaggerJsdoc from "swagger-jsdoc";
import __dirname from './utils/index.js';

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

const options = {
    definition: {
        openapi: "3.0.0",
        info: {
            title: "API de ejemplo con Swagger",
            version: "1.0.0",
            description: "Documentación de la API usando Swagger",
        },
    },
    apis: [__dirname + "/docs/*.yaml"],
};

const swaggerSpec = swaggerJsdoc(options);
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use('/api/users', usersRouter);
app.use('/api/pets', petsRouter);
app.use('/api/adoptions', adoptionsRouter);
app.use('/api/mocks', mocksRouter);

app.get('/', (req, res) => {
    res.json({
        message: 'API funcionando correctamente',
    });
});

app.listen(PORT, () => {
    console.log(`Servidor escuchando en el puerto ${PORT}`);
});