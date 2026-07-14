import {Users} from '../models/userModel.js';
import {Router} from "express"


// create object router
const userRoute = Router();




userRoute.get('/users', async (req, res)=>{
 
 const users = Users;

  return res.status(200).json({message: 'Users retrived successfully', data: users})
});


export default userRoute;
