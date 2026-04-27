const { z } = require('zod') // zodni import qilib oldim

const appointmentSchema = z.object({
  body: z.object({
    name: z
      .string()
      .trim()
      .min(3, `Must be at least 3 characters`)
      .max(30, `Must be at least 30 character!`),
    service: z
      .string()
      .trim()
      .min(3, `Must be at least 3 characters`)
      .max(30, `Must be at least 30 character!`),
    date: z.number(`Date must be Number`).int().nonnegative(),
    duration: z.coerce
      .number()
      .int()
      .nonnegative()
      .max(100, `Must be at least 100`),
    status: z
    .enum(['approved', 'pending', 'rejected']).default('pending')
  }),
});


module.exports = { appointmentSchema };