const tokenAuth = (req, res, next) => {
    if (req.method !== 'GET') {
        const tokenHeader = req.headers['token'];
        if (tokenHeader !== 'HIZe4D32twWOUP9h0I1IVTlr') {
            return res.status(401).json({ message: 'No autorizado: Falta token o es incorrecto para esta operación.' });
        }
    }
    next();
};

module.exports = { tokenAuth };
