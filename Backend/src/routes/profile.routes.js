const express = require("express")
const profileRouter = express.Router()
const profileController = require("../controllers/profile.controller")
const identifyUser = require('../middlewares/auth.middleware')
/**
 * Get the profile of a user
 * @route GET /api/profile/:username
 */
profileRouter.get("/:username",identifyUser,profileController.getProfileController)

/**
 * Get the profile user posts
 * @route GET /api/profile/:username/posts
 */
profileRouter.get("/:username/posts",identifyUser,profileController.getProfilePostsController)

/**
 * Show Followers of a user
 * @route GET /api/profile/:username/followers
 */
profileRouter.get("/:username/followers",identifyUser,profileController.getProfileFollowersController)

/**
 * Show Following of a user
 * @route GET /api/profile/:username/following
 */
profileRouter.get("/:username/following",identifyUser,profileController.getProfileFollowingController)


module.exports = profileRouter