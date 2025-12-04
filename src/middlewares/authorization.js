module.exports = (req, res, next) => {
  if(!req.isAuthenticated){
    return next(new AppError({
      message: 'Not authorized',
      httpStatus: 403
    }))
  }
  next();
}