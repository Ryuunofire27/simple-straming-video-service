const errorHandler = async (error, req, res, next) => {
  if(error instanceof AppError) {
    return res.status(error.httpStatus || 400).json({
      error: error.message,
      status: error.httpStatus || 400
    });
  }
  console.log(error)
  return res.status(500).json({
    error: 'Internal Server Error',
    status: 500
  })
}

module.exports = {
  errorHandler
}