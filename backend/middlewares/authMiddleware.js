import jwt from "jsonwebtoken"

export const requireSignIn = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    console.log("Token mila:", token);
    const decode = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decode;
    next();
  } catch (err) {
    console.log("Auth failed:", err.message);
    return res.status(401).json({ error: "Unauthorized" });
  }
};


