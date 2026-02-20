export const notFound = (req, res, next) => {
  res.status(404);
  next(new Error(`Route pas trouvee: ${req.originalUrl}`));
};

export const errorHandler = (err, req, res, next) => {
  let statusCode = res.statusCode && res.statusCode !== 200 ? res.statusCode : 500;

  if (err.name === 'ValidationError') {
    statusCode = 400;
  }

  if (err.name === 'CastError') {
    statusCode = 404;
  }

  res.status(statusCode).json({
    message: err.message || 'Bug serveur',
    stack: process.env.NODE_ENV === 'production' ? null : err.stack
  });
};
