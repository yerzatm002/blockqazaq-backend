const { z } = require("zod");

const chatSchema = z.object({
  question: z.string().min(1, "Сұрақ бос болмауы керек"),
});

module.exports = {
  chatSchema,
};