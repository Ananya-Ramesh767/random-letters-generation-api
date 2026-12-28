import dotenv from "dotenv"
dotenv.config()

export const server_config={
    PORT:process.env.PORT,
    NODE_ENV:process.env.NODE_ENV
};

