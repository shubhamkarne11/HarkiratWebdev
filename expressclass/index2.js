const express = require('express');
const app = express();
let requestCount = 0;

app.use(express.json());

app.get('/' , (req , res) => {
    res.send('Hello World from initiator');
})
app.use(function(req , res , next){
    requestCount++;
    next(); 
})

app.get('/user' , function(req , res){
    res.status(200).json({
        name:"Shubham",
    })
})


app.listen(3000 , () => {
    console.log('Server started at port 3000');
});