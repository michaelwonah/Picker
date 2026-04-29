const mongoose = require('mongoose');

mongoose.connect(process.env.MONGODB_URI2).then(()=>{
    console.log('Database is connected');
})
.catch((error)=>{
    console.log('Unable to connect to database', error.message);
})