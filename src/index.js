require('dotenv/config')

global.AppError = require('./common/app-error')

require('./server').runServer()