const jwt = require('jsonwebtoken')
require('dotenv').config()
const { SECRET_KEY, ACCESS_EXPIRES, RESFRESH_EXPIRES } = process.env

const createToken = (payload) => {
    const token = jwt.sign(payload, SECRET_KEY, { expiresIn: ACCESS_EXPIRES })
    return token
}

const createRefreshToken = (payload) => 
    jwt.sign(payload, SECRET_KEY, { expiresIn: RESFRESH_EXPIRES})

module.exports = { createToken, createRefreshToken }