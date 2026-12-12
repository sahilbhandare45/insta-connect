const jwt = require('jsonwebtoken')

async function identifyUser(req,res,next){
   const token = req.cookies.token
    let decoded;

    try{
        decoded = jwt.verify(token, process.env.JWT_SECRET)
    } catch(err){
        return res.status(401).json({
            message: "Token Not Provided, Unauthorized Access"
        })
    }

    req.user = decoded
    next()

}

module.exports = identifyUser