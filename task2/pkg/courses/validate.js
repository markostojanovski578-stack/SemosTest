const {Validator}=require("node-input-validator");


const CoursePOST={
    title:"required|string",
    duration:"required|string",
     price:"required|integer",
    academy:"required|string"

}



const CoursePUT={

    title:"string",
    duration:"string",
    price:"integer"



}



const validate = async (data, schema) => {
  let v = new Validator(data, schema);
  let e = v.check();
  if (!e) {

    throw {
      code: 400,
      error: v.errors,
    };

  }

};



module.exports={

    CoursePOST,
    CoursePUT,
    validate

}