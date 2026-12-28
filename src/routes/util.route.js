import express from "express"

import { input_validation} from "../middleware/index.js";
import {  Get_Data_controller, set_Data_controller, util_controller } from "../controller/index.js";
import { check } from "../joi/utils.joi.js";

const util_router=express.Router()

util_router.get("/random-id",input_validation(check,"body"),util_controller)
util_router.post("/set",set_Data_controller);
util_router.get("/get/:key",Get_Data_controller)
export default util_router

