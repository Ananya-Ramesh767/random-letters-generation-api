import { STATUS_CODE } from "../constants/index.js";

export const health_controller = (req, res, next) => {
  try {
    res
      .status(STATUS_CODE.OK)
      .json({ status: 1, data: { message: "running" } });
  } catch (error) {
    console.error(error.message);
    res
      .status(STATUS_CODE.INTERNAL_SERVER_ERROR)
      .json({ status: 0, message: "Internal Server Error" });
  }
};

export const status_controller=(req,res,next)=>{
    try{
        res.status(STATUS_CODE.OK).json({status:1,data:{status:true}})

    }
    catch(error){
        console.error(error.message);
        res.status(STATUS_CODE.INTERNAL_SERVER_ERROR).json({status:0,message:"Inter Server Error"})
    }
}