const express = require('express');
const userRouter = express.Router();
const userController = require('../controllers/user.controller');
const identifyUser = require('../middlewares/auth.middleware');

/**
 * @route POST /api/users/follow/username
 * @access Private
 * @description Follow a user
 */
userRouter.post("/follow/:username",identifyUser,userController.followUserController)

/**
 * @route POST /api/users/unfollow/username
 * @description Unfollow a user 
 */
userRouter.post("/unfollow/:username", identifyUser, userController.unfollowUserController)

module.exports = userRouter

/**
 * @route POST /api/users/accept-follow-request/username
 * @access Private
 * @description Accept a follow request from a user
 */
userRouter.post("/accept-follow-request/:username", identifyUser, userController.acceptFollowRequestController)

/**
 * @route POST /api/users/reject-follow-request/username
 * @access Private
 * @description Reject a follow request from a user
 */
userRouter.post("/reject-follow-request/:username", identifyUser, userController.rejectFollowRequestController)

module.exports = userRouter