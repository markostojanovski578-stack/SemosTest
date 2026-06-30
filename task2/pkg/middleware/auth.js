const { expressjwt: jwt } = require("express-jwt");
const config = require("../config");

const auth = jwt({
    secret: config.getSection("security").jwt_secret,
    algorithms:["HS256"]

});


module.exports = auth;