export const createOrderValidationSchema = {
id: {
    isNumeric: {
    value: true,
        errorMessage: "Id must be a number"
    }},

type: {
    isString: {
        errorMessage: "Type must be a string"}
}}

