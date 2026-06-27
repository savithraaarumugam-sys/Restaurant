// controllers

let getAllRestaurants = (req,res) => {
    res.status(200).json({
        status:"Successful",
        hitTime: req.timeOfHit,
        length:restaurantData.length,
        Data: restaurantData,
    });
};
// CRUD API
// C: Create -> POST
// R: Read -> GET
// U: Update -> PUT / PATCH
// D: Delete -> DELETE


app.get("/api/v1/restaurant", (req, res) => {
    res.status(200).json({
        status: "Successful",
        length: restaurantData.length,
        data: restaurantData,
    });
});
//Read the data-GET
app.get("/api/v1/restaurant/:id", (req, res) => {
    let id = req.params.id;
    let restaurant = restaurantData.find((el) => el.info.id == id);
    if (!restaurant) {
        return res.status(404).json({
            status: "Failed",
            message: "The ID provided by the user is incorrect. Please check.",
            id: id,
        });
    }
    res.status(200).json({
        status: "Successful",
        data: restaurant,
    });
});
//CREATE->POST
app.post("/api/v1/restaurant", (req, res) => {
    let newId = restaurantData.length;
    let newRestaurant = Object.assign({ id: newId }, req.body);
    restaurantData.push(newRestaurant);

    fs.writeFile("./Restaurant.json",JSON.stringify(restaurantData),"utf-8",(err) => {
            if (err) {
                return res.status(500).json({
                    status: "Failed",
                    message: "Unable to write to the file.",
                    error: err,
                });
            }

            res.status(201).json({
                status: "Success",
                message: "Restaurant added successfully.",
                newRestaurant: newRestaurant,
            });
        }
    );
});
//Delete->DELETE
app.delete("/api/v1/restaurant/:id", (req, res) => {
    let id = req.params.id;
    let restaurant = restaurantData.find((el) => el.info.id == id);
    if (!restaurant) {
        return res.status(404).json({
            status: "Failed",
            message: "Restaurant not found."
        });
    }
    let newRestaurantData = restaurantData.filter((el) => el.id != id);
    fs.writeFile("./Restaurant.json",JSON.stringify(newRestaurantData),"utf-8",(err) => {
            if (err) {
                return res.status(500).json({
                    status: "Failed",
                    message: "Unable to delete restaurant."
                });
            }
            res.status(200).json({
                status: "Success",
                message: "Restaurant deleted successfully."
            });

        }
    );

});
//Update->PUT/PATCH
app.put("/api/v1/restaurant/:id", (req, res) => {
    let id = req.params.id;
    let index = restaurantData.findIndex((el) => el.info.id == id);
    if (index === -1) {
        return res.status(404).json({
            status: "Failed",
            message: "Restaurant not found."
        });
    }
    restaurantData[index].info = {
        ...restaurantData[index].info,
        ...req.body
    };
    fs.writeFile("./Restaurant.json",JSON.stringify(restaurantData, null, 2),"utf-8",
        (err) => {
            if (err) {
                return res.status(500).json({
                    status: "Failed",
                    message: "Unable to update."
                });
            }
            res.status(200).json({
                status: "Success",
                message: "Restaurant updated successfully.",
                data: restaurantData[index]
            });

        }
    );

});
app.patch("/api/v1/restaurant/:id", (req, res) => {
    let id = req.params.id;
    let restaurant = restaurantData.find((el) => el.info.id == id);
    if (!restaurant) {
        return res.status(404).json({
            status: "Failed",
            message: "Restaurant not found."
        });
    }
    Object.assign(restaurant.info, req.body);
    fs.writeFile("./Restaurant.json",JSON.stringify(restaurantData, null, 2),"utf-8",
        (err) => {
            if (err) {
                return res.status(500).json({
                    status: "Failed",
                    message: "Unable to update."
                });
            }
            res.status(200).json({
                status: "Success",
                message: "Restaurant updated successfully.",
                data: restaurant
            });
        }
    );
});
