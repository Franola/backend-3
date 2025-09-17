import { Router } from 'express';
import User from '../dao/models/user.model.js';

const router = Router();

router.get('/', async (req, res) => {
    try {
        const users = await User.find().populate('pets');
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

router.get('/:uid', async (req, res) => {
    try {
        const { uid } = req.params;
        const user = await User.findById(uid).populate('pets');
        
        if (!user) {
            return res.status(404).json({
                status: 'error',
                message: 'User not found'
            });
        }
        
        res.json({
            status: 'success',
            payload: user
        });
    } catch (error) {
        res.status(500).json({
            status: 'error',
            message: error.message
        });
    }
});

router.post('/', async (req, res) => {
    try {
        const userData = req.body;
        const newUser = new User(userData);
        await newUser.save();
        
        res.status(201).json({
            status: 'success',
            payload: newUser
        });
    } catch (error) {
        res.status(500).json({
            status: 'error',
            message: error.message
        });
    }
});

router.put('/:uid', async (req, res) => {
    try {
        const { uid } = req.params;
        const updateData = req.body;
        
        const updatedUser = await User.findByIdAndUpdate(uid, updateData, { new: true }).populate('pets');
        
        if (!updatedUser) {
            return res.status(404).json({
                status: 'error',
                message: 'User not found'
            });
        }
        
        res.json({
            status: 'success',
            payload: updatedUser
        });
    } catch (error) {
        res.status(500).json({
            status: 'error',
            message: error.message
        });
    }
});

router.delete('/:uid', async (req, res) => {
    try {
        const { uid } = req.params;
        const deletedUser = await User.findByIdAndDelete(uid);
        
        if (!deletedUser) {
            return res.status(404).json({
                status: 'error',
                message: 'User not found'
            });
        }
        
        res.json({
            status: 'success',
            message: 'User deleted successfully'
        });
    } catch (error) {
        res.status(500).json({
            status: 'error',
            message: error.message
        });
    }
});

export default router;