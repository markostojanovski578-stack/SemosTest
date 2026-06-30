const {Validator} = require("node-input-validator");


const Register = {
    email:"required|email",
    password:"required|string",
    fullname:"required|string"

};


const Login = {
    email:"required|email",
     password:"required|string"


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

    Register,
    Login,
    validate

}