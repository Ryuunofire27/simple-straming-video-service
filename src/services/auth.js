const prisma = require('../db/lib/prisma')
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const login = async ({ email, password }) => {
  const user = await prisma.user.findFirst({
    where: {
      email
    }
  })
  if(!user) throw new AppError({
    message: 'User or password incorrect'
  })
  const isValid = await bcrypt.compare(password, user.password);

  if(!isValid) throw {
    message: 'User or password incorrect'
  }

  const token = jwt.sign({
    data: user
  }, process.env.JWT_SECRET, { expiresIn: '1h' });

  return {
    token,
    user
  }

}

module.exports = {
  login
}