const academies = require("../pkg/academies");
const {
    AcademyPOST,
    AcademyPUT,
    validate
} = require("../pkg/academies/validate");

const getAll = async(req,res)=>{
    try{
        const data = await academies.getAll()
        return res.status(200).send(data)

    }catch(err){
        console.log(err);
        return res.status(500).send("Server error");



    }
};;



const getOne = async(req,res)=>{
    try{

        const data = await academies.getOne(req.params.id);
        return res.status(200).send(data)


      }catch(err){
        console.log(err);
        return res.status(500).send("Server error");

    }

}



const create = async(req,res)=>{
    try{


        await validate(req.body,AcademyPOST);
        const data = await academies.create(req.body);

        return res.status(201).send(data);



    }catch(err){

        console.log(err);
        return res.status(err.code || 500).send(err.error);

    }

}



const update = async(req,res)=>{

    try{
        await validate(req.body,AcademyPUT)
        const data = await academies.update(

            req.params.id,

            req.body

        );


        return res.status(200).send(data);



    }catch(err){
        console.log(err);
        return res.status(500).send("Server error");

    }

}



const remove = async(req,res)=>{

    try{


        await academies.remove(req.params.id);
        return res.status(200).send("Academy deleted!");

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