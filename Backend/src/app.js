const express = require("express")
const cookieParser = require('cookie-parser')
const cors = require("cors")

const app = express();

app.use(express.json());
app.use(cookieParser())
app.use(cors({
    credentials: true,
    origin: "http://localhost:5173"
}))

// Routes
const authRouter = require('./routes/auth.routes')
const postRouter = require("./routes/post.routes")
const userRouter = require("./routes/user.routes")
const profileRouter = require("./routes/profile.routes")

// Mount the routers
app.use("/api/auth", authRouter)
app.use("/api/posts",postRouter)
app.use("/api/users",userRouter) 
app.use("/api/profile",profileRouter)   

module.exports = app