import { STATUS_CODE } from "../constants/index.js";
import { random_id, sum_of_squares_of_numbers } from "../services/index.js";
// import { set_Data, get_Data } from "../services/index.js";

export const util_controller = (req, res, next) => {
  try {
    const { number } = req.body;
    const response = random_id({ number });
    if (response.status == 0) {
      return res
        .status(STATUS_CODE.BAD_REQUEST)
        .json({ status: 0, message: "Bad Request" });
    }
    res.status(STATUS_CODE.OK).json({ status: 1, data: response.data });
  } catch (error) {
    console.error(error.message);
    res
      .status(STATUS_CODE.INTERNAL_SERVER_ERROR)
      .json({ status: 0, message: "Internal Server Error" });
  }
};

// export const set_Data_controller = async (req, res, next) => {
//     try {
//         const { key, value } = req.body;

//         const response = await set_Data(key, value);

//         if (response.status == 0) {
//             return res.status(STATUS_CODE.BAD_REQUEST).json({
//                 status: 0,
//                 message: "Bad request"
//             });
//         }

//         res.status(STATUS_CODE.OK).json({
//             status: 1,
//             message: "Data stored successfully"
//         });
//     }
//     catch (error) {
//         console.error(error.message);

//         res.status(STATUS_CODE.INTERNAL_SERVER_ERROR).json({
//             status: 0,
//             message: "Internal Server Error"
//         });
//     }
// }

// export const Get_Data_controller=async(req,res,next)=>{
//   try{
//     const{key}=req.params;
//     const response=await get_Data(key);
//      if (response.status == 0) {
//             return res.status(STATUS_CODE.BAD_REQUEST).json({
//                 status: 0,
//                 message: "Bad request"
//             });
//         }

//         res.status(STATUS_CODE.OK).json({
//             status: 1,
//             data: response.data
//         });
//     }
//   catch (error) {
//       console.error(error.message);

//       res.status(STATUS_CODE.INTERNAL_SERVER_ERROR).json({
//           status: 0,
//           message: "Internal Server Error"
//       });
//   }
// }

export const sum_of_squares_of_numbers_controller = async (req, res, next) => {
  try {
    const { key } = req.params;
    const response = await sum_of_squares_of_numbers({key});
    if (response.status == 0) {
      return res.status(STATUS_CODE.BAD_REQUEST).json({
        status: 0,
        message: response,
      });
    }
    res.status(STATUS_CODE.OK).json({
      status: 1,
      data: response.data,
    });
  } catch (error) {
    console.error(error.message);

    res.status(STATUS_CODE.INTERNAL_SERVER_ERROR).json({
      status: 0,
      message: "Internal Server Error",
    });
  }
};
