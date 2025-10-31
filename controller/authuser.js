import jwt from "jsonwebtoken";
import User from "../model/user.js"; // ✅ Add this

const authuser = async (req, res, next) => {
  const token = req.cookies?.token;

  if (!token) {
    return res.status(401).json({ message: "Unauthorized - No token", success: false });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findById(decoded.id).select("-password"); // ✅ fetch user

    if (!user) {
      return res.status(401).json({ message: "Unauthorized - User not found", success: false });
    }

    req.user = user; // ✅ Attach full user object
    next();
  } catch (error) {
    console.error("Error in authUser middleware:", error);
    return res.status(401).json({ message: "Invalid token", success: false });
  }
};

export default authuser;
