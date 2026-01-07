import { Router } from 'express';
import {
  createShipment,
  getShipments
} from '../controllers/shipmentController';

const router = Router();

router.post('/', createShipment);
router.get('/', getShipments);

export default router;