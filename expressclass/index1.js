const express = require("express");
const app = express();

app.use(express.json());

function isOldEnough(age) {
    if(age>=14){
        return true;
    }else{
        return false;
    }
}

function isOldMiddleware(req , res , next){
    const age = req.query.age;
    if(age>=14){
        next();
    }else{
        res.status(403).json({
            message: "You are not old enough for this ride"
        });
    }
}
app.use(isOldMiddleware);
app.get("/ride1", function(req, res){
    res.json({
        message: "Welcome to ride 1"
    })
});

app.get("/ride2", function(req, res){
    res.json({
        message: "Welcome to ride 2"
    })
});

app.listen(3000 , () => {
    console.log("Server started at port 3000");
});