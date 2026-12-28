import {  redis_config } from "./redis.config.js"
import {server_config} from "./server.config.js"

export const config ={
    "app": server_config,
    "client":redis_config
}
