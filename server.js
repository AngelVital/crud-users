const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

const { globalAuth } = require('./middleware/authMiddleware');
const userRoutes = require('./routes/users');

app.use(express.json());

// Middleware de autorización global
app.use(globalAuth);

// Rutas de usuarios
app.use('/users', userRoutes);

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});
