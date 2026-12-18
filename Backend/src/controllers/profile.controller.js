const userModel = require("../models/user.model")
const postModel = require("../models/post.model")
const followModel = require("../models/follow.model")

async function getProfileController(req,res){

   try {
    
     const username = req.params.username

    const user = await userModel.findOne({username})

    if(!user){
        return res.status(404).json({
            message: "User not found"
        })
    }

    const postsCount = await postModel.countDocuments({user: user._id})
    const followersCount = await followModel.countDocuments({followee: username, status: "accepted"})
    const followingCount = await followModel.countDocuments({follower: username, status: "accepted"})

    const isOwnProfile = req.user.username === username

    const outgoingFollowRequest = await followModel.findOne({follower: req.user.username, followee: username})
    const incomingFollowRequest = await followModel.findOne({follower: username, followee: req.user.username})

    let followStatus = null;
    if(isOwnProfile){
        followStatus = "self"
    } else if(incomingFollowRequest && incomingFollowRequest.status === "pending"){
        followStatus = "pending_received"
    } else if(outgoingFollowRequest && outgoingFollowRequest.status === "accepted"){
        followStatus = "accepted"
    } else if(outgoingFollowRequest && outgoingFollowRequest.status === "pending"){
        followStatus = "pending_sent"
    } else {
        followStatus = "none"
    }

    res.status(200).json({
        message: "Profile fetched successfully",
        profile: {
           _id:user._id,
            username: user.username,
            bio: user.bio,
            profileImage: user.profileImage,
            postsCount,
            followersCount,
            followingCount,
            followStatus,
            isOwnProfile
        }
    })

   } catch (error) {
     console.error("Error fetching profile:", error);
    return res.status(500).json({
        message: "Internal server error",
    })
   }
}

async function getProfilePostsController(req,res){

    try {
        
        const username = req.params.username
    const {page,limit} = req.query
    
    const currentPage = Number(page || 1)
    const pageLimit = Number(limit || 12)

    if(
        !Number.isInteger(currentPage) ||
        !Number.isInteger(pageLimit) ||
        currentPage <= 0 ||
        pageLimit <= 0
    ) {
        return res.status(400).json({
            message: "Invalid page or limit parameters"
        })
    }

    const user = await userModel.findOne({username})

    if(!user){
        return res.status(404).json({
            message: "User not found"
        })
    }

    const skip = (currentPage - 1) * pageLimit

    const posts = await postModel.find({
        user: user._id
    })
    .skip(skip)
    .limit(pageLimit)
    .populate("user", "username profileImage")

    const totalPosts = await postModel.countDocuments({user: user._id})
    const totalPages = Math.ceil(totalPosts / pageLimit)

    return res.status(200).json({
        message: "Profile posts fetched successfully",
        posts,
        currentPage,
        totalPages,
        totalPosts
    })

    } catch (error) {
    console.error("Error fetching profile posts:", error);

    return res.status(500).json({
        message: "Internal server error"
    });
}
}


async function getProfileFollowersController(req, res) {
    try {
        const username = req.params.username

        const followRecords = await followModel.find({
            followee: username,
            status: "accepted"
        })

        const usernames = followRecords.map(record => record.follower)

        const followers = await userModel.find({
            username: { $in: usernames }
        }).select("_id username profileImage")

        return res.status(200).json({
            message: "Followers fetched successfully",
            followers
        })

    } catch (error) {
        console.error(error)
        return res.status(500).json({ message: "Internal server error" })
    }
}


async function getProfileFollowingController(req, res) {
    try {
        const username = req.params.username

        const followRecords = await followModel.find({
            follower: username,
            status: "accepted"
        })

        const usernames = followRecords.map(record => record.followee)

        const following = await userModel.find({
            username: { $in: usernames }
        }).select("_id username profileImage")

        return res.status(200).json({
            message: "Following fetched successfully",
            following
        })

    } catch (error) {
        console.error(error)
        return res.status(500).json({ message: "Internal server error" })
    }
}



module.exports = {
    getProfileController,
    getProfilePostsController,
    getProfileFollowersController,
    getProfileFollowingController
}