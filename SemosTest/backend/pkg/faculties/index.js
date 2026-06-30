const mongoose = require("mongoose");

const facultySchema = mongoose.Schema({
  name: String,
  dean: String,
  students: Number,

  university: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "universities",
  },
});

const Faculty = mongoose.model(
  "faculties",
  facultySchema
);

const create = async (data) => {
  const faculty = new Faculty(data);

  return await faculty.save();
};

const getAll = async () => {
  return await Faculty.find({})
    .populate("university", "name");
};

const getOne = async (id) => {
  return await Faculty.findOne({
    _id: id,
  }).populate("university", "name");
};

const update = async (id, data) => {
  return await Faculty.updateOne(
    { _id: id },
    data
  );
};

const remove = async (id) => {
  return await Faculty.deleteOne({
    _id: id,
  });
};

module.exports = {
  create,
  getAll,
  getOne,
  update,
  remove,
};