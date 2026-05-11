require('dotenv').config()
require('./config/database')
const express = require ('express')
const swaggerUi = require('swagger-ui-express')
const PORT = process.env.PORT

userRouter = require('./routes/userRouter')
const orderRouter = require('./routes/orderRouter')
const paymentRouter = require('./routes/paymentRouter')

const expressSession = require('express-session')
const {passport} = require('./middlewares/passport')
const swagger = require('./documentation')

//  const { Order } = require('@getbrevo/brevo')
const app = express()
app.use(express.json())

app.use(expressSession({
  secret:'michael',
  resave:true,
  saveUninitialized:true
}))
app.use(passport.initialize())
app.use(passport.session())
app.use('/apisDocs', swaggerUi.serve, swaggerUi.setup(swagger))

app.use(userRouter)
app.use(orderRouter)
app.use(paymentRouter)

const mongoose = require("mongoose");
mongoose
  .connect(process.env.MONGODB_URI2)
  .then(() => {
    console.log("Connected to Database");

    app.listen(PORT,()=>{
    console.log(`server is running on PORT,${PORT}`)
}) 
  })
  .catch((error) => {
    console.log("Unable to connect:", error.message);
  });


