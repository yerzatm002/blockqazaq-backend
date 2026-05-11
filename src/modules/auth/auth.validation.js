const { z } = require("zod");

const registerSchema = z.object({
  fullName: z.string().min(2, "ФИО кемінде 2 таңбадан тұруы керек"),
  email: z.string().email("Email дұрыс емес"),
  password: z.string().min(6, "Құпиясөз кемінде 6 таңбадан тұруы керек"),
});

const loginSchema = z.object({
  email: z.string().email("Email дұрыс емес"),
  password: z.string().min(1, "Құпиясөз міндетті"),
});

module.exports = {
  registerSchema,
  loginSchema,
};