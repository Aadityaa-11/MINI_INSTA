const express = require("express")
const Authz = require("../Middleware/Authz")
const { UnFollowUser , FollowUser, GetProfile } = require("../Controller/User")

const router = express.Router()

router.post("/follow/id" , Authz , FollowUser)
router.post("/unfollow/:id" , Authz , UnFollowUser)
router.get("/:id" , Authz , GetProfile)
module.exports = router 