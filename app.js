const express = require('express');
const bcrypt = require('bcrypt');
const cors = require('cors');
const cookieParser = require('cookie-parser');
var jwt = require('jsonwebtoken');
const connectDb = require('./config/database');
const User = require('./model/user');
const req = require('express/lib/request');

const authentication = require('./util/auth');

const app = express();

app.use(cors());
app.use(express.json());
app.use(cookieParser())

app.get('/', (req, res) => {
  res.send('Home Page');
});


app.get('/user/:email', async(req,res)=> {
    console.log(req.params.email);
    if(req.params.email) {
        const fetchedUser = await User.findOne({ 'email': req.params.email });
        fetchedUser ? res.send(fetchedUser) : res.send("User not found");
    } else {
        res.send("Email is not found");
    }
});

app.delete('/user', async(req,res) => {
    console.log(req.body.email);
    try {
        await User.deleteOne({ 'email': req.body.email });
        res.send("User deleted successfully");
    }catch(err){
        console.log(err);
    }
    
});

app.patch('/user/:id', async(req, res) => {
        const userId = req.params.id;
        console.log(userId);
        const name = req.body.name;
        const phone = req.body.phone;
        const query = { "_id": userId };
        await User.findOneAndUpdate(query, { "name": name, "phone":  phone},{ rawResult: true });
        res.send("record updated successfully")
})



app.post('/signup', async(req,res) => {

    const signupData = req.body;
    const {name, email, phone, address, password} = req.body
    const passwordHash = await bcrypt.hash(password, 10);

    const user = new User({
        name, email, phone, address, password: passwordHash
    });

    try {
    await user.save();
    res.send('Record added successfully');
    } catch(err) {
        res.status(500).send({'message':err});
    }
});

app.post('/login', async(req, res)=> {

    try{
        const {email, password} = req.body;
        const fetchedUser = await User.findOne({ 'email': email });
        if (fetchedUser) {
            const isPasswordValid = await bcrypt.compare(password,fetchedUser.password);
            if(isPasswordValid){
                let privateKey = "MyKey";
                var token = jwt.sign({ userid: fetchedUser._id }, privateKey);
            
                res.cookie('authToken',token);

                res.send('Login success');
            } else {
                res.send('invalid pass');
            }
            console.log(isPasswordValid);
        } else {
            res.send('Email not found');
        }
        
        
    }catch(err) {

    }
});

app.get('/userdata', async(req, res) => {
    console.log(req.cookies.authToken);
    let privateKey = "MyKey";
    
    if (req.cookies.authToken) {
        let verifiedToken = await jwt.verify(req.cookies.authToken,privateKey)
        if (verifiedToken) {
            res.send('cookie data:'+verifiedToken.userid);
        }
        res.send('Not able to verify auth token');
    } else {
        res.send('Auth token is not provided');
    }
    
});

app.get('/newuserdata', authentication, async(req, res) => {

    try{
        const user = req.user;
        console.log(user);
        if(!user) {
            res.send("Invalid user");
        }
        res.send(user);

    }catch(err){
        res.send("Error in newuserdata "+ err.message);
    }

});

app.get('/mytest', (req, res) => {
    res.send('helllo from my test route');
})




connectDb().then(()=> {
    console.log('database connection established');
    app.listen(7777);
    console.log('server listening to port 7777');
}).catch(err=>{
    console.log('Database can not be connected');
})


