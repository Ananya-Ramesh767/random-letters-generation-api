import { STATUS_CODE } from "../constants/index.js";
export const input_validation = (schema, source = "body") => {
  return (req, res, next) => {
    const { error, value } = schema.validate(req[source]);
    if (error) {
      return res
        .status(STATUS_CODE.BAD_REQUEST)
        .json({ status: 0, message: "Enter a vaid number between 1 and 1000" });
    }
    req[source] = value;
    next();
  };
};
