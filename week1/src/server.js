import express from 'express';
import {Users} from './models/user.js';

const app = express();
const port = 3000;





app.get('/users', (req, res)=>{
  res.send(Users)
})


app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});