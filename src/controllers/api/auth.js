const router = require('express').Router()
const prisma = require('../../db/lib/prisma')
const service = require('../../services/auth');

router.post('/login', async (req, res) => {
  console.log(req.body)
  const data = await service.login(req.body);
  return res.json(data);
})

router.get('/users', async (req, res) => {
  const users = await prisma.user.findMany();
  return res.json(users);
})

module.exports = {
  prefix: '/auth',
  router
};