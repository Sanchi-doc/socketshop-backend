const {Category} = require('../../models/category')
const categories = async( _, res) => {
    const data =  await Category.find({}).select('-__v')
    res.status(200).json({
        status: 'success', 
        code: 200, 
        data
    })
}
module.exports = categories