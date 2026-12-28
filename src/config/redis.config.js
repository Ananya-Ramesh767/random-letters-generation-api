import dotenv from "dotenv"
dotenv.config()
export const redis_config = {
    REDIS_URL: process.env.REDIS_URL
}



