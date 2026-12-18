//importing the required modules
//Ako si Resty S. Aldave this is year 2 sem 2 (#12120261242)
require("dotenv").config();

const express = require("express"); //the framework
const cors = require("cors"); //This is needed to be able to talk with other servicesto the backend. This need especially there are many application like your mobile applicatio talking to your server.
const app = express();

const PORT = process.env.PORT || 3000; //this reads the .env but if this failed it will uses the other option or fallback hardcoded 3000 PORT.

const itemRoutes = require("./src/routes/itemRoutes");

app.use(cors());
app.use(express());

app.get('/api/health', (re, res) => {
    res.status(200).json({
        status: "OK",
        message: "SIA Aldave Middleware Operational",
        timestamp: new Date().toISOString(),
    });
});

app.use("/api/items", itemRoutes);


app.listen(PORT, ()=>
    console.log(`Aldave's Server running in Port ${PORT}`),
);

