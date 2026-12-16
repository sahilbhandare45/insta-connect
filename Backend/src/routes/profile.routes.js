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

module.exports = profileRouter