import express from "express";
import passport from "passport";

// This router file will now handle all GitHub OAuth-related endpoints.
const router = express.Router();

// The user's browser sends a GET request here.
// Passport.authenticate intercepts this and redirects the user to the GitHub login page.
// The `scope` option requests access to the user's email.
router.get("/github", passport.authenticate("github", { scope: ['user:email'] }));

// After the user logs in on GitHub, GitHub redirects them back to this callback URL.
// Passport.authenticate then completes the authentication process,
// exchanging the temporary code for a user profile and creating a session.
router.get(
  "/github/callback",
  // If authentication fails, Passport redirects the user back to your login page.
  passport.authenticate("github", { failureRedirect: "http://localhost:5173/login" }),
  // If authentication succeeds, this function is called, and you can redirect the user to your app's dashboard.
  (req, res) => {
      console.log('After login, req.user =', req.user?._id?.toString?.());
      console.log('Session ID =', req.sessionID);
      res.redirect("http://localhost:5173/profile");
 
    //   req.session.save(() => {
    //       console.log('After login, isAuthenticated():', req.isAuthenticated?.());
    //       console.log('Session now has passport:', req.session?.passport);
    //       res.redirect('http://localhost:5173/profile')
    //   }
    //   );
  }
);

export default router;
 