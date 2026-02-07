import express from 'express';
import session from 'express-session';  
import cors from 'cors';
import bodyParser from 'body-parser';
import passport from 'passport';
import 'dotenv/config';
import './config/passport.js'; 


import ConnectDB from './config/dbconfig.js';
import authmiddleware from './middleware/authmiddleware.js';


import UserRouter from './routes/userroute.js';
import CourseRouter from './routes/courserouter.js';
import EnrollRouter from './routes/EnrollRoute.js';

const app = express();


app.use(session({
  secret: process.env.GOOGLE_CLIENT_SECRET,
  resave: false,
  saveUninitialized: true,
}));


app.use(passport.initialize());
app.use(passport.session());

// CORS configuration
app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:3000'],
  credentials: true
}));
app.use(bodyParser.json());


ConnectDB();


app.get('/', (req, res) => {
  res.json('Welcome to APIs.........');
});


app.use('/api/user', UserRouter);
app.use('/api/course', CourseRouter);
app.use('/api/Enroll', authmiddleware, EnrollRouter);

// Global error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err.stack);
  res.status(err.status || 500).json({
    message: err.message || 'Internal Server Error',
    error: process.env.NODE_ENV === 'development' ? err : {}
  });
});


const PORT = process.env.PORT || 5500;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
