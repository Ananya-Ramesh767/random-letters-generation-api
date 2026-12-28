import { createClient } from "redis";
import { config } from "../config/index.js";


export const redis_client = createClient({
    url: config.client.REDIS_URL
})

redis_client.on("Error",(error)=>{
    console.log("Redis client error:",error)
})

try {
    await redis_client.connect()
    console.log("Redis Connected")
}
catch (error) {
    console.log("Redis Connection Failed:", error)
}