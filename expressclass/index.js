// const express = require("express");
// const app = express();

// app.listen(3000 , () => {
//     console.log("Server started at port 3000");
// });

// // function sum(n){
// //     let ans = 0;
// //     for(let i = 1; i<=n ; i++){
// //         ans = ans + i;
// //     }
// //     return ans;
// // }

// app.get("/", (req, res)=>{

// })

// const express = require("express");

// const app = express();
// app.use(express.json()); 
// const users = [{
//     name : "John",
//     kidneys: [{
//         healthy: false
//     }]
// }];

// app.listen(3000 , () => {
//     console.log("Server started at port 3000");
// });

// app.get("/", function(req , res){
//     res.send("Hello World initial page !");
// });

// app.get("/howkidney", function(req , res){
//     let kidneys = users[0].kidneys.length;
//     // res.send(`The kidneys user is having ${kidneys} kidneys`);
//     res.json({
//         message: `The user has ${kidneys} kidneys`,
//         kidneys: users[0].kidneys
//     });
// })

// app.post("/healthykidney", function(req , res){
//     let updated = false;
//     for(let i = 0; i<users[0].kidneys.length;i++){
//         if(!users[0].kidneys[i].healthy){
//             users[0].kidneys[i].healthy = true;
//             updated = true;
//             break; // stop after updating one
//         }
//     }

//     if (updated) {
//         res.json({
//             message: "One unhealthy kidney has been made healthy ✅",
//             kidneys: users[0].kidneys
//         });
//     } else {
//         res.json({
//             message: "All kidneys are already healthy 😎",
//             kidneys: users[0].kidneys
//         });
//     }


//     console.log(users[0].kidneys);
// })

// app.put("/addkidney", function(req , res){
//     users[0].kidneys.push({healthy: false});
//     let kidneys = users[0].kidneys.length;
//     res.json({
//         message: "Kidney added successfully",
//         kidneys: users[0].kidneys
//     });

//     console.log(users[0].kidneys[0]);
// })

// app.delete("/removekidney", function(req , res){
//     if (users[0].kidneys.length > 0) {
//         users[0].kidneys.pop();
//         res.json({
//             message: "Kidney removed successfully",
//             kidneys: users[0].kidneys
//         });
//     } else {
//         res.json({
//             message: "No kidneys left to remove",
//             kidneys: users[0].kidneys
//         });
//     }
// })



const express = require("express")
const app = express();    
app.use(express.json());

app.listen(3000 , () => {
    console.log("Server started at port 3000");
});

function ticketChecker(req , res , next){
    const ticket = req.query.ticket;
    if(ticket === "free"){
        next();
    }else{
        res.status(403).send("Access Denied");
    }
}

app.use(ticketChecker);

app.get("/ride1", function(){
    res.send("Welcome to ride 1");
});

app.get("/ride2", function(){
    res.send("Welcome to ride 2");
});

app.get("/ride3", function(){
    res.send("Welcome to ride 3");
});




