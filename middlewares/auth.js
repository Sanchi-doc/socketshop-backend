const { User } = require('../models/user')
const customError = require('../utils/customError')
const jwt = require('jsonwebtoken')

const auth = async (req, _, next) => {
  const { authorization = '' } = req.headers
  const [bearer, token] = authorization.split(' ')

  if (bearer !== 'Bearer' || !token) {
    return next(customError('Unauthorized', 401))
  }

  try {
    const { id } = jwt.verify(token, process.env.SECRET_KEY)
    const user = await User.findById(id)

    if (!user || !user.token || token !== user.token) {
      return next(customError('Unauthorized', 401))
    }

    req.user = user
    next()
  } catch (error) {
    if (error.name === 'JsonWebTokenError' || error.name === 'TokenExpiredError') {
      return next(customError('Unauthorized', 401))
    }
    next(error)
  }
}

module.exports = auth