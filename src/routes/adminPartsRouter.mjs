
import { MechanicOrder, Mechanic, User, createOrder} from '../mongoose/schemas/ValidationSchemas.mjs';
import {request, response, Router} from 'express';
import { OrderController } from '../controllers/controllers.mjs';
import { middleWareValidationSchemas } from '../middlewares/middleWareValidationSchemas.mjs'; 
import { checkSchema } from 'express-validator';
import { authenticatetoken, authorizeAdmin } from '../middlewares/authMiddleware.mjs';
import { query } from 'express-validator';
import { resolveIndexByOrderId_Type } from '../middlewares/resolveIndexByOrderId_Type.mjs';
const router = Router();

// Map parameter names to Mongoose models
const modelMap = {'users': User, 'createOrder': createOrder,
    'mechanics': Mechanic, 'mechanicOrders': MechanicOrder,    
};

router.get('/api/orders/:type/:id',
     authenticatetoken,
     authorizeAdmin,
     middleWareValidationSchemas.partsOrderValidationSchema,
     OrderController.getOrderById);

router.get('/api/orders', 
    query('page').optional().isInt({ min: 1 }).withMessage('Page must be a positive integer'),
    query('limit').optional().isInt({ min: 1, max: 100 }).withMessage('Limit must be between 1 and 100'),
    query('type').notEmpty().withMessage('Type is required'),
    query('userType').optional(),
    query('status').optional(),
    query('priority').optional(),
    authenticatetoken,
     authorizeAdmin,
    middleWareValidationSchemas.partsOrderValidationSchema,
     OrderController.getAllOrders)


router.get('/api/stats',
    authenticatetoken,
     authorizeAdmin, OrderController.getPartsStats);

router.get('/api/search', query('searchItem').notEmpty().withMessage('Search item is required'),
    query('type').notEmpty().withMessage('Type is required'), 
     query('filter').optional(),
     authenticatetoken,
     authorizeAdmin,
    middleWareValidationSchemas.searchParameterSchema,
     OrderController.searchOrders);

router.patch('/api/orders/:type/:id/:status',
    authenticatetoken,
     authorizeAdmin,
     middleWareValidationSchemas.partsOrderValidationSchema,
     OrderController.updateOrderStatus);

     
router.patch('/api/orders/:type/:id/:assign', 
    authenticatetoken,
     authorizeAdmin,
         middleWareValidationSchemas.assignAdminOrderValidationSchema,
     OrderController.assignOrderToAdmin);

router.post('/api/orders/:type/:id/:quoteData',
    authenticatetoken,
     authorizeAdmin,
     middleWareValidationSchemas.quoteDataValidationSchema,
     OrderController.updateQuoteData);

router.post('/api/orders/:createOrder/:type',

    authenticatetoken,
     authorizeAdmin,
      OrderController.createOrder)

router.post('/api/auth', 
    OrderController.login
)


router.get('/api/:type', 
    authenticatetoken,
     authorizeAdmin,
     async (request, response)=> {
  const model = modelMap[request.params.type];
  
  if (!model) {
    return res.status(400).json({ message: 'Invalid model type' });
  }

  const data = await model.find({});
  res.json(data);
  console.log(data);
});

router.get('/', (request, response) => {
    response.send('Hello World! Welcome to the Admin Parts Router.');
    console.log("request.session:", request.session.id);
})


export default router;