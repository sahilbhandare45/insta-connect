const followModel = require('../models/follow.model')
const userModel = require('../models/user.models')

async function followUserController(req,res){
    try {
        const followerUser = req.user.username
    const followeeUser = req.params.username

    if(followeeUser === followerUser){
        return res.status(400).json({
            message: "You cannot follow yourself"
        })
    }

    const isFolloweeExist = await userModel.findOne({
        username: followeeUser
    })

    if(!isFolloweeExist){
        return res.status(404).json({
            message: "User you are trying to follow does not exist"
        })
    }

    const isAlreadyFollowing = await followModel.findOne({
        follower: followerUser,
        followee: followeeUser
    })

    if(isAlreadyFollowing){
      if(isAlreadyFollowing.status === "pending"){
        return res.status(200).json({
            message: `You have already sent a follow request to ${followeeUser}. Please wait for them to accept your request.`
        })
      }
      else if(isAlreadyFollowing.status === "accepted"){
        return res.status(200).json({
            message: `You are already following ${followeeUser}`
        })
      }
      else if(isAlreadyFollowing.status === "rejected"){
        const changeStatus = await followModel.findByIdAndUpdate(isAlreadyFollowing._id, {status: "pending"}, {returnDocument: 'after', runValidators: true})
        return res.status(200).json({
            message: `Your follow request to ${followeeUser} has been rejected earlier. We have sent a new follow request to ${followeeUser}. Please wait for them to accept your request.`,
            follow: changeStatus
        })
      }
    }

    const followRecord = await followModel.create({
        follower: followerUser,
        followee: followeeUser
    })

    res.status(201).json({
        message: `You have sent a follow request to ${followeeUser}`,
        follow: followRecord
    })

    } catch (error){
        return res.status(500).json({
            message: "Internal server error",
            error: error.message
        })
    }
}

async function unfollowUserController(req,res){
    try{
        const followerUser = req.user.username
    const followeeUser = req.params.username

    const isUserFollowing = await followModel.findOne({
        follower: followerUser,
        followee: followeeUser
    })

    if(!isUserFollowing){
        return res.status(200).json({
            message: `You are not following ${followeeUser}`
        })
    }

    await followModel.findByIdAndDelete(isUserFollowing._id)

    res.status(201).json({
        message: `You have unfollowed ${followeeUser}`
    })
    } catch (error){
        return res.status(500).json({
            message: "Internal server error",
            error: error.message
        })
    }
}

async function acceptFollowRequestController(req,res){
    try{
         const followerUser = req.params.username
    const followeeUser = req.user.username

    const isFollowRequestExist = await followModel.findOne({
        follower: followerUser,
        followee: followeeUser,
        status: 'pending'
    })

    if(isFollowRequestExist){
        let confirmation = await followModel.findByIdAndUpdate(isFollowRequestExist._id,{status: "accepted"},{returnDocument: 'after', runValidators: true})
        return res.status(200).json({
            message: `You have accepted the follow request from ${followerUser}`,
            follow: confirmation
        })
    } else {
        return res.status(404).json({
            message: `No pending follow request from ${followerUser} found`
        })
    }
    } catch (error){
        return res.status(500).json({
            message: "Internal server error",
            error: error.message
        })
    }
}

async function rejectFollowRequestController(req,res){
    try{
        const followerUser = req.params.username
    const followeeUser = req.user.username

    const isFollowRequestExist = await followModel.findOne({
        follower: followerUser,
        followee: followeeUser,
        status: 'pending'
    })

    if(isFollowRequestExist){
        let confirmation = await followModel.findByIdAndUpdate(isFollowRequestExist._id,{status: "rejected"}, {returnDocument: 'after', runValidators: true})
        return res.status(200).json({
            message: `You have rejected the follow request from ${followerUser}`,
            follow: confirmation
        })
    } else {
        return res.status(404).json({
            message: `No pending follow request from ${followerUser} found`
        })
    }
    } catch (error){
        return res.status(500).json({
            message: "Internal server error",
            error: error.message
        })
    }
}

module.exports = {
    followUserController,
    unfollowUserController,
    acceptFollowRequestController,
    rejectFollowRequestController
}