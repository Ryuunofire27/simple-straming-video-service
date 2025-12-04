const router = require('express').Router();
const authorization = require('../../../middlewares/authorization');
const multer  = require('multer')
const { v7: uuid } = require('uuid');
const { join } = require('path');
const { createVideo } = require('../../../services/video');

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, join(__dirname, '..', '..', 'uploads'))
  },
  filename: function (req, file, cb) {
    const splitted = file.originalname.split('.');
    const sufix = splitted[splitted.length - 1].toLowerCase();
    cb(null, uuid() + '.' + sufix);
  }
})

const upload = multer({ storage: storage })

router.use(authorization)

router.get('/:id', (req, res) => {
  
})

router.post('/', async (req, res) => {
  const video = await createVideo({
    ...req.body,
    created_by: req.user.id
  })
  return res.json(video)
})

router.post('/upload', upload.single('video'), (req, res) => {
  return res.json({
    filename: req.file.filename,
    success: true
  })
})

module.exports = {
  prefix: '/videos',
  router
}