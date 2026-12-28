import { redis_client } from "../client/index.js";
export const random_id = (params) => {
  try {
    const { number } = params;
    const letters = "abcdefghigklmnopqrstuvwxyz";
    let str = "";
    for (let i = 1; i <= number; i++) {
      const rand_ind = Math.floor(Math.random() * letters.length);
      str += letters[rand_ind];
    }
    return { status: 1, data: { random_letters: str } };
  } catch (error) {
    console.error(error.message);
    return { status: 0, message: "Bad request" };
  }
};

export const set_Data = async (key, value) => {
  return await redis_client.set(key, value);
};
export const get_Data = async (key, value) => {
  return await redis_client.get(key);
};
