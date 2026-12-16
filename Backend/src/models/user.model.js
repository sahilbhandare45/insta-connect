const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        unique: [true, "Username Already Exist"],
        required: [true, "Username Is Required"]
    },
    email: {
        type: String,
        unique: [true, "Email Already Exist"],
        required: [true, "Email Is Required"]
    },
    password: {
        type: String,
        required: [true, "Password Is Required"],
        select: false
    },
     bio: String,
     profileImage: {
        type: String,
        default: "https://ik.imagekit.io/coderguy/insta-profile"    
     }
})

const userModel = mongoose.model("users",userSchema)

module.exports = userModel