// import passport from "passport";
// import User from "../DB/Model/user.js";
// import express from "express";
// import session from "express-session";
// import dotenv from "dotenv";
// import GitHubStrategy from "passport-github2";
// dotenv.config();
// const router=express.Router();
// function Passportsetup() {
//         router.use(session(
//         {       secret:process.env.JWT_SECRET,
//                 resave: true,
//                 saveUninitialized: false ,
//                 cookie:{
//                 httpOnly:true,
//                 secure:false,
//                 maxAge:24*60*60*1000,
//             }
//         }
// ));
    
//     router.use(passport.initialize());
//     router.use(passport.session());
   
// }

// export async function gitHubOauth() {
//     Passportsetup();
//     passport.use(new GitHubStrategy({
//     clientID:process.env.GITHUB_CLIENT_ID,
//     clientSecret:process.env.GITHUB_CLIENT_SECRET,
//     callbackURL: "http://localhost:5173/github"
//   },
//   function(accessToken, refreshToken, profile, done) {
//     console.log(accessToken,refreshToken);
//     User.findOrCreate({ githubId: profile.id }, function (err, user) {
//         console.log(profile)
//       return done(err, user);
//     });
//   }
// ));
//  passport.serializeUser(function (user, done) {
//         console.log(user);
//         const userId=user._id;
//         done(null,userId);
//     });

//      passport.deserializeUser(async (id, done) => {
//     try {
//       const user = await User.findById(id);
//       done(null, user);
//     } catch (err) {
//       done(err, null);
//     }
//   });
// }

// This file: ./middleware/githubAuthSetup.js
import passport from "passport";
import { Strategy as GitHubStrategy } from "passport-github2";
import session from "express-session";
import dotenv from "dotenv";
import User from "../DB/Model/user.js"; // Assuming this is the correct path to your user model

dotenv.config();

// This function should be called once in your main server file (e.g., index.js)
export function gitHubAuthSetup(app) {
    // These middleware must be at the top-level of your app,
    // before any routes that use Passport.
    app.use(session({
        secret: process.env.SESSION_SECRET || 'a-strong-default-secret',
        resave: false,
        saveUninitialized: false,
        cookie: {
            httpOnly: true,
            secure: false,         // set true in prod (HTTPS)
            sameSite: 'lax',       // 'none' (+ secure:true) if truly cross-site in prod
            path: '/', // scope to refresh route
            maxAge: 7 * 24 * 60 * 60 * 1000,
        }
    }));
    
    app.use(passport.initialize());
    app.use(passport.session());
    
    // --- THIS IS THE PART YOU WERE MISSING ---
    // The strategy is configured here, one time, at server startup.
    passport.use(new GitHubStrategy({
        clientID: process.env.GITHUB_CLIENT_ID,
        clientSecret: process.env.GITHUB_CLIENT_SECRET,
        callbackURL: "http://localhost:2000/auth/github/callback", // Note the corrected callback URL
        scope: ['user:email']
    },
    async (accessToken, refreshToken, profile, done) => {
        try {
            console.log(profile);
            console.log(refreshToken,accessToken);
            let user = await User.findOne({ githubId: profile.id });
            if (!user) {
                const userEmail = (profile.emails && profile.emails.length > 0) ? profile.emails[0].value : null;
                user = await User.create({
                    githubId: profile.id,
                    username: profile.username || profile.displayName || profile.login,
                    email: userEmail,
                    authProvider: 'github'
                });
            }
            return done(null, user);
        } catch (err) {
            return done(err, null);
        }
    }));


    passport.serializeUser((user, done) => {
        console.log('serializeUser:', user._id?.toString?.());
        done(null, user._id);
    });

    passport.deserializeUser(async (id, done) => {
        try {
            const user = await User.findById(id);
            console.log("user: ",user);
            done(null, user);
        } catch (err) {
            done(err, null);
        }
    });
}