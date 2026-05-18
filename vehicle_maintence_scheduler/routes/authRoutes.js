import {Router} from 'express';
import {authenticateUser} from '../controllers/authController.js';
import {registerUser} from '../controllers/registerController.js';

const router = Router();

router.post('/register', registerUser);
router.post('/authenticate', authenticateUser);

export default router;