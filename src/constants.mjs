import express from "express";

export const CarOwnerOrders = [
    {order:"bunnet",type:"CarOwner", status:"pending", priority:"high", price:100,quantity:1,CarOwnerOrderId:1
    ,adminId:"admin002", role:"user", Password:"pass458"
        ,adminNotes:"hi checking", vehicleDetails:{make:"Toyota", model:"Camry", year:2020, vin:"1HGCM82633A123"}},
    {order:"mirror",type:"CarOwner", status:"pending", priority:"high", price:100,quantity:1,CarOwnerOrderId:2
    ,adminId:"admin003", role:"user", Password:"pass458"
        ,adminNotes:"hi checking", vehicleDetails:{make:"Toyota", model:"Camry", year:2020, vin:"1HGCM82633A123"}},
    
     {order:"Hedlight",type:"CarOwner",status:"completed", priority:"high", price:100,quantity:1,CarOwnerOrderId:3,
        adminId:"admin001", role:"user", Password:"pass458"
        ,adminNotes:"hi checking", vehicleDetails:{make:"Toyota", model:"Camry", year:2020, vin:"1HGCM82633A123",
        }
     }  
]

export const MechanicOrders = [{order:"bunnet",type:"Mechanic",status:"completed", priority:"high", price:100,quantity:1,MechanicOrderId:1,
    adminId:"admin001", role:"user", Password:"pass458",
    adminNotes:"hi checking", businessDetails:{businessName:"AutoFix", licenseNumber:"LIC12345", address:"123 Main St, Cityville"}},
    {order:"mirror",type:"Mechanic",status:"completed", priority:"high", price:100,quantity:1,MechanicOrderId:2,
    adminId:"admin001",role:"user", Password:"pass458",
     adminNotes:"hi checking", businessDetails:{businessName:"AutoFix", licenseNumber:"LIC12345", address:"123 Main St, Cityville"}},
    {order:"Hedlight",type:"Mechanic", status:"completed", priority:"high",price:100,quantity:1,MechanicOrderId:3,
    adminId:"admin001",role:"admin", Password:"pass458",
     adminNotes:"hi checking", businessDetails:{businessName:"AutoFix", licenseNumber:"LIC12345", address:"123 Main St, Cityville"}}
]

export const User = [{Username:"User1", type:"individual", Password:"pass123", UserId:1},
    {Username:"User2", type:"business",role:"admin", UserId:2}]


export const Mechanic = [{Username:"mechanic1", type:"individual", Password:"pass123", MechanicId:1},
    {Username:"mechanic2", type:"vendor",role:"user", Password:"pass458", MechanicId:2}
]

