import { Router } from 'express';
import passport from 'passport';
import usercontroller from '../controller/usercontroller.js';
import jwt from 'jsonwebtoken';
import User from '../models/usermodel.js';
import bcrypt from 'bcrypt';

const router = Router();


router.get('/auth/google', passport.authenticate('google', { scope: ['profile', 'email'] }));

router.get("/auth/google/callback", 
    passport.authenticate("google", { failureRedirect: "/login" }),
    async (req, res) => {
      try {
        if (!req.user) {
          return res.status(401).json({ message: "Authentication failed" });
        }
  
        // Extract Google profile data
        const googleProfile = req.user;
        const email = googleProfile.emails[0].value;
        const name = googleProfile.displayName;
        const profilePicture = googleProfile.photos[0]?.value || '';
        
        // Check if user already exists
        let user = await User.findOne({ email });
        
        if (!user) {
          // Create new user with Google data
          // Generate a random password for OAuth users (they won't use it)
          const randomPassword = await bcrypt.hash(Math.random().toString(36), 10);
          
          user = new User({
            name,
            email,
            password: randomPassword,
            profilePicture,
            age: 18, // Default age for OAuth users
            role: 'user'
          });
          
          await user.save();
          console.log("New user created via Google OAuth:", email);
        } else {
          // Update profile picture if it changed
          if (profilePicture && user.profilePicture !== profilePicture) {
            user.profilePicture = profilePicture;
            await user.save();
          }
          console.log("Existing user logged in via Google OAuth:", email);
        }
  
        // Create JWT with complete user data
        const tokenPayload = {
          id: user._id.toString(),
          name: user.name,
          email: user.email,
          profilePicture: user.profilePicture
        };
        
        const token = jwt.sign(tokenPayload, process.env.JWT_SECRET, { expiresIn: "30d" });
  
        console.log("Generated Token with user data:", tokenPayload);
        res.redirect(`http://localhost:3000/login?token=${token}`);
      } catch (error) {
        console.error("Google OAuth callback error:", error);
        res.redirect(`http://localhost:5173/login?error=auth_failed`);
      }
    }
  );

// Other routes
router.get('/', usercontroller.getAllUser);
router.get('/:id', usercontroller.getUserById);
router.post('/login', usercontroller.loginUser);
router.post('/signup', usercontroller.createUser);
router.put('/:id', usercontroller.updatedUser);
router.delete('/:id', usercontroller.deletedUser);

export default router;

