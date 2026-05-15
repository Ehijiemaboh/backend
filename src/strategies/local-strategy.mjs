import passport from "passport";
import { Strategy } from "passport-local";
import {CarOwnerOrder, MechanicOrder} from '../mongoose/schemas/ValidationSchemas.mjs';
import { User, Mechanic, CarOwnerDatabase, MechanicDatabase } from "../constants.mjs";
import bcrypt from "bcrypt";


passport.serializeUser((user, done) => {
  // Determine if it's a User or Admin based on a unique field
  let type = user.position === 1 ? 'CarOwner' : 'Mechanic'; 
  
  // Store both the ID and the type in the session
  done(null, { id: user.id, type }); 
});

// Deserialize: Use type to determine model
passport.deserializeUser((id, done) => {
    console.log("Deserializing user:", id);
    try {
    if (id.type === 'CarOwner') {
    const findOrder = CarOwnerDatabase.find((order) => order.CarOwnerOrderId === id);
    if (!findOrder) throw new Error('Order not found');
    done(null, findOrder);
    } else {
    const findMechanic = MechanicDatabase.find((mechanic) => mechanic.MechanicOrderId === id);
    if (!findMechanic) throw new Error('Mechanic not found');
    done(null, findMechanic);
    }} catch (err) {
        done(err, null);
    }
});

export const passportUse = passport.use(
    new Strategy({ usernameField: 'Username', passwordField: 'Password' }, async (username, password, done) => {
        console.log("Local strategy invoked");
        console.log(`username: ${username}, password: ${password}`);
       
        try {
            const finduser = User.find((user) => user.Username === username);
            if (!finduser) return done(null, false, { message: 'Incorrect username.' });
            const isMatch = await bcrypt.compare(password, finduser.Password);
            if (!isMatch) return done(null, false, { message: 'Incorrect password.' });
            done(null, { id: finduser.id, type: finduser.type });
        } catch (err) {
            done(err);
        }
    }));

