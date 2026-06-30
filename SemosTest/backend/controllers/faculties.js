const faculties = require("../pkg/faculties");
const universities = require("../pkg/universities");

const page = async(req,res)=>{
    try{
        const data = await faculties.getAll();
        const uni = await universities.getAll();



        return res.render("faculties",{
            faculties:data,
            universities:uni


        })

         }catch(err){

        console.log(err)

        return res.status(500).send("Internal server error")

    }

}





const create = async(req,res)=>{
    try{

console.log(req.body);
        await faculties.create(req.body);
        return res.redirect("/faculties");

       }catch(err){

        console.log(err);

        return res.status(500).send("Internal server error")

    }
};





const remove = async(req,res)=>{
    try{
        await faculties.remove(req.params.id);
        return res.redirect("/faculties");



      }catch(err){

     console.log(err);

        return res.status(500).send("Internal server error")

    }

};





const update = async(req,res)=>{

    try{
        await faculties.update(
            req.params.id,
            req.body



        );



        return res.redirect("/faculties")



    }catch(err){
        console.log(err);
        return res.status(500).send("Internal server error");

    }

}





module.exports={

    page,
    create,
    remove,
    update

}