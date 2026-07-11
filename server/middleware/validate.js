/**
 * Zod validation middleware factory.
 * Validates request body, query, or params against a Zod schema.
 */
export function validate(schema, source = 'body') {
  return (req, res, next) => {
    try {
      const data = schema.parse(req[source]);
      req[source] = data; // Replace with parsed (and transformed) data
      next();
    } catch (error) {
      error.name = 'ZodError';
      next(error);
    }
  };
}
