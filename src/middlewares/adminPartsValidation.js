import Joi from 'joi';

// Define a schema for a quoteData object
export default orderStatusSchema = Joi.object({
  status: Joi.string().valid('car owner', 'mechanic'),
  adminnotes: Joi.string().optional(),
  reason: Joi.string().optional()
});

// Data to validate
const orderStatus = request.body;

// Perform validation
const validationResult = orderStatusSchema.validate(orderStatus);

if (validationResult.error) {
  console.log(validationResult.error.details[0].message); // Handle errors
} else {
  console.log('Data is valid');
}