const express = require('express');
const path = require("path");
const cookieParser = require('cookie-parser');
const authRoutes = require('./routes/auth.routes');
const songRoutes = require('./routes/song.routes');
const cors = require('cors')

const app = express();
app.use(express.json());
app.use(cookieParser());
app.use(cors({
    origin:"http://localhost:5173",
    credentials : true
}))

app.use(express.static(path.join(__dirname, "../public")));

app.use('/api/auth',authRoutes);    
app.use('/api/song',songRoutes);



module.exports =  app;