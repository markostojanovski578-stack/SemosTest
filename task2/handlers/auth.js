const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const accounts = require("../pkg/accounts");
const { Register, Login, validate } = require("../pkg/accounts/validate");
const config = require("../pkg/config");

const register = async(req,res)=>{

    try{
        await validate(req.body, Register);
        const exists = await accounts.getByEmail(req.body.email);

        if(exists){
            return res.status(400).send("Account already exists!");



        }


        req.body.password = bcrypt.hashSync(req.body.password)

        const account = await accounts.create(req.body)
        return res.status(201).send(account);
    }catch(err){

        console.log(err);
        return res.status(err.code || 500).send(err.error || "Server error");

    }

}



const login = async(req,res)=>{
    try{

        await validate(req.body, Login);
        const {email,password} = req.body;
        const account = await accounts.getByEmail(email);


        if(!account){
            return res.status(400).send("Account not found!");
        }



        if(!bcrypt.compareSync(password,account.password)){
            return res.status(400).send("Incorrect password!");

        }



        const payload = {
            id:account._id,
            email:account.email,
            fullname:account.fullname
        }



        const token = jwt.sign(
            payload,
            config.getSection("security").jwt_secret

        )
        return res.status(200).send(token);


    }catch(err){

        console.log(err);
        return res.status(500).send("Server error");

    }

}



module.exports={
    register,
    login

    
}