const express = require('express');
const fs = require('fs');
const path = require('path');
const routerUser = express.Router();

routerUser.get('/profile', (req, res, next) => {
    fs.readFile(path.join(__dirname, '..', 'user.json'), 'utf8', (err, data) => {
        if (err) {
            return next(err);
        }
        res.json(JSON.parse(data));
    });
});

routerUser.post('/login', (req, res, next) => {
    const { username, password } = req.body;

    fs.readFile(path.join(__dirname, '..', 'user.json'), 'utf8', (err, data) => {
        if (err) {
            return next(err);
        }

        const user = JSON.parse(data);

        if (username !== user.username) {
            return res.json({ status: false, message: 'Username is invalid!' });
        }

        if (password !== user.password) {
            return res.json({ status: false, message: 'This password is invalid!' });
        }

        res.json({ status: true, message: 'This user is valid' });
    });
});

routerUser.get('/logout', (req, res) => {
    const username = req.query.username;
    if (!username) {
        return res.status(400).send('<b>Username is required to logout.</b>');
    }
    res.send(`<b>${username} successfully logged out.</b>`);
});

module.exports = routerUser;