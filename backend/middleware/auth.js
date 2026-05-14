import jwt from 'jsonwebtoken';
import Session from '../models/Session.js';

const protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  // Make sure token exists
  if (!token) {
    return res.status(401).json({ success: false, message: 'Not authorized to access this route' });
  }

  try {
    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Check if session exists and is active in MongoDB
    const session = await Session.findOne({
      token,
      userId: decoded.id,
      isActive: true,
    });

    if (!session) {
      return res.status(401).json({ success: false, message: 'Session not found or has been revoked' });
    }

    // Check if session has expired
    if (new Date() > session.expiresAt) {
      await Session.findByIdAndUpdate(session._id, { isActive: false });
      return res.status(401).json({ success: false, message: 'Session has expired' });
    }

    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({ success: false, message: 'Not authorized to access this route' });
  }
};

export default protect;

