const postModel = require("../models/post.model")
const ImageKit = require("@imagekit/nodejs")
const {toFile} = require("@imagekit/nodejs")
const jwt = require('jsonwebtoken')

const imagekit = new ImageKit({
        privateKey: process.env.IMAGEKIT_PRIVATE_KEY
    }) 


async function createPostController(req,res){

    const decoded = req.user.id

    const file = await imagekit.files.upload({
        file: await toFile(Buffer.from(req.file.buffer),'file'),
        fileName: "test",
        folder: "/cohort-2-insta-posts/"
    })

    const post = await postModel.create({
        caption: req.body.caption,
        imgUrl: file.url,
        user: req.user.id
    })

    return res.status(201).json({
    message: "Post created successfully",
    post
});
    
}

async function getPostController(req,res){

    const userId = req.user.id

    const posts = await postModel.find({
        user: userId
    })

    return res.status(200).json({
        message: "Posts fetched successfully",
        posts
    })
}

async function getPostDetailsController(req,res){

  
    const userId = req.user.id
    const postId = req.params.postId

    const post = await postModel.findById(postId)

    if(!post){
       return res.status(404).json({
        message: "post not found"
       }) 
    }

    const isValidUser = post.user.toString() === userId

    if(!isValidUser){
        return res.status(403).json({
            message: "Forbidden Content"
        })
    }

    return res.status(200).json({
        message: "Post details fetched successfully",
        post
    })
}

async function getFeedController(req,res){

    const posts = await postModel.find().populate("user")

    res.status(200).json({
        message: "Feed fetched successfully",
        posts
    })
}


module.exports = {
    createPostController,
    getPostController,
    getPostDetailsController,
    getFeedController
}