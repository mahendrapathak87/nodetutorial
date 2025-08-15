const cookieParser = require('cookie-parser');
var jwt = require('jsonwebtoken');
const User = require('../model/user');


const authentication = async(req, res, next) => {
    try {
        let privateKey = "MyKey";
        let authToken = req.cookies.authToken;
        console.log("authtoken  "+authToken);
        if(!authToken) {
            throw new Error("Token is Invalid !!!");
        }

        
        let verifiedToken = jwt.verify(req.cookies.authToken,privateKey)
         console.log("userid  "+verifiedToken.userid);
        const user = await User.findOne({ '_id': verifiedToken.userid });
        console.log(user);
        if(!user){
            throw new Error("Not valid user");
        }
        req.user = user;
        next();
    } catch(err) {
        res.send("Error "+err.message);
    }
}

module.exports = authentication;