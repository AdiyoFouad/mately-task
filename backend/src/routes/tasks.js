const express = require('express');
const router = express.Router();
const Task = require('../models/Task');

router.get('/', async (req, res) => {

    try {
        const after = req.query.after ? new Date(req.query.after) : new Date(0);

        const tasks = await Task.find({ createdAt: { $gt: after } }).sort({ createdAt: -1 }).limit(20);

        res.json(tasks);

    } catch (error) {
        //console.error(error);
        res.status(500).json({ error: error.message });
    }
});

router.post('/simulate', async (req, res) => {
    try {
        const promises = [];
        for (let i = 0; i < 10; i++) {
            promises.push(
                new Promise(async (resolve) => {
                    await new Promise(r => setTimeout(r, i * 5000));
                    const task = Task.create({
                        title: `Task simulé n°${i + 1} du ${Date.now().toLocaleString('fr-FR')}`,
                        status: ['todo', 'in_progress', 'done'][Math.floor(Math.random() * 3)]
                    });
                    resolve(task);
                })
            );
        }
        await Promise.all(promises);
        res.status(201).json({ message: 'Tasks simulés créés avec succès' });
    } catch (error) {
        //console.error(error);
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;