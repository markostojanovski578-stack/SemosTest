const { Validator } = require("node-input-validator");

const UniversityPOST = {
  name: "required|string",
  city: "required|string",
};

const UniversityPUT = {
  name: "string",
  city: "string",
};

const validate = async (data, schema) => {
  let v = new Validator(data, schema);

  let e = await v.check();

  if (!e) {
    throw v.errors;
  }
};

module.exports = {
  UniversityPOST,
  UniversityPUT,
  validate,
};