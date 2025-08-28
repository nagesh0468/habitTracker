require('./databese')
const express = require('express');
const dotenv = require('dotenv');
dotenv.config({ path: './config.env' });
const cors = require('cors');

const port = process.env.PORT || 8801;

const app = express();
app.use(cors());
app.use(express.json());
const userRoutes = require('./routes/userRoutes');
const habitRoutes = require('./routes/habitRouter');
const progressRoutes = require('./routes/progressRouter');

app.use('/api/v1/users', userRoutes);
app.use('/api/v1/habits', habitRoutes);
app.use('/api/v1/progress', progressRoutes);

app.use((err, req, res, next) => {
  res.status(500).json({
    message: err.message,
    state: 'error',
  });
});
app.get('/', (req, res) => {
  res.send('Welcome to the Habit Tracker API'); 
});

app.listen(port, () => {
  console.log(`Server is running on port http://localhost:${port}`);
});
