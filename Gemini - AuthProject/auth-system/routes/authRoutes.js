import express from 'express';
const router = express.Router();
import { check } from 'express-validator';
import * as authController from '../controllers/authController.js';

router.post('/register', [
    check('username', 'Username is required').not().isEmpty(),
    check('password', 'Password must be 6+ characters').isLength({ min: 6 })
], authController.register);

router.post('/login', authController.login);

export default router; // Change to export default