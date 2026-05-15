// middleware/authenticateToken.js

import jwt from 'jsonwebtoken';

// Define your secret key (keep this secure in a .env file in a real application)
const secretKey = process.env.JWT_secret; 

export const authenticatetoken = (request, response, next) => {
  // Get the authorization header value
  const authHeader = request.headers['authorization'];
  // The token is usually in the format "Bearer TOKEN"
  const token = authHeader && authHeader.split(' ')[1]; 

  if (token == null) {
    // If no token is provided, responsepond with 401 Unauthorized
    return response.sendStatus(401); 
  }

  jwt.verify(token, secretKey, (err, user) => {
    if (err) {
      // If the token is invalid or expired, responsepond with 403 Forbidden
      return response.sendStatus(403); 
    }
    // If verification is successful, attach the user payload to the requestuest object
    request.user = user; 
    // Proceed to the next middleware or the route handler
    next(); 
  });
}

export const authorizeAdmin = (request, response, next) => {
     if (request.user.role === 'admin') {
        next(); // User is an admin, allow access
    } else {
        response.status(403).json({ message: "Sorry, you need admin access for this route" }); // User is not an admin, forbidden
    }
}
