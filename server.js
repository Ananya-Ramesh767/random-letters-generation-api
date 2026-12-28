import express from "express"

import dotenv from"dotenv"
dotenv.config()

import { redis_client } from "./src/client/index.js"
import { config } from "./src/config/index.js"
import health_router from "./src/routes/health.route.js"
import root_router from "./src/routes/root.route.js"

const app=express()
app.use(express.json())

console.log(config)

const PORT=config.app.PORT

// HEALTH ROUTE

app.use("/",health_router)

// UTIL ROOT ROUTE

app.use("/api/v1",root_router)


app.listen(PORT ,()=>{
    console.log("Server running on ",PORT)
})