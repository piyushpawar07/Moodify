const express = require('express');
const path = require("path");
const cookieParser = require('cookie-parser');
const authRoutes = require('./routes/auth.routes');
const songRoutes = require('./routes/song.routes');
const cors = require('cors')

const app = express();

// Render sits behind a proxy; needed so secure cookies are set over HTTPS
app.set('trust proxy', 1);

// Extra allowed origins can be supplied as a comma-separated CLIENT_URL
const allowedOrigins = (process.env.CLIENT_URL || '')
    .split(',')
    .map(origin => origin.trim())
    .filter(Boolean);

// Any localhost port is allowed, so the Vite dev server works on 5173, 5174, ...
const localhostPattern = /^http:\/\/(localhost|127\.0\.0\.1):\d+$/;

app.use(express.json());
app.use(cookieParser());
app.use(cors({
    origin: (origin, callback) => {
        // No origin = same-origin request or non-browser client
        if (!origin || localhostPattern.test(origin) || allowedOrigins.includes(origin)) {
            return callback(null, true);
        }
        callback(null, false);
    },
    credentials : true
}))

app.use(express.static(path.join(__dirname, "../public")));

app.use('/api/auth',authRoutes);
app.use('/api/song',songRoutes);

// SPA fallback so refreshing /login, /app etc. serves the React app
app.get(/^\/(?!api\/).*/, (req, res) => {
    res.sendFile(path.join(__dirname, "../public/index.html"));
});

module.exports =  app;
