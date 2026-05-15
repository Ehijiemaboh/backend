const unifiedResponse = 
     (success, statusCode, message, data = null, error = null) => {
    return {
      success,
      statusCode,
      message,
      data,
      error,
      timestamp: new Date().toISOString(),
    };
  };
export { unifiedResponse };