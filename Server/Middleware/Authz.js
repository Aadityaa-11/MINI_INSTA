const jwt = require("jsonwebtoken");

const Authz = (req, res, next) => {
  try {
    const token = req.headers.authorization.split(" ")[1]

      console.log("HEADERS:", req.headers);
    console.log("Token inside middleware:", token);
    console.log("Authorization header:", req.headers.authorization);


    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Not Authorized",
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log("decoded" , decoded)
    req.userId = decoded; // or decoded.id based on your JWT
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Invalid token",
    });
  }
};

module.exports = Authz;
