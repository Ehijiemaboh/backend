import { adminPartsService } from "../services/adminPartsService.mjs";
import { Result, validationResult } from "express-validator";
import { resolveIndexByOrderId_Type } from "../middlewares/resolveIndexByOrderId_Type.mjs";
import { middleWareValidationSchemas } from "../middlewares/middleWareValidationSchemas.mjs";
import { unifiedResponse } from "../middlewares/unifiedResponse.mjs";
export const OrderController = {

    async login(request, response){
         try {
            console.log("starting login controller")
            const Username = request.body.Username
            const type = request.body.type
            const Password = request.body.Password
           // ... verification logic ...
            console.log("just before awaiting aervicea")
            const Result = await adminPartsService.login({ Username, Password, type});
            console.log("result is", Result)
            return response.send(Result)
        }

        catch(error) {
                response.send("error", error)
        }
    },


    async getOrderById(request, response) {
        try{

            console.log("Request params:", request.params.type, request.params.id)
            const result = await adminPartsService.findOrderById({id: request.params.id, type: request.params.type})
            console.log("Result from findOrderById:", result);
            return response.send(result);
        } catch (error) {
            console.error("Error fetching order:", error);
            return response.status(500).json({ error: "Internal server error" });
        }
    },

    async getAllOrders(request, response) {
        try{
            const {query: {userType, page, limit, type, status, priority} } = request;
            console.log("query params:", type, status, priority, page, limit)
            const result = await adminPartsService.findAllOrders({type: type,page: page,
                limit: limit,
                userType: userType,
                status: status,
                priority: priority, response
            })
            console.log("Validation result:", result);

            const tempres = unifiedResponse(true, 200, 'User retrieved successfully', { result }, null);

            return response.send(tempres);
        }
        catch (error) {
            console.error("Error fetching all orders:", error);
        }
    },

    async updateOrderStatus(request, response) {
        try{
            const result = await adminPartsService.updateOrderStatus({body: request.body, id: request.params.id, type: request.params.type})          
            response.send(result);
        } catch (error) {
            console.error("Error fetching order:", error);
            response.status(500).json({ error: "Internal server error" });
        }
    },

    async updateQuoteData(request, response) {
        try{
            const {body, params} = request;
            console.log("Request params:",params.id, params.type, params.quoteData, body)
            const parsedid = String(params.type);
            if (!parsedid) return response.status(400).json({error:"Invalid Type parameter"});
            const result = await adminPartsService.updateQuoteData({body: request.body, id: params.id, type: params.type, quoteData: params.quoteData})
            console.log("Result from Update Quote Data:", result);
            return response.send(result);
        } catch (error) {
            console.error("Error fetching order:", error);
            return response.status(500).json({ error: "Internal server error" });
        }
    },
    async assignOrderToAdmin(request, response) {
        try{
            const {body, params} = request;
            console.log("Request params:",params.id, params.type, params.quoteData, body)
            const parsedOrderId = parseInt(params.id);
            if (isNaN(parsedOrderId)) {console.error("Invalid ID format. adminID must be a number.");}
            const parsedid = String(params.type);
            if (!parsedid) return response.status(400).json({error:"Invalid Type parameter"});
            const result = await adminPartsService.assignOrderToAdmin({body: body, id: params.id, type: params.type, adminId: params.adminId})
            console.log("Result from Update Quote Data:", result);
            return response.send(result);
        } catch (error) {
            console.error("Error fetching order:", error);
            return response.status(500).json({ error: "Internal server error" });
        }
    },

    async searchOrders(request, response) {
        try{
            console.log("Searching orders...");
            const {query: {type, searchItem, filter}} = request;
            console.log("Request params:",type, searchItem, filter)
            const result = await adminPartsService.searchOrders({type, searchItem, filter})
            console.log("Result from Search Orders:", result);
            return response.send(result);
        } catch (error) {
            console.error("Error fetching order:", error);
            return response.status(500).json({ error: "Internal server error" });
        }

    },
     async getPartsStats(request, response) {
        try{
            const {query: {filter, value}} = request;
            console.log("Request params:",filter, value)
            const result = await adminPartsService.getPartsStats({filter, value})
            console.log("Result from Search Orders:", result);
            return response.send(result);
        } catch (error) {
            console.error("Error fetching order:", error);
            return response.status(500).json({ error: "Internal server error" });
        }

    },

    async createOrder(request, response) {
        try{
            const {body, params} = request;
            console.log("Request params:", params.type, body)
            const parsedid = String(params.type);
            if (!parsedid) return response.status(400).json({error:"Invalid Type parameter"});
            const result = await adminPartsService.createOrder({body, type: params.type})
            console.log("Result from Create Order:", result);
            return response.send(result);
        } catch (error) {
            console.error("Error fetching order:", error);
            return response.status(500).json({ error: "Internal server error" });
        }
    },}