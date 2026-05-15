import {CarOwnerOrders, MechanicOrders} from '../constants.mjs';

export const resolveIndexByOrderId_Type= (request, response, next)=>{
    try {
    const {body, id, type} = request;
    const parsedOrderId = parseInt(request.params.id);
    console.log("Parsed Order ID:", parsedOrderId, "Type:", type);
    if (isNaN(parsedOrderId)) return response.status(400).json({error:"Invalid orderId parameter"});
    const parseType = String(type);
    if (!parseType) return response.status(400).json({error:"Invalid Type parameter"});
    if (parseType === "CarOwner") {
    const findOrderIndex = CarOwnerOrders.findIndex((CarOwnerOrder) => CarOwnerOrder.CarOwnerOrderId === parsedOrderId && CarOwnerOrder.type === parseType);
    console.log("Found Order Index:", findOrderIndex);
    if (findOrderIndex === -1) return response.status(404).json({error:"Order not found"});
    next();
    request.findOrderIndex = findOrderIndex;
    } else if (parseType === "Mechanic") {
    const findOrderIndex = MechanicOrders.findIndex((MechanicOrder) => MechanicOrder.MechanicOrderId === parsedOrderId && MechanicOrder.type === parseType);
        if (findOrderIndex === -1) return response.status(404).json({error:"Order not found"});
    console.log("Found Order Index:", findOrderIndex);
    request.findOrderIndex = findOrderIndex;
     next();
    }
} catch (error) {
    console.error("Error in resolveIndexByOrderId_Type middleware:", error);
}
}