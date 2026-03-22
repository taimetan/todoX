import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import crypto from "crypto";
import User from "../models/User.model.js";
import Session from "../models/Session.model.js";

const SALT_ROUNDS = 10;
const ACCESS_TOKEN_TTL = "15m";
const REFRESH_TOKEN_TTL = 14 * 24 * 60 * 60 * 1000; // 14 days in miliseconds

export const signUp = async (req, res) => {
  try {
    const { username, password, displayName } = req.body;
    if (!username || !password || !displayName) {
      return res.status(500).json({ message: "Các trường nhập là bắt buộc." });
    }
    const userExist = await User.findOne({ username });
    if (userExist) {
      return res
        .status(409)
        .json({ message: "Người dùng này đã được đăng ký." });
    }
    const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);
    await User.create({
      username,
      hashedPassword,
      displayName,
    });
    res.sendStatus(204);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Lỗi máy chủ nội bộ." });
  }
};

export const signIn = async (req, res) => {
  // Logic for user sign-in
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      return res.status(400).json({ message: "Các trường nhập là bắt buộc." });
    }
    // Find user in database (pseudo code, replace with actual DB call)
    const user = await User.findOne({ username });
    if (!user) {
      return res
        .status(401)
        .json({ message: "Thông tin xác thực không hợp lệ." });
    }
    // Compare passwords
    const passwordCorrect = await bcrypt.compare(password, user.hashedPassword);
    if (!passwordCorrect) {
      return res
        .status(401)
        .json({ message: "Thông tin xác thực không hợp lệ." });
    }
    // Generate JWT token
    const accessToken = jwt.sign(
      { userId: user._id },
      process.env.ACCESS_TOKEN_SECRET,
      { expiresIn: ACCESS_TOKEN_TTL },
    );
    const refresshToken = crypto.randomBytes(64).toString("hex"); // Example refresh token generation
    await Session.create({
      userId: user._id,
      refreshToken: refresshToken,
      expiresAt: new Date(Date.now() + REFRESH_TOKEN_TTL),
    });
    res.cookie("refreshToken", refresshToken, {
      httpOnly: true,
      secure: true,
      sameSite: "none",
      maxAge: REFRESH_TOKEN_TTL,
    });
    res.status(200).json({
      message: `Đăng nhập thành công. Xin chào ${user.displayName}`,
      accessToken,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Lỗi máy chủ nội bộ." });
  }
};

export const signOut = async (req, res) => {
  // Logic for user sign-out
  try {
    const token = req.cookies?.refreshToken;
    if (token) {
      await Session.deleteOne({ refreshToken: token });
      res.clearCookie("refreshToken");
    }
    return res.sendStatus(204);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Lỗi máy chủ nội bộ." });
  }
};

export const refreshToken = async (req, res) => {
  try {
    const token = req.cookies?.refreshToken;
    if (!token) {
      return res.status(401).json({ message: "Refresh token missing." });
    }
    const session = await Session.findOne({ refreshToken: token });
    if (!session) {
      return res
        .status(401)
        .json({ message: "Invalid or expired refresh token." });
    }
    if (session.expiresAt < new Date()) {
      return res.status(403).json({ message: "Refresh token expired." });
    }
    const accessToken = jwt.sign(
      { userId: session.userId },
      process.env.ACCESS_TOKEN_SECRET,
      { expiresIn: ACCESS_TOKEN_TTL },
    );
    return res.status(200).json({ accessToken });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Lỗi máy chủ nội bộ." });
  }
};
