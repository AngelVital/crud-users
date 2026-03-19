const express = require('express');
const router = express.Router();
const data = require('../data/users');
const { tokenAuth } = require('../middleware/tokenMiddleware');

// Aplicar tokenAuth a todos los métodos en este router
// El middleware en sí ignora las peticiones GET, por lo que es seguro usarlo de forma global aquí
router.use(tokenAuth);

// GET: Obtener todos los usuarios
router.get('/', (req, res) => {
    res.json(data.getUsers());
});

// GET: Obtener un usuario por ID
router.get('/:id', (req, res) => {
    const user = data.getUserById(req.params.id);
    if (!user) {
        return res.status(404).json({ message: 'Usuario no encontrado' });
    }
    res.json(user);
});

// POST: Crear un nuevo usuario
router.post('/', (req, res) => {
    const { name, email } = req.body;
    
    if (!name || !email) {
        return res.status(400).json({ message: 'El nombre y el email son requeridos' });
    }

    const newUser = data.addUser(name, email);
    res.status(201).json(newUser);
});

// PUT: Actualizar un usuario existente
router.put('/:id', (req, res) => {
    const { name, email } = req.body;
    const user = data.updateUser(req.params.id, name, email);
    
    if (!user) {
        return res.status(404).json({ message: 'Usuario no encontrado' });
    }

    res.json(user);
});

// DELETE: Eliminar un usuario
router.delete('/:id', (req, res) => {
    const deletedUser = data.deleteUser(req.params.id);
    
    if (!deletedUser) {
        return res.status(404).json({ message: 'Usuario no encontrado' });
    }

    res.json({ message: 'Usuario eliminado correctamente', user: deletedUser });
});

module.exports = router;
