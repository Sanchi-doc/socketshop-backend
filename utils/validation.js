const validation = (schema) => {
    return (req, _, next) => {
        const {body} = req
        const { error, value } = schema.validate(body, {
            abortEarly: false,
            stripUnknown: true
        })
        if(error){
            error.status = 400
            error.massage = error.detail.map((d) => d.message).join('; ')
            return next(error)
        }
       req.body = value
        next()
    }
}
module.exports = validation