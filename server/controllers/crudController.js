const asyncHandler = require('../utils/asyncHandler');
const { sendResponse } = require('../utils/apiResponse');

const createCrudController = (Model, options = {}) => {
  const searchFields = options.searchFields || [];

  return {
    create: asyncHandler(async (req, res) => {
      const item = await Model.create(req.body);
      return sendResponse(res, { statusCode: 201, message: 'Created successfully', data: item });
    }),
    getAll: asyncHandler(async (req, res) => {
      const page = Number(req.query.page || 1);
      const limit = Number(req.query.limit || 20);
      const query = req.query.query;
      const filter = query && searchFields.length
        ? { $or: searchFields.map((field) => ({ [field]: { $regex: query, $options: 'i' } })) }
        : {};
      const [items, total] = await Promise.all([
        Model.find(filter).skip((page - 1) * limit).limit(limit).sort({ createdAt: -1 }),
        Model.countDocuments(filter)
      ]);
      return sendResponse(res, { data: { items, pagination: { page, limit, total } } });
    }),
    getOne: asyncHandler(async (req, res) => {
      const item = await Model.findById(req.params.id);
      if (!item) return sendResponse(res, { statusCode: 404, success: false, message: 'Not found' });
      return sendResponse(res, { data: item });
    }),
    update: asyncHandler(async (req, res) => {
      const item = await Model.findByIdAndUpdate(req.params.id, req.body, { new: true });
      if (!item) return sendResponse(res, { statusCode: 404, success: false, message: 'Not found' });
      return sendResponse(res, { message: 'Updated', data: item });
    }),
    remove: asyncHandler(async (req, res) => {
      const item = await Model.findByIdAndDelete(req.params.id);
      if (!item) return sendResponse(res, { statusCode: 404, success: false, message: 'Not found' });
      return sendResponse(res, { message: 'Deleted' });
    })
  };
};

module.exports = createCrudController;
