const {Validator}=require("node-input-validator");


const AcademyPOST={
    name:"required|string",
    city:"required|string"

};


const AcademyPUT={
    name:"string",
    city:"string"

};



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
    AcademyPOST,
    AcademyPUT,
    validate

}