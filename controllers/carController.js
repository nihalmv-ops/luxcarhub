import Car from '../models/Car.js';

const SORT_OPTIONS = {
  newest: { createdAt: -1 },
  price_asc: { price: 1 },
  price_desc: { price: -1 },
  mileage_asc: { mileage: 1 },
};

// @route  GET /api/cars
// @access Public
// Supports: ?search=&make=&minPrice=&maxPrice=&sort=&limit=&page=
export const getCars = async (req, res, next) => {
  try {
    const { search, make, minPrice, maxPrice, sort, limit, page } = req.query;

    const query = {};
    if (search) {
      query.$or = [
        { make: { $regex: search, $options: 'i' } },
        { model: { $regex: search, $options: 'i' } },
      ];
    }
    if (make) query.make = { $regex: make, $options: 'i' };
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }

    const pageSize = Math.min(Number(limit) || 24, 50);
    const currentPage = Number(page) || 1;

    const [cars, total] = await Promise.all([
      Car.find(query)
        .sort(SORT_OPTIONS[sort] || SORT_OPTIONS.newest)
        .skip((currentPage - 1) * pageSize)
        .limit(pageSize)
        .populate('seller', 'name email'),
      Car.countDocuments(query),
    ]);

    res.json({ cars, total, page: currentPage, pages: Math.ceil(total / pageSize) });
  } catch (err) {
    next(err);
  }
};

// @route  GET /api/cars/mine/listings
// @access Private
// NOTE: registered before "/:id" in routes so "mine" isn't parsed as an id
export const getMyListings = async (req, res, next) => {
  try {
    const cars = await Car.find({ seller: req.user._id }).sort({ createdAt: -1 });
    res.json(cars);
  } catch (err) {
    next(err);
  }
};

// @route  GET /api/cars/:id
// @access Public
export const getCarById = async (req, res, next) => {
  try {
    const car = await Car.findById(req.params.id).populate('seller', 'name email');
    if (!car) return res.status(404).json({ message: 'Listing not found.' });
    res.json(car);
  } catch (err) {
    next(err);
  }
};

// @route  POST /api/cars
// @access Private
export const createCar = async (req, res, next) => {
  try {
    const car = await Car.create({ ...req.body, seller: req.user._id });
    res.status(201).json(car);
  } catch (err) {
    next(err);
  }
};

// @route  PUT /api/cars/:id
// @access Private (owner only)
export const updateCar = async (req, res, next) => {
  try {
    const car = await Car.findById(req.params.id);
    if (!car) return res.status(404).json({ message: 'Listing not found.' });
    if (car.seller.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'You can only edit your own listings.' });
    }

    Object.assign(car, req.body);
    await car.save();
    res.json(car);
  } catch (err) {
    next(err);
  }
};

// @route  DELETE /api/cars/:id
// @access Private (owner only)
export const deleteCar = async (req, res, next) => {
  try {
    const car = await Car.findById(req.params.id);
    if (!car) return res.status(404).json({ message: 'Listing not found.' });
    if (car.seller.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'You can only delete your own listings.' });
    }

    await car.deleteOne();
    res.json({ message: 'Listing deleted.' });
  } catch (err) {
    next(err);
  }
};
