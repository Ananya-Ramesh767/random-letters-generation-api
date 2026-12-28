import { STATUS_CODE } from "../constants/index.js";
import { random_id } from "../services/index.js";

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
