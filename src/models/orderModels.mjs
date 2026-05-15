class MechanicOrder { 
    constructor(order, Username, BusinessName,
        Type, price, quantity, MechanicOrder)
   {this.order=order;
    this.Username = Username; 
    this.BusinessName = BusinessName;
    this.Type = Type;
    this.price = price; 
    this.quantity = quantity; 
    this.MechanicOrderId = MechanicOrderId}}


let orders= [
    new MechanicOrder(
    orders = "TYRES",
    Username = "Victor", 
    BusinessName = "Victor's Auto Shop", 
    Type = "Mechanic", 
    price = 150,
    quantity = 2, 
    MechanicOrderId = "MO001"
    ),

     new CarOwnerOrder(
    orders = "TYRES",
    Username = "Michael", 
    BusinessName = "Michael's Auto Shop", 
    Type = "Car Owner", 
    price = 150,
    quantity = 2, 
    CarOwnerOrderId = "CO002"
     )
]

let nextMechanicOrderId = 3;
let nextCarOwnerOrderId = 3;
export default {
    findAll() {
        return orders;
    },

    findById(id, Type) {
        if (Type === "Car Owner"){
            return orders.find(order => order.CarOwnerOrderId === parseInt(id));
        } else if (Type === "Mechanic"){
            return orders.find(order => order.MechanicOrderId === parseInt(id));
        }
    },

    createMechanic(orderDataMechanic) {
        const newMechanicOrder = new MechanicOrder(
            orderDataMechanic.order,
            orderDataMechanic.Username,
            orderDataMechanic.BusinessName,
            orderDataMechanic.Type,
            orderDataMechanic.price,
            orderDataMechanic.quantity,
            `MO${nextMechanicOrderId++}`
        );
        orders.push(newMechanicOrder);
        return newMechanicOrder;
    },

    createCarOwner(orderDataCarOwner) {
        const newCarOwnerOrder = new CarOwnerOrder(
            orderDataCarOwner.order,
            orderDataCarOwner.Username,
            orderDataCarOwner.BusinessName,
            orderDataCarOwner.Type,
            orderDataCarOwner.price,
            orderDataCarOwner.quantity,
            `CO${nextCarOwnerOrderId++}`
        );
        orders.push(newCarOwnerOrder);
        return newCarOwnerOrder;
    }
}