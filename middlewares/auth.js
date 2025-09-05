import jwt from 'jsonwebtoken';

const auth = (req, res, next) => {
  const token = req.header('Authorization')?.replace('Bearer ', '') || '';

  if (!token) {
    return res.status(401).json({
      error: true,
      message: 'No token provided',
    });
  }

  try {
    const secret = process.env.JWT_Secret_Key || '';

    if (!secret) {
      throw new Error('JWT_SECRET is not defined in environment variables');
    }

    const decoded = jwt.verify(token, secret);

    req.user = decoded.data.id;

    next();
  } catch (error) {
    return res.status(401).json({
      error: true,
      message: 'Invalid or expired token',
    });
  }
};

export default auth;
