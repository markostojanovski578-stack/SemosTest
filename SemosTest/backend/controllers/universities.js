const universities = require("../pkg/universities");


const page = async(req,res)=>{

    try{
        const data = await universities.getAll();
        return res.render("universities",{
            universities:data

        });


    }catch(err){
        console.log(err);
        return res.status(500).send("Internal server error");

    }

}



const create = async(req,res)=>{

    try{
        await universities.create(req.body);
        return res.redirect("/universities");


    }catch(err){

        console.log(err);
        return res.status(500).send("Internal server error");

    }

}



const remove = async(req,res)=>{
    try{
        await universities.remove(req.params.id);
        return res.redirect("/universities");


    }catch(err){
        console.log(err);
        return res.status(500).send("Internal server error");

    }

}



const update = async(req,res)=>{
    try{
        await universities.update(
            req.params.id,
            req.body

        );


        return res.redirect("/universities");





      }catch(err){

        console.log(err);

    return res.status(500).send("Internal server error")

    }

}



module.exports={

    page,
    create,
    remove,
    update

}