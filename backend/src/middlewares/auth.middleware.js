import jwt from 'jsonwebtoken';
import User from '../models/User.model.js';
export const protectRoute = async (req, res, next) => {
    try {
        const authHeader = req.headers['authorization'];
        const token = authHeader && authHeader.split(' ')[1];
        if (!token) {
            return res.status(401).json({ message: 'No token provided' });
        }
        jwt.verify(token, process.env.ACCESS_TOKEN_SECRET, async (err, decodedUser) => {
            if (err) {
                return res.status(403).json({ message: 'Invalid token' });
            }
            const user = await User.findById(decodedUser.userId).select('-hashedPassword');
            if (!user) {
                return res.status(404).json({ message: 'User not found' });
            }
            req.user = user;
            next();
        });
    }
    catch (error) {
        console.error('Error in protectRoute middleware:', error);
        return res.status(500).json({ message: 'Server error' });
    }
}