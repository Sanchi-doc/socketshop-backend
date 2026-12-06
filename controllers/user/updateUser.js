const { User } = require('../../models/user')
// const cloudinaryImgUpload = require('../../utils/cloudinaryImgUpload')
const customError = require('../../utils/customError')

const ALLOWED_FIELDS = ['name', 'email']

const updateUser = async (req, res) => {
  const { body, file, user } = req

  if (Object.keys(body).length === 0 && !file) {
    throw customError('no data to update', 400)
  }

  const update = {}
  for (const key of ALLOWED_FIELDS) {
    if (body[key] !== undefined) update[key] = body[key]
  }

  if (file) {
    const { avatarURL } = await cloudinaryImgUpload(req)
    update.avatarURL = avatarURL
  }

  const updatedUser = await User.findByIdAndUpdate(user._id, { $set: update }, {
    new: true,
    runValidators: true,
  })

  if (!updatedUser) throw customError('User not found', 404)

  res.status(200).json({
    status: 'success',
    code: 200,
    data: {
      name: updatedUser.name,
      email: updatedUser.email,
      avatarURL: updatedUser.avatarURL,
    },
  })
}

module.exports = updateUser