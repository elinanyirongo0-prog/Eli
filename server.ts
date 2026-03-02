import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // In-memory store for student progress and notifications
  // In a real app, this would be a database
  const studentProgress: Record<string, any> = {};
  const notifications: any[] = [];

  // API Routes
  app.get("/api/progress", (req, res) => {
    res.json(studentProgress);
  });

  app.get("/api/notifications", (req, res) => {
    res.json(notifications);
  });

  app.post("/api/notifications", (req, res) => {
    const notification = {
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
      ...req.body
    };
    notifications.push(notification);
    // Keep only last 50 notifications
    if (notifications.length > 50) notifications.shift();
    res.json(notification);
  });

  app.get("/api/progress/:email", (req, res) => {
    const { email } = req.params;
    
    // Special case for Teacher: allow login from any device
    if (email === 'andersonnyirenda27@gmail.com' && !studentProgress[email]) {
      // Auto-create teacher record if it doesn't exist
      studentProgress[email] = {
        user: {
          name: 'A.A Nyirenda',
          email: 'andersonnyirenda27@gmail.com',
          role: 'teacher',
          joinedAt: new Date().toISOString(),
          startedAt: new Date().toISOString()
        },
        completedLessons: [],
        completedAssignments: [],
        assignmentSubmissions: {},
        quizAttempts: {},
        gameHighScore: 0,
        dailyMinutes: {},
        typingMastery: {},
        lastActive: new Date().toISOString()
      };
    }

    if (studentProgress[email]) {
      res.json(studentProgress[email]);
    } else {
      res.status(404).json({ error: "Student not found" });
    }
  });

  app.post("/api/progress/:email", (req, res) => {
    const { email } = req.params;
    studentProgress[email] = req.body;
    res.json({ success: true });
  });

  app.get("/api/students", (req, res) => {
    const students = Object.values(studentProgress).map(p => p.user).filter(Boolean);
    res.json(students);
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Serve static files in production
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  app.delete("/api/progress", (req, res) => {
    // Clear the in-memory store
    Object.keys(studentProgress).forEach(key => delete studentProgress[key]);
    res.json({ success: true });
  });

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
