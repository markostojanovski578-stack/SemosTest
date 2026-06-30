const { Validator } = require("node-input-validator");

const FacultyPOST = {
  name: "required|string",
  dean: "required|string",
  students: "required|integer",
  university: "required|string",
  
};

const FacultyPUT = {
  name: "string",
  dean: "string",
  students: "integer",

  university: "string",


};

const validate = async (data, schema) => {
  let v = new Validator(data, schema);

  let e = await v.check();

  if (!e) {
    throw v.errors;
  }
};

module.exports = {
  FacultyPOST,
  FacultyPUT,
  validate,
};