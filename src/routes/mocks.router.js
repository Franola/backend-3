import { Router } from 'express';
import { generatePets } from '../utils/pet.mocking.js';
import { generateUsers } from '../utils/user.mocking.js';
import Pet from '../dao/models/pet.model.js';
import User from '../dao/models/user.model.js';

const router = Router();

router.get('/mockingpets', async (req, res) => {
    try {
        const { count } = req.query;
        const numPets = count ? parseInt(count) : 50;
        const pets = generatePets(numPets);
        
        res.json({
            status: 'success',
            payload: pets
        });
    } catch (error) {
        res.status(500).json({
            status: 'error',
            message: error.message
        });
    }
});

router.get('/mockingusers', async (req, res) => {
    try {
        const { count } = req.query;
        const numUsers = count ? parseInt(count) : 50;
        const users = await generateUsers(numUsers);
        
        res.json({
            status: 'success',
            payload: users
        });
    } catch (error) {
        res.status(500).json({
            status: 'error',
            message: error.message
        });
    }
});

router.post('/generateData', async (req, res) => {
    try {
        const { users, pets } = req.body;
        
        if (!users || !pets) {
            return res.status(400).json({
                status: 'error',
                message: 'Los parámetros "users" y "pets" son requeridos'
            });
        }
        
        if (isNaN(users) || isNaN(pets) || users < 0 || pets < 0) {
            return res.status(400).json({
                status: 'error',
                message: 'Los parámetros "users" y "pets" deben ser números positivos'
            });
        }
        
        const results = {
            users: {
                count: 0,
                inserted: []
            },
            pets: {
                count: 0,
                inserted: []
            }
        };
        
        if (users > 0) {
            const mockUsers = await generateUsers(parseInt(users));
            const insertedUsers = await User.insertMany(mockUsers);
            results.users.count = insertedUsers.length;
            results.users.inserted = insertedUsers.map(user => user._id);
        }
        
        if (pets > 0) {
            const mockPets = generatePets(parseInt(pets));
            const insertedPets = await Pet.insertMany(mockPets);
            results.pets.count = insertedPets.length;
            results.pets.inserted = insertedPets.map(pet => pet._id);
        }
        
        res.status(201).json({
            status: 'success',
            message: `Se insertaron ${results.users.count} usuarios y ${results.pets.count} mascotas en la base de datos`,
            payload: results
        });
        
    } catch (error) {
        res.status(500).json({
            status: 'error',
            message: error.message
        });
    }
});

export default router;