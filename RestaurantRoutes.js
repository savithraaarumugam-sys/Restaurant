const express = require("express");
const fs = require("fs");

const restaurantData = JSON.parse(
    fs.readFileSync("./Restaurant.json", "utf-8")
);
app.use((req,res,next)=>{
const time=new Date();
req.timeOfHit=time.toLocaleString();
next();
});


//Routes
//api.get("/api/v1/restaurant",getAllRestaurant);

const restaurantRouter=express.Router();
restaurantRouter.route("/").get(getAllRestaurants).post(createRestaurant);
restaurantRouter.route("/:id").get(getRestaurant).patch(updateRestaurant).delete(deleteRestaurant);