import Joi from 'joi';

// Define a schema for a quoteData object
export default searchParameterSchema = Joi.object({
  searchItem: Joi.string().required().min(2),
  orderType: Joi.enum().orderTypes(['car_owner','mechanic','both']),
  status: Joi.string().optional(),
  dateRange: Joi.dateRange(['start_date','end_date']).optional()
});

// Data to validate
const searchParameter = request.body;

// Perform validation
const validationResult = quoteDataSchema.validate(searchParameter);

if (validationResult.error) {
  console.log(validationResult.error.details[0].message); // Handle errors
} else {
  console.log('Data is valid');
}