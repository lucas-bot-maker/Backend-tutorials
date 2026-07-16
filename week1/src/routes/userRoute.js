import {Users} from '../models/userModel.js';
import {Router} from "express"


// create object router
const userRoute = Router();




userRoute.get('/', async (req, res)=>{
 
 const users = Users;

  return res.status(200).json({message: 'Users retrived successfully', data: users})
});


export default userRoute;
