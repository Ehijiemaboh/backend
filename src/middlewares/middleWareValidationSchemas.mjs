import { validationResult } from 'express-validator';
import Joi from 'joi';
import { unifiedResponse } from './unifiedResponse.mjs';

// Define a schema for a quoteData object
export const middleWareValidationSchemas =
 { async orderStatusValidationSchema (request, response, next)  {
  const orderStatusSchema = Joi.object({
  ordertypes: Joi.string().valid('CarOwner', 'Mechanic'),
  status: Joi.string().when('ordertypes', {
    is: 'CarOwner',
    then: (joi) => joi.valid('pending', 'in Progress', 'completed', 'cancelled'),
    otherwise: (joi) => joi.valid('pending', 'in Progress', 'completed', 'cancelled')
  }),
  adminnotes: Joi.string().optional(),
  reason: Joi.string().optional()
});

// Data to validate
try {
  const orderStatus = request.body;

// Perform validation
const validationResult = orderStatusSchema.validate(orderStatus);
request.body = validationResult.value
}
catch(error){console.log("validation error", validationResult.error.details[0].messages)}
},

async partsOrderValidationSchema (request, response, next) {
  const partsOrderSchema = Joi.object({
  page: Joi.number().min(1),
  limit: Joi.number().min(1).max(100),
  type: Joi.string().valid('CarOwner', 'Mechanic'),
  status: Joi.string().valid('pending', 'inProgress', 'completed', 'cancelled'),
  priority: Joi.string().valid('low', 'medium', 'high', 'urgent', 'critical'),
  userType: Joi.string().valid('individual', 'business')
});

// Data to validate
  try {
  const partsOrderData = request.body;

// Perform validation
const validationResult = partsOrderSchema.validate(partsOrderData);
request.body = validationResult.value;
next();
  }
  catch (error) {console.log("Validation error:", validationResult.error.details[0].messages);}
},


async assignAdminOrderValidationSchema (request, response, next) {
  const assignAdminOrderValidationSchema = Joi.object({
  adminId: Joi.number().min(1).required()
});

// Data to validate
  try {
  const assignAdminOrderData = request.body;

// Perform validation
const validationResult = assignAdminOrderValidationSchema.validate(assignAdminOrderData);
request.body = validationResult.value;
next();
  }
  catch (error) {console.log("Validation error:", validationResult.error.details[0].messages);}
},
async quoteDataValidationSchema (request, response, next) {
  console.log("Validating quote data...");
  const quoteDataSchema = Joi.object({
  breakdown: Joi.array().items(Joi.object({
    cost: Joi.number().integer().min(0).required(),
    quantity: Joi.number().integer().min(0).required()
  })),
  estimatedDelivery: Joi.date().required(),
  notes: Joi.string().optional(),
  amount: Joi.number().integer().min(0).required()
});

try {
// Data to validate
const quoteData = request.body;

// Perform validation
const validationResult = quoteDataSchema.validate(quoteData);
request.body = validationResult.value;
next();
} catch (error) {
  console.log("Validation error:", error);
}
},
async searchParameterSchema (request, response, next) {

  const searchParameterSchema = Joi.object({
    searchItem: Joi.string().required().min(2),
    type: Joi.string().valid('CarOwner','Mechanic'),
    status: Joi.string().optional(),
    dateRange: Joi.string().valid('start_date','end_date').optional()
  });
  try {


  // Data to validate
  const searchParameter = request.query;

  // Perform validation
  const validationResult = searchParameterSchema.validate(searchParameter);
  request.query = validationResult.value;
  next();
  } catch (error) {
    console.log("Validation error:", error);
  }
},

async createOrderValidationSchema (request, response, next) {
  const createOrderSchema = Joi.object({
    order: Joi.string().required().min(5).required()
    .messages({
      'string.base': 'Order must be a string',
      'string.empty': 'Order is required',
      'any.required': 'Order is required'})
    ,
    type: Joi.string().valid('CarOwner', 'Mechanic').required().messages({
      'string.base': 'Type must be a string',
      'string.empty': 'Type is required',
      'any.required': 'Type is required'
    }),
    status: Joi.string().valid('pending', 'inProgress', 'completed', 'cancelled').default('pending'),
    priority: Joi.string().valid('low', 'medium', 'high', 'urgent', 'critical').default('high'),
    price: Joi.number().integer().min(0).optional(),
    Username: Joi.string().required(),
    BusinessName: Joi.string().optional(),
    quantity: Joi.number().integer().min(1).required(),
    Id: Joi.string().required(),
    adminId: Joi.string().optional(),
    adminNotes: Joi.string().default("hi checking"),
    vehicleDetails: Joi.object({
      make: Joi.string().default("Toyota"),
      model: Joi.string().default("Camry"),
      year: Joi.number().integer().default(2020),
      vin: Joi.string().default("1HGCM82633A123")
    }).optional(),
    businessDetails: Joi.object({
      BusinessName: Joi.string().default("AutoFix"),
      licenseNumber: Joi.string().default("LIC12345"),
      address: Joi.string().default("123 Main St, Cityville")
    }).optional(),
  })
try {
  createOrder = request.body;
  const validationResult = createOrderSchema.validate(createOrder);
  request.body = validationResult.value;
  console.log("Validation successful:", validationResult.value)
 next();
}
catch (error) {console.log("Validation error:", validationResult.error.details[0].message);

  }},
async createMechanicOrderValidationSchema (request, response, next) {
  const createMechanicOrderSchema = Joi.object({
    order: Joi.string().required().min(5),
    type: Joi.string().valid('CarOwner', 'Mechanic').required(),
    status: Joi.string().valid('pending', 'inProgress', 'completed', 'cancelled').default('pending'),
    priority: Joi.string().valid('low', 'medium', 'high', 'urgent', 'critical').default('high'),
    price: Joi.number().integer().min(0).optional(),
    Username: Joi.string().required(),
    BusinessName: Joi.string().optional(),
    quantity: Joi.number().integer().min(1).required(),
    MechanicOrderId: Joi.string().optional(),
    adminId: Joi.string().optional(),
    adminNotes: Joi.string().default("hi checking"),
    businessDetails: Joi.object({
      BusinessName: Joi.string().default("AutoFix"),
      licenseNumber: Joi.string().default("LIC12345"),
      address: Joi.string().default("123 Main St, Cityville")
    }).optional(),
  })
try {
  createMechanicOrder = request.body;
  const validationResult = createMechanicOrderSchema.validate(createMechanicOrder);
  request.body = validationResult.value;
}
catch (error) {console.log("Validation error:", validationResult.error.details[0].messages);

  }},
     async unifiedResponseMiddleware (req, responset){
     try{ response.unifiedResponse = (success, statusCode, message, data = null, error = null) => {
        response.status(statusCode).json({
          success,
          statusCode,
          message,
          data,
          error,
          timestamp: new Date().toISOString(),
        });
      };} catch (error) {
        console.error("Error in unified response middleware:", error);
      }
    }
  };

