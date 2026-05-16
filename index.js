const express = require('express');
const app = express();
require('dotenv').config()
const PORT = 5000 || process.env(PORT)

app.get('/',(req, res)=>{
    res.send({Hi: 'There'})
})

app.listen(PORT, console.log(`App Listening on PORT: ${PORT}`))