import { Schema } from "mongoose"
    // For CommonJS (Node.js environments)
    // For ES6 modules (modern JavaScript, often with transpilation or in specific environments like Next.js server components)
import mongoose from 'mongoose';
const createOrderSchema = new mongoose.Schema({
    order:{ type: mongoose.Schema.Types.String, 
        required: true,
        unique: false
    },
    type: { type: mongoose.Schema.Types.String, 
    required: true},
      id: { type: mongoose.Schema.Types.Number,
        required: true
    },
    role: { 
        type: mongoose.Schema.Types.String,
        enum: ["user", "admin"],
        default: "user"
    }
   ,
    status: { type: mongoose.Schema.Types.String, 
        default: "pending"
    },
    priority: { type: mongoose.Schema.Types.String, 
        default: "high"
    },
    price: { type: mongoose.Schema.Types.Number, 
        optional: true},
    Username:{ type: mongoose.Schema.Types.String},
    BusinessName:{ type: mongoose.Schema.Types.String},
    quantity: { type: mongoose.Schema.Types.Number,
        optional: true,
  
    adminId: { type: mongoose.Schema.Types.String,},
    adminNotes: { type: mongoose.Schema.Types.String, default: "hi checking"},
    vehicleDetails:{
        make:{type: mongoose.Schema.Types.String, default: "Toyota"},
        model:{type: mongoose.Schema.Types.String, default: "Camry"},
        year:{type: mongoose.Schema.Types.Number, default: 2020},
        vin:{type: mongoose.Schema.Types.String, default: "1HGCM82633A123"},
        optional: true
    },
     businessDetails:{
        BusinessName:{type: mongoose.Schema.Types.String, default: "AutoFix"},
        licenseNumber:{type: mongoose.Schema.Types.String, default: "LIC12345"},
        address:{type: mongoose.Schema.Types.String, default: "123 Main St, Cityville"},
        optional: true
    }
}})

export const createOrder = mongoose.model('CarOrder', createOrderSchema);

const MechanicOrderSchema = new mongoose.Schema({
    order:{ type: mongoose.Schema.Types.String, 
        required: true,
        unique: true
    },
    type: { type: mongoose.Schema.Types.String, 
    required: true},
    role: { 
        type: mongoose.Schema.Types.String,
        enum: ["user", "admin"],
        default: "user"
    },
    status: { type: mongoose.Schema.Types.String, 
        default: "pending"
    },
    priority: { type: mongoose.Schema.Types.String, 
        default: "high"
    },
    price: { type: mongoose.Schema.Types.Number, 
        optional: true},
    Username:{ type: mongoose.Schema.Types.String},
    BusinessName:{ type: mongoose.Schema.Types.String},
    quantity: { type: mongoose.Schema.Types.Number,
        optional: true,
    MechanicOrderId: { type: mongoose.Schema.Types.String,
        optional: true
    },
    adminId: { type: mongoose.Schema.Types.String,},
    adminNotes: { type: mongoose.Schema.Types.String, default: "hi checking"},
    businessDetails:{
        BusinessName:{type: mongoose.Schema.Types.String, default: "AutoFix"},
        licenseNumber:{type: mongoose.Schema.Types.String, default: "LIC12345"},
        address:{type: mongoose.Schema.Types.String, default: "123 Main St, Cityville"},
        optional: true
    }
}})

export const MechanicOrder = mongoose.model('MechanicOrder', MechanicOrderSchema);

const MechanicSchema = new mongoose.Schema({
    Username:{ type: mongoose.Schema.Types.String, 
        required: true,
        unique: true
    },
    role: { 
        type: mongoose.Schema.Types.String,
        enum: ["user", "admin"],
        default: "user"
    },
    Type: { type: mongoose.Schema.Types.String, 
    required: true},
    Password: { type: mongoose.Schema.Types.Number, 
        required: true},
    MechanicId: { type: mongoose.Schema.Types.String,
    }
})

export const Mechanic = mongoose.model('Mechanic', MechanicSchema);

const UserSchema = new mongoose.Schema({
    Username:{ type: mongoose.Schema.Types.String, 
        required: true,
        unique: true
    },
    role: { 
        type: mongoose.Schema.Types.String,
        enum: ["user", "admin"],
        default: "user"
    },
    Type: { type: mongoose.Schema.Types.String, 
    required: true},
    Password: { type: mongoose.Schema.Types.Number, 
        required: true},
    UserId: { type: mongoose.Schema.Types.String,
    }
})

export const User = mongoose.model('User', UserSchema);

