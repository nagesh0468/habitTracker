
const User = require('../databese/models/userMode');
const userModel = require('../databese/models/userMode');
const generateToken = require('../utility/generate_token');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');


const createUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'All fields are required' });
    }
    
    const en_password = await bcrypt.hash(password, 10);
    
    const newUser = await userModel.create({ name, email, password : en_password });
    const token = generateToken(newUser);
    return res.status(201).json({
       user: {
         _id: newUser._id,
         name: newUser.name,
         email: newUser.email,
       },
       token,
       message: 'User created successfully',
      });

  } catch (error) {
    console.error('Error creating user:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
}

const loginUser = async (req, res) => {
  try {
      const { email, password } = req.body;
      if (!email || !password) {
        return res.status(400).json({ message: 'Email and password are required' });
      }
      const user = await userModel.findOne({ email }).select('+password');
      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }
      const isPasswordValid = await bcrypt.compare(password, user.password);
      if (!isPasswordValid) {
        return res.status(401).json({ message: 'Invalid email or password' });
      }
      
      
      const token = generateToken(user);

      console.log('user:', user);

      res.status(201).json({
        status : 'success',
        token,
        user : {
          _id: user._id,
          name: user.name,
          email: user.email,
        },
      })


  } catch (error) {
    console.error('Error logging in user:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
}



const verifyUser = async (req, res, next) => {
  try {
    const { authorization } = req.headers;

    if (!authorization || !authorization.startsWith("Bearer ")) {
      return res.status(401).json({ message: "You are not logged in" });
    }

    const token = authorization.split(" ")[1]; 
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    console.log("okok", decoded.id)

    const user = await User.findById(decoded.id);
    if (!user) {
      return res.status(404).json({ message: "User does not exist" });
    }

    req.user = user; // attach the full user
    next();
  } catch (e) {
    return res.status(401).json({ message: "invalid token", state: "error" });
  }
};


module.exports = {
  createUser,
  loginUser,
  verifyUser,
};