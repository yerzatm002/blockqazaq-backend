const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");

const authRoutes = require("./modules/auth/auth.routes");
const usersRoutes = require("./modules/users/users.routes");
const coursesRoutes = require("./modules/courses/courses.routes");
const lessonsRoutes = require("./modules/lessons/lessons.routes");
const quizzesRoutes = require("./modules/quizzes/quizzes.routes");
const progressRoutes = require("./modules/progress/progress.routes");
const certificatesRoutes = require("./modules/certificates/certificates.routes");
const chatbotRoutes = require("./modules/chatbot/chatbot.routes");
const hashRoutes = require("./modules/hash/hash.routes");
const errorMiddleware = require("./middlewares/error.middleware");

const app = express();

app.use(cors());
app.use(helmet());
app.use(morgan("dev"));
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "BlockQazaq Edu API working",
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/users", usersRoutes);
app.use("/api/modules", coursesRoutes);
app.use("/api/lessons", lessonsRoutes);
app.use("/api/quizzes", quizzesRoutes);
app.use("/api/progress", progressRoutes);
app.use("/api/certificates", certificatesRoutes);
app.use("/api/chat", chatbotRoutes);
app.use("/api/hash", hashRoutes);

app.use(errorMiddleware);

module.exports = app;