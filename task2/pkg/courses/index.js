const mongoose = require("mongoose");


const courseSchema = mongoose.Schema({

    academy:{
        type:mongoose.SchemaTypes.ObjectId,
        ref:"academies"
    },
    title:String,
    duration:String,
    price:Number



});



const Course = mongoose.model("Course", courseSchema, "courses");



const create = async(data)=>{

    const course = new Course(data);

    return await course.save();

}



const getAll = async()=>{

    return await Course.find({}).populate("academy","name");

}



const getOne = async(id)=>{

    return await Course.findOne({_id:id}).populate("academy","name");

}



const update = async(id,data)=>{

    return await Course.updateOne({_id:id},data);

}



const remove = async(id)=>{

    return await Course.deleteOne({_id:id});

}



module.exports={

    create,
    getAll,
    getOne,
    update,
    remove

}