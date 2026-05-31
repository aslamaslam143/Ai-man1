// const express = require('express');
// const cors = require('cors');
// const mongoose = require('mongoose');
// require('dotenv').config();

// const claimsRouter = require('./routes/claims');

// const app = express();

// app.use(cors({ origin: ['http://localhost:5173', 'http://localhost:3000'] }));
// app.use(express.json({ limit: '10mb' }));
// app.use(express.urlencoded({ extended: true }));

// const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/aiman';

// mongoose
//   .connect(MONGO_URI)
//   .then(() => console.log('✅ MongoDB connected successfully'))
//   .catch((err) => console.error('❌ MongoDB connection error:', err));

// app.use('/api/claims', claimsRouter);

// app.get('/api/health', (req, res) => {
//   res.json({
//     status: 'OK',
//     message: 'AIMan Knowledge Commons API v1.0',
//     timestamp: new Date(),
//   });
// });

// app.use((err, req, res, next) => {
//   console.error(err.stack);
//   res.status(500).json({ error: 'Internal server error' });
// });

// app.use((req, res) => {
//   res.status(404).json({ error: 'Route not found' });
// });

// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => {
//   console.log(`🚀 AIMan server running on http://localhost:${PORT}`);
// });


// const express = require('express');
// const cors = require('cors');
// const mongoose = require('mongoose');
// require('dotenv').config();

// const claimsRouter = require('./routes/claims');

// const app = express();

// app.use(cors());
// app.use(express.json());

// const MONGO_URI = process.env.MONGO_URI;

// mongoose
//     .connect(MONGO_URI)
//     .then(() => console.log('MongoDB connected'))
//     .catch((err) => console.error(err));

// app.get('/', (req, res) => {
//     res.json({
//         success: true,
//         message: 'AIMan Backend Running'
//     });
// });

// app.get('/api/health', (req, res) => {
//     res.json({
//         status: 'OK'
//     });
// });

// app.use('/api/claims', claimsRouter);

// app.use((req, res) => {
//     res.status(404).json({
//         error: 'Route not found'
//     });
// });


const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

const claimsRouter = require('./routes/claims');

const app = express();

/* =========================
   MIDDLEWARE
========================= */

app.use(
    cors({
        origin: true,
        credentials: true
    })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/* =========================
   DATABASE CONNECTION
========================= */

const MONGO_URI = process.env.MONGO_URI;

if (!MONGO_URI) {
    console.error('❌ MONGO_URI is missing');
}

mongoose
    .connect(MONGO_URI)
    .then(() => {
        console.log('✅ MongoDB Connected');
    })
    .catch((err) => {
        console.error('❌ MongoDB Connection Error:', err);
    });

/* =========================
   ROOT ROUTE
========================= */

app.get('/', (req, res) => {
    res.json({
        success: true,
        message: 'AIMan Backend Running'
    });
});

/* =========================
   HEALTH CHECK
========================= */

app.get('/api/health', (req, res) => {
    res.json({
        status: 'OK',
        mongodb: mongoose.connection.readyState === 1 ?
            'Connected' : 'Disconnected'
    });
});

/* =========================
   API ROUTES
========================= */

app.use('/api/claims', claimsRouter);

/* =========================
   404 HANDLER
========================= */

app.use((req, res) => {
    res.status(404).json({
        error: 'Route not found'
    });
});

/* =========================
   GLOBAL ERROR HANDLER
========================= */

app.use((err, req, res, next) => {
    console.error('Server Error:', err);

    res.status(500).json({
        error: err.message || 'Internal Server Error'
    });
});

/* =========================
   LOCAL DEVELOPMENT
========================= */

if (process.env.NODE_ENV !== 'production') {
    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
        console.log(`🚀 Server running on port ${PORT}`);
    });
}



module.exports = app;