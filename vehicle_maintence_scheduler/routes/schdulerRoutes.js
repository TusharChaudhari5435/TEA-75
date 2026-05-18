import {Router} from 'express';
import {getSchedulerData} from '../controllers/schedulerController.js';


const router = Router();

router.get('/scheduler', getSchedulerData);

export default router;
