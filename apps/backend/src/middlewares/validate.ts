import type { RequestHandler } from 'express';
import type { ZodSchema } from 'zod';

type ValidateTarget = {
  body?: ZodSchema;
  query?: ZodSchema;
  params?: ZodSchema;
};

export function validate(target: ValidateTarget): RequestHandler {
  return (req, _res, next) => {
    if (target.body) req.body = target.body.parse(req.body);
    if (target.query) req.query = target.query.parse(req.query);
    if (target.params) req.params = target.params.parse(req.params);
    next();
  };
}

