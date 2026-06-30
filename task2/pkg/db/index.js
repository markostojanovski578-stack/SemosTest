const mongoose = require("mongoose");
const dns = require("node:dns/promises");

dns.setServers(["1.1.1.1"]);

const { getSection } = require("../config");

const init = () => {

    const username = getSection("db").username;
    const password = getSection("db").password;
    const dbname = getSection("db").dbname;

    const dsn =
`mongodb+srv://${username}:${password}@cluster0.3bszln3.mongodb.net/${dbname}?retryWrites=true&w=majority&appName=Cluster0`;

    mongoose.connect(dsn);

    console.log("MongoDB Connected");

}

module.exports = {

    init

}