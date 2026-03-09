const express = require('express')
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use('/api/users', require('./routes/userRoutes'))

app.listen(PORT, ()=> {
    console.log(`Server is running at : ${PORT}`)
})