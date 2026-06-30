const courses = require("../pkg/courses");

const {
    CoursePOST,
    CoursePUT,
    validate
} = require("../pkg/courses/validate");



const getAll = async(req,res)=>{
    try{

        const data = await courses.getAll()

        return res.status(200).send(data)





    }catch(err){

        console.log(err);
        return res.status(500).send("Server error");

    }

}




const getOne = async(req,res)=>{

    try{

        const data = await courses.getOne(req.params.id);

        return res.status(200).send(data);




    }catch(err){

        console.log(err)
        return res.status(500).send("Server error")

    }

};




const create = async(req,res)=>{

    try{


        await validate(req.body,CoursePOST);
        const data = await courses.create(req.body);
        return res.status(201).send(data);



    }catch(err){
        console.log(err);
        return res.status(err.code || 500).send(err.error);

    }

}





const update = async(req,res)=>{
    try{

        await validate(req.body,CoursePUT)
        const data = await courses.update(


        
            req.params.id,
            req.body
        );


        return res.status(200).send(data);



      }catch(err){

        console.log(err);

        return res.status(500).send("Server error");

    }

};





const remove = async(req,res)=>{

    try{

        await courses.remove(req.params.id);
        return res.status(200).send("course deleted!");



    }catch(err){

        console.log(err);
        return res.status(500).send("Server error");

        
    }

}





module.exports={

    getAll,
    getOne,
    create,
    update,
    remove

}