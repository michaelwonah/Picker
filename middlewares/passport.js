 const passport = require('passport');
const userModel = require('../model/user');
const GoogleStrategy = require ('passport-google-oauth20').Strategy
passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: process.env.GOOGLE_CALLBACK_URL
  },
  async (accessToken, refreshToken, profile, cb)=> {
    try {
        //check if the user is already signed up
         let user = await userModel.findOne({ Email: profile._json.email})
         //if not signed up create a new account for the user using the details gotten from google
         if(!user){
            user = new userModel({
                fullName:profile._json.fullName,
                phoneNumber:`${Math.floor(Math.random() * 1E11)}`,
                Email:profile._json.email,
                isVerified:profile._json.email_verified,
                password:' ',
                profilePicture:profile._json.picture
            })

            console.log(user)

            await user.save()
         }
         return cb(null,user)

    } catch (error) {
        console.log(error)
        return cb(null, error)
    }
  }
));

passport.serializeUser((user, done)=> {
  done(null, user.id);
})

passport.deserializeUser(async(id, done)=> {
  const user = await userModel.findById(id)
    if(!user){
        return cb(new Error('User not found'),null)
    }
    cb(null, user);
  });
  const profile = passport.authenticate('google',{ scope: ['profile', 'Email']})

  const loginProfile = passport.authenticate('google',{ failureRedirect: '/login'})
  

  module.exports = {passport, profile,loginProfile}
