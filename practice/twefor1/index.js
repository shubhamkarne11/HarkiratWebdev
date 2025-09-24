const express = require('express');
const app = express();
app.use(express.json());

app.get('/', (req , res) => {
    res.send("Hello World from initiator");
})

app.get('/user' , function(req , res){
    res.status(200).json({
        name:"Shubham"
    })
})

app.get('/add/:a/:b' , function(req , res){
    const a  = parseInt(req.params.a);
    const b  = parseInt(req.params.b);

    res.json({
        answer : a + b
    })
})
//http://localhost:3000/add/2/3

app.get('/addd' , function(req , res){
    const a = parseInt(req.query.a);
    const b = parseInt(req.query.b);
    res.json({
        answer : a + b
    })
})
//http://localhost:3000/addd/?a=1&b=2

app.listen(3000 , () => {
    console.log("server started !");
})