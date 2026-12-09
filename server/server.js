import express from "express";
import dotenv from "dotenv";
dotenv.config();

// port
const port = process.env.PORT;

const myServer = express();

myServer.use(express.json())

myServer.get('/', (req, res) => {
  res.send('api is running')
})
myServer.listen(port, () => {
  console.log(`server is running on port ${port}`)
})