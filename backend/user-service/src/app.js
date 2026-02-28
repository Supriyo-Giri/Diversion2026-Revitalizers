import express from "express";
import cors from "cors";
import userRoutes from "./routes/user.route.js"
// import { auth } from "express-oauth2-jwt-bearer"
 
import { checkJwt } from "./middleware/authMiddleware.js";
const app = express();

const corsOptions = {
  // Change 3000 to 5173 to match your Vite port
  origin: 'http://localhost:5173', 
  credentials: true, // Required if you are sending cookies/sessions
};

app.use(cors(corsOptions));
app.use(express.json());

app.use("/api/user",checkJwt, userRoutes)

app.get("/health", (req, res) => {
  res.status(200).json({ status: "User-service is running" });
});

// const checkJwt = auth({
//   audience: 'https://dev-tngrb2c6b6kx14it.us.auth0.com/api/v2/',
//   issuerBaseURL: `https://dev-tngrb2c6b6kx14it.us.auth0.com/`,
//   tokenSigningAlg: 'RS256'
// });

export default app;