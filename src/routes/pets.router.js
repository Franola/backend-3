import { Router } from 'express';
import Pet from '../dao/models/pet.model.js';

const router = Router();

router.get('/', async (req, res) => {
    try {
        const pets = await Pet.find().populate('owner');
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

router.get('/:pid', async (req, res) => {
    try {
        const { pid } = req.params;
        const pet = await Pet.findById(pid).populate('owner');
        
        if (!pet) {
            return res.status(404).json({
                status: 'error',
                message: 'Pet not found'
            });
        }
        
        res.json({
            status: 'success',
            payload: pet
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
        const petData = req.body;
        const newPet = new Pet(petData);
        await newPet.save();
        
        res.status(201).json({
            status: 'success',
            payload: newPet
        });
    } catch (error) {
        res.status(500).json({
            status: 'error',
            message: error.message
        });
    }
});

router.put('/:pid', async (req, res) => {
    try {
        const { pid } = req.params;
        const updateData = req.body;
        
        const updatedPet = await Pet.findByIdAndUpdate(pid, updateData, { new: true }).populate('owner');
        
        if (!updatedPet) {
            return res.status(404).json({
                status: 'error',
                message: 'Pet not found'
            });
        }
        
        res.json({
            status: 'success',
            payload: updatedPet
        });
    } catch (error) {
        res.status(500).json({
            status: 'error',
            message: error.message
        });
    }
});

router.delete('/:pid', async (req, res) => {
    try {
        const { pid } = req.params;
        const deletedPet = await Pet.findByIdAndDelete(pid);
        
        if (!deletedPet) {
            return res.status(404).json({
                status: 'error',
                message: 'Pet not found'
            });
        }
        
        res.json({
            status: 'success',
            message: 'Pet deleted successfully'
        });
    } catch (error) {
        res.status(500).json({
            status: 'error',
            message: error.message
        });
    }
});

export default router;