import express from "express"
import util_router from "./util.route.js"

const root_router=express.Router()

// UTIL ROUTES

root_router.use("/utils",util_router)

export default root_router




