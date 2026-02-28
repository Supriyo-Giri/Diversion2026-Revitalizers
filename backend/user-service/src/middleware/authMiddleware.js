import { auth } from "express-oauth2-jwt-bearer";

export const checkJwt = auth({
  audience: 'https://diversion-test-api', 
  issuerBaseURL: `https://dev-tngrb2c6b6kx14it.us.auth0.com/`, 
  tokenSigningAlg: 'RS256'
});