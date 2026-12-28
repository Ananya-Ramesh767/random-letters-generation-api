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

// export const set_Data = async (key, value) => {
//   return await redis_client.set(key, value);
// };
// export const get_Data = async (key, value) => {
//   return await redis_client.get(key);
// };


export const sum_of_squares_of_numbers=async(params)=>{
  try{

    const key= `Number:${params.key}`;

    const existing_data= await redis_client.get(key);
    if(existing_data!=null){
      console.log("catch hit")
      return {status:1,data:Number(existing_data)}
    }
    let sum=0;
    for(let i=1;i<params.key;i++){
      sum+=i*i;
    }

    console.log(sum)
    await redis_client.set(key,sum.toString())
    return {status:1,data:sum}
  }
  catch(error){
    console.log(error)
    return {status:0,message:"Bad request"}
  }

}