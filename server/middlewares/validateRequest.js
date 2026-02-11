const validateRequest = (schema) => (req, res, next) => {
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ success: false, message: parsed.error.issues[0]?.message || 'Validation error' });
  }
  req.body = parsed.data;
  next();
};

module.exports = validateRequest;
