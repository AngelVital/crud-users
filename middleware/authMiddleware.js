const globalAuth = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    if (authHeader !== 'fha5HpDXSXSjKU0QCbdXiz1a') {
        return res.status(401).json({ message: 'No autorizado: Falta Authorization o es incorrecto.' });
    }
    next();
};

module.exports = { globalAuth };
