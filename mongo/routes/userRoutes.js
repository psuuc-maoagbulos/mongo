const express = require('express');
const router = express.Router();
const User = require('../models/User');

router.get('/new', (req, res) => {
    res.render('newUser');
});

router.post('/', async (req, res) => {
    try {
        await User.create(req.body);
        res.redirect('/users');
    } catch (err) {
        res.send(err.message);
    }
});

router.get('/', async (req, res) => {
    try {
        const users = await User.find();
        res.render('users', { users });
    } catch (err) {
        res.send(err.message);
    }
});

router.get('/:id', async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        res.render('user', { user });
    } catch (err) {
        res.send(err.message);
    }
});

module.exports = router;
