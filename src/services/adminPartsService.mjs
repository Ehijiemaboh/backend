import jwt from 'jsonwebtoken';
import express, { request } from "express";
import {CarOwnerOrders, MechanicOrders, User, Mechanic} from '../constants.mjs'
import mongoose from "mongoose";
const CombinedOrders = [CarOwnerOrders, MechanicOrders];
const status = {"pending":[], "quoted": [], "approved": [], "shipped": [], "delivered": [], "completed": [], "cancelled": []}
const app = express();
import {createOrder} from '../mongoose/schemas/ValidationSchemas.mjs'
import { MechanicOrder } from "../mongoose/schemas/ValidationSchemas.mjs";
import bcrypt from 'bcrypt'



export const adminPartsService = {

async login (Controlerorder){

    try{
        console.log("begining of services type is", Controlerorder.type)

        if (Controlerorder.type == "business") {
            console.log("vendor aspect")
         const user = await User.findOne({ Username:Username });
        if (user && matchedPassword) {
        const token = jwt.sign(
            { userId: user._id, role: user.role }, // Include role in payload
            process.env.JWT_SECRET,
            { expiresIn: "1h" }
        );
        res.status(200).json({ token: token });
    } else {
        res.status(401).json({ message: "Invalid credentials" });
    }}

    else {
        console.log("using vendor tye")
         const user =  Mechanic.find(( item=> item.Username === Controlerorder.Username && item.Password === Controlerorder.Password ));
         const matchedPassword = await bcrypt.compare(Controlerorder.Password, user.Password )
         console.log("user and password are", user, matchedPassword)
         console.log("controllerpassword is", Controlerorder.Password)
         if (user ) {
        const token = jwt.sign(
            { userId: user.UserId, role: user.role }, // Include role in payload
            process.env.JWT_SECRET,
            { expiresIn: "1h" }
        );
        return ({ token: token });
    } else {
        return ({ message: "Invalid credentials" });
    }
    }
    }

    catch(error) {
        console.log("error is",error)
        response.send("error", error)

    }
},

async findOrderById (Controlerorder) {

    try { 
        console.log('idNum in parts services:', Controlerorder.id, 'Type in services:', Controlerorder.type);
        console.log("findOrderById called with params:", {id: Controlerorder.id, type: Controlerorder.type});
    const query = [ Controlerorder.id, Controlerorder.type ];
        const parsedid = parseInt(Controlerorder.id);
        if (isNaN(parsedid)) {
            console.error("Invalid ID format. ID must be a number.");
        }
        console.log("Query parameters received in services.mjs:", query);
    if (Controlerorder.type === 'CarOwner'){
            console.log('type is CarOwner:', {type: Controlerorder.type})
            const orders =  CarOwnerOrders.find((order) => order.CarOwnerOrderId === parsedid); 
            if(!orders){
                console.log("No orders found for Car Owner with ID:", query[0]);
            }
            console.log('CarOwnerOrders', CarOwnerOrders)
            console.log("Received request for Car Owners orders",{orders});
            return orders;
        } else if (Controlerorder.type === 'Mechanic') {
            const orders =  MechanicOrders.find(order => order.MechanicOrderId === parsedid);
            if(!orders){
                console.log("No orders found for Mechanic with ID:", parsedid);
            }
            console.log("Received request for Mechanic orders");
            return orders;
        }
    } catch (error) {
        console.error("Error fetching orders:", error);
    }
},
async findAllOrders (Controlerorder){
    try {
        // 1. Get page and limit from query params, set defaults
        const page =  parseInt(Controlerorder.page) || 1;
        const limit = parseInt(Controlerorder.limit) || 10;

        // 2. Calculate number of documents to skip
        const skip = (page - 1) * limit;

        // 3. Fetch data with sort, skip, and limit
    const findOrderA =await createOrder.find( {priority: Controlerorder.priority,
         status: Controlerorder.status, 
         type: Controlerorder.type, 
         userType: Controlerorder.userType})
            .sort({ createdAt: -1 }) // Sort is crucial for consistency
            .skip(skip)
            .limit(limit);
            
        // 4. Get total count for frontend pagination UI
        const totalPosts = await createOrder.countDocuments();

        // 5. Send response with metadata
        return ({ findOrderA, page, totalPosts, totalPages: Math.ceil(totalPosts / limit), 
            count: findOrderA.length, success: true})
        
} 
catch (error) {
    return console.error("Error fetching all orders:", error);
}},

async updateOrderStatus (Controlerorder) {
    try {
        
        if (Controlerorder.type === "CarOwner") {
            const parsedOrderId = parseInt(Controlerorder.id);
            if (isNaN(parsedOrderId)) {console.error("Invalid ID format. ID must be a number.");}
            const findOrderIndex = CarOwnerOrders.findIndex((CarOwnerOrder) => CarOwnerOrder.CarOwnerOrderId === parsedOrderId && CarOwnerOrder.type === Controlerorder.type);
            ///console.log("Found Order Index:", findOrderIndex);
            if (findOrderIndex === -1) {console.error("Invalid ID format. ID must be a number.");}
            CarOwnerOrders[findOrderIndex] = {...CarOwnerOrders[findOrderIndex], ...Controlerorder.body};
            CarOwnerOrders[findOrderIndex].status = Controlerorder.body.status;
            console.log("Updated Car Owner Order:", CarOwnerOrders[findOrderIndex]);
            return CarOwnerOrders[findOrderIndex];
        } else if (Controlerorder.type === "Mechanic") {
            const parsedOrderId = parseInt(Controlerorder.id);
            if (isNaN(parsedOrderId)) {console.error("Invalid ID format. ID must be a number.");}
            const findOrderIndex = MechanicOrders.findIndex((MechanicOrder) => MechanicOrder.MechanicOrderId === parsedOrderId && MechanicOrder.type === Controlerorder.type);
            if (findOrderIndex === -1) {console.error("Invalid ID format. ID must be a number.");}
            MechanicOrders[findOrderIndex] = {...MechanicOrders[findOrderIndex], ...Controlerorder.body};
            MechanicOrders[findOrderIndex].status = Controlerorder.body.status;
            console.log("Updated Mechanic Order:", MechanicOrders[findOrderIndex]);
            
        }
    
        return {message: "Order status updated successfully"}
    } catch (error) {
        console.error("Error updating order status:", error);
        return response.status(500).json({error: "Error updating order status"});
    }
},

async updateQuoteData (Controlerorder) {
    try {
        console.log("updateQuoteData called with params:", {id: Controlerorder.id, type: Controlerorder.type, body: Controlerorder.body});
        if (Controlerorder.type === "CarOwner") {
            const parsedOrderId = parseInt(Controlerorder.id);
            if (isNaN(parsedOrderId)) {console.error("Invalid ID format. ID must be a number.");}
            const findOrderIndex = CarOwnerOrders.findIndex((CarOwnerOrder) => CarOwnerOrder.CarOwnerOrderId === parsedOrderId && CarOwnerOrder.type === Controlerorder.type);
            console.log ("find order index is", findOrderIndex)
            console.log("Found Order Index and order details:", CarOwnerOrders[findOrderIndex]);
            if (findOrderIndex === -1) {console.error("Order not found or Invalid ID format. ID must be a number.");}
            CarOwnerOrders[findOrderIndex] = {...CarOwnerOrders[findOrderIndex], ...Controlerorder.body};
            console.log("Updated Car Owner Order Quote Data:", CarOwnerOrders[findOrderIndex]);
            CarOwnerOrders[findOrderIndex].status = 'quoted';
            return CarOwnerOrders[findOrderIndex];
        } else if (Controlerorder.type === "Mechanic") {
            const parsedOrderId = parseInt(Controlerorder.id);
            if (isNaN(parsedOrderId)) {console.error("Invalid ID format. ID must be a number.");}
            const findOrderIndex = MechanicOrders.findIndex((MechanicOrder) => MechanicOrder.MechanicOrderId === parsedOrderId && MechanicOrder.type === Controlerorder.type);
            MechanicOrders[findOrderIndex] = {...MechanicOrders[findOrderIndex], ...Controlerorder.body};
            console.log("Updated Mechanic Order Quote Data:", MechanicOrders[findOrderIndex]);
            MechanicOrders[findOrderIndex].status = 'quoted';
        }
        } catch (error) {
            console.error("Error updating quote data:", error);
        }
    },

    async assignOrderToAdmin (Controlerorder) {
    try {
        const parsedOrderId = parseInt(Controlerorder.id);
        if (isNaN(parsedOrderId)) {console.error("Invalid ID format. ID must be a number.");}
        const parserAdminId = parseInt(Controlerorder.adminId);
        if (isNaN(parserAdminId)) {console.error("Invalid Admin ID format. Admin ID must be a number.");}
        if (Controlerorder.type === "CarOwner") {
            
            const findOrderIndex = CarOwnerOrders.findIndex((CarOwnerOrder) => CarOwnerOrder.CarOwnerOrderId === parsedOrderId && CarOwnerOrder.type === Controlerorder.type);
            console.log("Found Order Index:", findOrderIndex);
            if (findOrderIndex === -1) {console.error("Invalid ID format. ID must be a number.");}
            CarOwnerOrders[findOrderIndex].adminId = Controlerorder.body.adminId;
            console.log("Updated Car Owner Order:", CarOwnerOrders[findOrderIndex]);
            return CarOwnerOrders[findOrderIndex];
        } else if (Controlerorder.type === "Mechanic") {
            const parsedOrderId = parseInt(Controlerorder.id);
            if (isNaN(parsedOrderId)) {console.error("Invalid ID format. ID must be a number.");}
            const findOrderIndex = MechanicOrders.findIndex((MechanicOrder) => MechanicOrder.MechanicOrderId === parsedOrderId && MechanicOrder.type === Controlerorder.type);
            if (findOrderIndex === -1) {console.error("Invalid ID format. ID must be a number.");}
            MechanicOrders[findOrderIndex].adminId = Controlerorder.body.adminId;
            console.log("Updated Mechanic Order:", MechanicOrders[findOrderIndex]);
            
        }
    
        return {message: "Order status updated successfully"}
    } catch (error) {
        console.error("Error updating order status:", error);
        return response.status(500).json({error: "Error updating order status"});
    }
},

async searchOrders (Controlerorder) {
try {
    if (Controlerorder.type && Controlerorder.searchItem && Controlerorder.filter) {
        console.log("search item found:", Controlerorder.type, Controlerorder.searchItem, Controlerorder.filter);
        console.log("CombinedOrders:")
            if (Controlerorder.type === 'CarOwner') {
                console.log("Searching in Car Owner orders:");
                const result = CarOwnerOrders.filter((orderA) => orderA[Controlerorder.filter] == Controlerorder.searchItem)
                //result = order.filter((orderi) => orderi[Controlerorder.type].includes(Controlerorder.searchItem))
                console.log("result is", result)
                if (result.length > 0) {
                console.log("Found matching orders:", result);
                return {message: "search completed", result};
                
               }
                 else {
                  console.log("No matching orders found.");
                  return {message: "No matching orders found."}}}
            else if (Controlerorder.type === 'Mechanic') {
                console.log("Searching in Mechanic orders:");
                const result = MechanicOrders.filter((orderi) => Object.values(orderi).includes(Controlerorder.searchItem))
                console.log("result is", result)
                if (result.length > 0) {
                console.log("Found matching orders:", result);
                return {message: "search completed", result};
            }
            else {
                console.log("No matching orders found.");
                return {message: "No matching orders found."}
    }
    }}}
 catch (error) {
   console.error("Error updating order status:", error);
}},
async getPartsStats () {
try {
    const totalOrder = CarOwnerOrders.length + MechanicOrders.length;
    for (const order of CombinedOrders) {
        console.log("order processing:", order)
        let orderLength = order.length;
        for (const user in order){ 
            console.log("user processing:", order[user])
        for (const statKey in status) {
            console.log("Checking order status:", order[user].status, "against statKey:", statKey)

            if (order[user].status == statKey){
            status[statKey].push(order[user]);
        }}
    }}
    const statusCounts = {"pendingcount": status.pending.length,
         "quotedcount": status.quoted.length, "approvedcount": status.approved.length,
          "shippedcount": status.shipped.length, "deliveredcount": status.delivered.length,
           "completedcount": status.completed.length, "cancelledcount": status.cancelled.length}
    let totalQuoteAmount = 0;
    let avgQuoteAmount = 0;
    let orderQuoteAmountCount;
    let priorityOrderCount;
    let highPriorityCount = 0;

    for (const order of CombinedOrders){
        for (const user in order){
        totalQuoteAmount += order[user].price;
        avgQuoteAmount = totalQuoteAmount / totalOrder;
    }}
    for (const order of CombinedOrders){
        for (const user in order){
            console.log("Checking priority for order:", order[user])
            if (order[user].priority === 'high'){
                highPriorityCount++;
            }
        }
    }
    return {message: "Stats fetched successfully", totalOrder, statusCounts, avgQuoteAmount, highPriorityCount};
} catch (error) {
    console.error("Error updating order status:", error);
    return response.status(500).json({error: "Error updating order status"});
}},

async createOrder (Controlerorder) {
    try {
        console.log("createOrder called with params:", {type: Controlerorder.type, body: Controlerorder.body});
        if (Controlerorder.type === "CarOwner") {
            const newOrder = new createOrder(Controlerorder.body);
            const savedOrder = await newOrder.save();
            return savedOrder;
        } else if (Controlerorder.type === "Mechanic") {
            const newOrder = new createOrder(Controlerorder.body);
            const savedOrder = await newOrder.save();
            return savedOrder;
        }
        } catch (error) {
            console.error("Error updating quote data:", error);
        }
    },
async createMechanicOrder (Controlerorder) {
    try {
        console.log("createCarOwnerOrder called with params:", {id: Controlerorder.id, type: Controlerorder.type, body: Controlerorder.body});
        if (Controlerorder.type === "CarOwner") {
            const parsedOrderId = parseInt(Controlerorder.id);
            if (isNaN(parsedOrderId)) {console.error("Invalid ID format. ID must be a number.");}
            const findOrderIndex = CarOwnerOrders.findIndex((CarOwnerOrder) => CarOwnerOrder.CarOwnerOrderId === parsedOrderId && CarOwnerOrder.type === Controlerorder.type);
            console.log ("find order index is", findOrderIndex)
            console.log("Found Order Index and order details:", CarOwnerOrders[findOrderIndex]);
            if (findOrderIndex === -1) {console.error("Order not found or Invalid ID format. ID must be a number.");}
            CarOwnerOrders[findOrderIndex] = {...CarOwnerOrders[findOrderIndex], ...Controlerorder.body};
            console.log("Updated Car Owner Order Quote Data:", CarOwnerOrders[findOrderIndex]);
            CarOwnerOrders[findOrderIndex].status = 'quoted';
            return CarOwnerOrders[findOrderIndex];
        } else if (Controlerorder.type === "Mechanic") {
            const parsedOrderId = parseInt(Controlerorder.id);
            if (isNaN(parsedOrderId)) {console.error("Invalid ID format. ID must be a number.");}
            const findOrderIndex = MechanicOrders.findIndex((MechanicOrder) => MechanicOrder.MechanicOrderId === parsedOrderId && MechanicOrder.type === Controlerorder.type);
            MechanicOrders[findOrderIndex] = {...MechanicOrders[findOrderIndex], ...Controlerorder.body};
            console.log("Updated Mechanic Order Quote Data:", MechanicOrders[findOrderIndex]);
            MechanicOrders[findOrderIndex].status = 'quoted';
        }
        } catch (error) {
            console.error("Error updating quote data:", error);
        }
    },
}