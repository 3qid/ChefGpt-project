require('dotenv').config(); // يجب أن يكون في أول سطر
const express = require('express')
const mongoose = require('mongoose') ; 
const authroutes = require('./routes/authroutes');
const chatRoutes = require('./routes/chatRoutes') ;
const cors = require('cors') ;
const path = require('path');
const User = require('./models/User');


 const Chat = require('./models/chat') ;
const app = express()
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use((req, res ,next) => { console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`); next();
});

const dbURI = process.env.MONGODB_URI 

const PORT = process.env.PORT || 3000; 

mongoose.connect(dbURI)
.then((result) => app.listen(PORT, () => console.log(`Server running on port ${PORT}`)))
.catch((err) => console.log(err)) ; 




// في ملف app.js (الباك إند)
app.use('/api/user', authroutes); // أضف المسار هنا

app.use('/api/chats', chatRoutes) ;

app.get('/h', (req, res) => {
 res.send('Hello World!')
})

app.use(express.static(path.join(__dirname, '..', 'frontend', 'dist')))

app.use((req, res) => {
 res.sendFile(path.join(__dirname, '..', 'frontend', 'dist', 'index.html'))
})