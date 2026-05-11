const { z } = require("zod");

const submitQuizSchema = z.object({
  answers: z
    .array(
      z.object({
        questionId: z.string().min(1, "questionId міндетті"),
        answer: z.string().min(1, "answer міндетті"),
      })
    )
    .min(1, "Жауаптар бос болмауы керек"),
});

module.exports = {
  submitQuizSchema,
};