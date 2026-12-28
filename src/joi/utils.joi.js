import Joi from "joi";


export const check = Joi.object({
    number: Joi.number().strict().integer().min(1).max(100).required(),
});