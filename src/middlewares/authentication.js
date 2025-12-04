const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
  const authorization = req.headers.Authorization || req.headers.authorization;
  if(authorization){
    const token = authorization.split("Bearer ")[1];
    try {
      const { data: user } = jwt.verify(token, process.env.JWT_SECRET);
      req.isAuthenticated = true;
      req.user = user;
    } catch (error) {
      return next(new AppError({
        message: 'Unauthenticated',
        httpStatus: 401
      }))
    }
  }
  next();
}