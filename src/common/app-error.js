class AppError extends Error{

  message
  stack
  code
  httpStatus

  constructor({
    message,
    stack,
    code,
    httpStatus
  }){
    super();
    this.message = message;
    this.stack = stack;
    this.code = code;
    this.httpStatus = httpStatus;
  }

}

module.exports = AppError;