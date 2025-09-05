import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../model/User.js';

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        error: true,
        message: 'Invalid data. Please provide complete data.',
      });
    }

    const user = await User.findOne({
      email,
    });

    if (!user) {
      return res.status(400).json({
        error: true,
        message: 'Account not found.',
      });
    }

    const passwordMatched = await bcrypt.compare(password, user.password);

    if (!passwordMatched) {
      return res.status(400).json({
        error: true,
        message: 'Password does not matched.',
      });
    }

    const data = {
      id: user._id,
      name: user.name,
      email: user.email,
    };

    const token = jwt.sign({ data }, process.env.JWT_Secret_Key, {
      expiresIn: process.env.JWT_EXPIRES_IN,
    });

    console.log('token: ', token);

    res.status(200).json({
      data: { ...data, token },
      error: false,
      message: 'Login successfully.',
    });
  } catch (error) {
    error.statusCode = 400;
    next(error);
  }
};

const signup = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        error: true,
        message: 'Invalid data. Please provide complete data.',
      });
    }

    const userExist = await User.findOne({
      email,
    });

    if (userExist) {
      return res.status(400).json({
        error: true,
        message: 'Account already exist. Please provide different email.',
      });
    }

    const hashedPassword = await bcrypt.hash(password, 6);

    const result = await User.create({
      name,
      email,
      password: hashedPassword,
    });

    res.status(201).json({
      error: false,
      message: 'Account Created Successfully',
    });
  } catch (error) {
    error.statusCode = 400;
    next(error);
  }
};

export { login, signup };
