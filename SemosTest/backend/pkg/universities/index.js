const mongoose = require("mongoose");


const universitySchema = mongoose.Schema({
    name:String,
    city:String

});


const University =
mongoose.model(
    "universities",
    universitySchema
);



const create = async(data)=>{

    const university = new University(data);

    return await university.save();

};



const getAll = async()=>{

    return await University.find({});

};



const getOne = async(id)=>{

    return await University.findOne({
        _id:id
    });

};



const update = async(id,data)=>{

    return await University.updateOne(
        {_id:id},
        data
    );

};



const remove = async(id)=>{

    return await University.deleteOne({
        _id:id
    });

};



module.exports = {

create,
getAll,
getOne,
update,
remove

};