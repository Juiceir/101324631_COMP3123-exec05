//Lab 5
//Jaeden Salandanan 101324631

const express = require('express');
const app = express();
const path = require('path');
const userRouter = require('./routes/users');
const router = express.Router();

app.use(express.json());

app.use('/api/v1/user', userRouter);

router.get('/home', (req, res) => {
    res.sendFile(path.join(__dirname, 'home.html'));
});

app.use('/', router);

app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).send('Server Error');
});

app.listen(process.env.port || 8081);

console.log('Web Server is listening at port '+ (process.env.port || 8081));