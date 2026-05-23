const express = require("express");
const jwt = require("jsonwebtoken");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const JWT_SECRET = "mysecretkey";

//sample user data
const users = [{
    username: "Admin",
    password: "1234"
}
];

//----------Login API
app.post("/login", (req,res)=>{
    const {username, password}= req.body;
    const user = users.find(
        u=>u.username === username && u.password ===password
    );

    if (!user) {
        return res.status(401).json({message: "Invalid details"});
    }

    const token = jwt.sign(
        {username: user.username},
        JWT_SECRET,
        {expiresIn: "1h"}
    );

    res.json({token});
}
);

//------middleware
function authMiddleware(req, res, next){
    const authHeader = req.headers.authorization;

    if(!authHeader) {
        return res.status(401).json({message: "No token is provided"});
    }

    const token = authHeader.split(" ")[1];

    try{
        const decoded = jwt.verify(token, JWT_SECRET);
        req.user = decoded;
        next();
    } catch(err){
        return res.status(401).json({message: "Invalid token"});
    }
    }

    //------------protected route
    app.get("/dashboard", authMiddleware, (req, res)=>{
        res.json({message: "Welcome to dashboard",
            user: req.user
        });
    });

//-------------run the server
app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});