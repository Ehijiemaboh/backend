import dotenv from 'dotenv';

dotenv.config();import express from 'express';
import passport from 'passport';
import session from 'express-session';
import mongoose from 'mongoose';
import memoryStore from 'memorystore';
import {router} from './routes/index.mjs';
import jwt from 'jsonwebtoken';
import bodyParser from 'body-parser';
import { middleWareValidationSchemas } from './middlewares/middleWareValidationSchemas.mjs';
import {query,
         body,
         param,
            validationResult,
            matchedData,
            checkSchema} from 'express-validator';


const app = express();


app.use(express.json());
//app.use(middleWareValidationSchemas.responseFormatterMiddleware);
app.use(express.urlencoded({ extended: true }));
const MemoryStore = memoryStore(session);
mongoose
.connect('mongodb://localhost/Backend')
.then(() => console.log('Connected to MongoDB'))
.catch(err => console.log(`err: ${err}`));
app.use(session({
    secret:"secret key",
    saveUninitialized:false,
    resave:false,
    cookie:{ maxAge: 60 * 60 * 1000 },
    store: new MemoryStore ({ 
        client: mongoose.connection.getClient()})
}))

app.use(passport.initialize());
app.use(passport.session());
app.use((request, res, next) => {
  Object.defineProperty(request, 'query', {
    value: { ...request.query },
    writable: true,
    configurable: true,
    enumerable: true,
  });
  next();
});
app.use(router)

// app.js or similar main file
app.use((req, response, next) => {
  response.unifiedResponse = (success, statusCode, message, data = null, error = null) => {
    response.status(statusCode).json({
      success,
      statusCode,
      message,
      data,
      error,
      timestamp: new Date().toISOString(),
    });
  };
  next();
});


app.listen(3000, () => {
    console.log(`Server is running on port ${PORT}`)});

const PORT = process.env.PORT || 3000;

