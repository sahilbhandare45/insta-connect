const express = require("express")
const postRouter = express.Router()
const postController = require("../controllers/post.controller")
const multer = require("multer")
const upload = multer({storage: multer.memoryStorage()})
const identifyUser = require('../middlewares/auth.middleware')

/**
 * POST /api/posts [protected]
 * - req.body: {caption, image}
 */
postRouter.post("/",upload.single("image"), identifyUser ,postController.createPostController)

/**
 * GET /api/posts [protected]
 */
postRouter.get('/', identifyUser, postController.getPostController)

/**
 * GET /api/details/:postId [protected]
 */
postRouter.get('/details/:postId', identifyUser, postController.getPostDetailsController)

/**
 * @route POST /api/posts/like/:postid
 * @description like a post with the id provided in the request params
 */
postRouter.post("/like/:postId", identifyUser, postController.likePostController)
postRouter.post("/unlike/:postId",identifyUser,postController.unlikePostController)

/**
 * @description Get the feed of posts for the authenticated user
 * @access Protected
 * @route GET /api/posts/feed
 */
postRouter.get('/feed', identifyUser, postController.getFeedController)



module.exports = postRouter