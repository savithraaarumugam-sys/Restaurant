const express = require("express");

const app = express();
const restaurantRouter=require("./Roures/RestaurantRoutes");
app.use(express.json());

app.use((req,res,next)=>{
const time=new Date();
req.timeOfHit=time.toLocaleString();
next();
});

app.use("/api/v1/restaurant",restaurantRouter);



module.exports=app;