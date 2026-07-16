import express from 'express';
import {
  getCars, getCarById, createCar, updateCar, deleteCar, getMyListings,
} from '../controllers/carController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// NOTE: "/mine/listings" must be declared before "/:id" so Express doesn't
// try to treat "mine" as an :id param.
router.get('/mine/listings', protect, getMyListings);

router.route('/')
  .get(getCars)
  .post(protect, createCar);

router.route('/:id')
  .get(getCarById)
  .put(protect, updateCar)
  .delete(protect, deleteCar);

export default router;
