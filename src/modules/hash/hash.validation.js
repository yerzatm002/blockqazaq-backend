const { z } = require("zod");

const generateHashSchema = z.object({
  text: z.string().min(1, "Мәтін бос болмауы керек"),
});

module.exports = {
  generateHashSchema,
};