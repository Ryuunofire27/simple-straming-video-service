const express = require('express')
const app = express();
const path = require('path')
const bodyparser = require('body-parser');

const { loadControllers } = require('./common/utils')
const { errorHandler } = require('./common/errorhandler')

const PORT = process.env.PORT || 8080;



module.exports = {
  runServer: () => {
    app.use(bodyparser.urlencoded())
    app.use(bodyparser.json())
    app.use(express.json())

    app.use(require('./middlewares/authentication'))

    app.get('/videoplayer', (req, res) => {
      res.sendFile(path.join(__dirname, './index.html'))
    })

    loadControllers(app, path.join(__dirname,'./controllers'), '')
    
    app.use(errorHandler)
    
    app.listen(PORT, () => {
      console.log("Server listening in http://localhost:" + PORT);
    })
  }
}

