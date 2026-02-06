exports verifyToken = (req, res, next) => {
    const token = req.headers.authorization;
    const decoded = jwt.verify(token, process.env.ACCESS_SECRET);
    req.user = decoded;
    next()
};
exports.authorize = (...roles) => {
    return (req, res, next) => {
        if(!roles.includes(req.user.role))
         return res.sendStatus(403);
        next()
    }
    
}