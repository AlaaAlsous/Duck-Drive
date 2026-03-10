"use strict";

import express from "express";
import fs from "fs";
import multer from "multer";
import path from "path";
import { fileURLToPath } from "url";
import archiver from "archiver";
import session from "express-session";
import bcrypt from "bcrypt";
const app = express();
const port = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === "production";
const sessionSecret =
  process.env.SESSION_SECRET || "dev-session-secret-change-me";
const USERNAME_PATTERN = /^[A-Za-z0-9_-]{3,32}$/;
const MIN_PASSWORD_LENGTH = 6;

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distPath = path.join(__dirname, "..", "dist");
if (isProduction) {
  app.set("trust proxy", 1);
}
app.use(express.static(distPath));
app.use(express.json());
app.use(
  session({
    secret: sessionSecret,
    resave: false,
    saveUninitialized: false,
    cookie: {
      secure: isProduction,
      httpOnly: true,
      sameSite: "lax",
    },
  }),
);

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    try {
      const uploadPath = resolveUserPath(req, req.query.path || "");
      cb(null, uploadPath);
    } catch (err) {
      cb(err);
    }
  },
  filename: (req, file, cb) => {
    cb(null, file.originalname);
  },
});
const upload = multer({ storage });

app.get("/index.html", (req, res) => {
  res.redirect("/");
});

function formatSize(bytes) {
  if (bytes < 1024) return bytes + " B";
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(2) + " KB";
  if (bytes < 1024 * 1024 * 1024)
    return (bytes / (1024 * 1024)).toFixed(2) + " MB";
  return (bytes / (1024 * 1024 * 1024)).toFixed(2) + " GB";
}

function authMiddleware(req, res, next) {
  if (req.session.userId) {
    next();
  } else {
    res.status(401).json({ error: "Unauthorized" });
  }
}

function resolveUserPath(req, relativePath = "") {
  const baseFolder = path.resolve(`./server/files/${req.session.userId}`);
  const target = path.resolve(path.join(baseFolder, relativePath));
  const relativeToBase = path.relative(baseFolder, target);
  if (relativeToBase.startsWith("..") || path.isAbsolute(relativeToBase)) {
    throw new Error("Invalid path");
  }
  return target;
}

function isInvalidPathError(error) {
  return error && error.message === "Invalid path";
}

function getValidatedCredentials(body) {
  const username =
    typeof body?.username === "string" ? body.username.trim() : "";
  const password = typeof body?.password === "string" ? body.password : "";

  if (!username || !password) {
    return { error: "Username and password are required" };
  }

  if (!USERNAME_PATTERN.test(username)) {
    return {
      error:
        "Username must be 3-32 chars and only contain letters, numbers, underscore or dash",
    };
  }

  if (password.length < MIN_PASSWORD_LENGTH) {
    return {
      error: `Password must be at least ${MIN_PASSWORD_LENGTH} characters`,
    };
  }

  return { username, password };
}

function getSafePathSegment(value, label) {
  const trimmed = typeof value === "string" ? value.trim() : "";
  if (!trimmed) {
    throw new Error(`${label} is required`);
  }
  if (trimmed.includes("/") || trimmed.includes("\\")) {
    throw new Error(`${label} contains invalid characters`);
  }
  if (trimmed === "." || trimmed === "..") {
    throw new Error(`${label} is invalid`);
  }
  if (path.basename(trimmed) !== trimmed) {
    throw new Error(`${label} is invalid`);
  }
  return trimmed;
}

function normalizeClientRelativePath(value) {
  const rawValue = typeof value === "string" ? value : "";
  const normalized = path.posix
    .normalize(rawValue.replace(/\\/g, "/"))
    .replace(/^\.\//, "");

  if (!normalized || normalized === ".") {
    throw new Error("Invalid path");
  }
  if (normalized.startsWith("../") || normalized === "..") {
    throw new Error("Invalid path");
  }
  if (path.posix.isAbsolute(normalized)) {
    throw new Error("Invalid path");
  }

  return normalized;
}

app.post("/api/register", async (req, res) => {
  try {
    const credentials = getValidatedCredentials(req.body);
    if (credentials.error) {
      return res.status(400).json({ error: credentials.error });
    }

    const { username, password } = credentials;
    const usersData = await fs.promises.readFile(
      "./server/users.json",
      "utf-8",
    );
    const users = JSON.parse(usersData);

    if (users.find((user) => user.username === username)) {
      return res.status(400).json({ error: "Username already exists" });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    users.push({ username, password: hashedPassword });
    await fs.promises.writeFile(
      "./server/users.json",
      JSON.stringify(users, null, 2),
    );
    await fs.promises.mkdir(`./server/files/${username}`, { recursive: true });
    res.json({ message: "User registered successfully" });
  } catch (error) {
    res.status(500).json({ error: "Register failed" });
  }
});
app.post("/api/login", async (req, res) => {
  try {
    const credentials = getValidatedCredentials(req.body);
    if (credentials.error) {
      return res.status(400).json({ error: credentials.error });
    }

    const { username, password } = credentials;
    const usersData = await fs.promises.readFile(
      "./server/users.json",
      "utf-8",
    );
    const users = JSON.parse(usersData);
    const user = users.find((user) => user.username === username);
    if (!user) {
      return res.status(400).json({ error: "Invalid username or password" });
    }
    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) {
      return res.status(400).json({ error: "Invalid username or password" });
    }
    req.session.userId = username;
    res.json({ message: "Login successful" });
  } catch (error) {
    res.status(500).json({ error: "Login failed" });
  }
});
app.post("/api/logout", (req, res) => {
  req.session.destroy();
  res.json({ message: "Logout successful" });
});
app.get("/api/auth/status", (req, res) => {
  if (req.session.userId) {
    res.json({ authenticated: true, username: req.session.userId });
  } else {
    res.json({ authenticated: false });
  }
});

app.get("/api/files", authMiddleware, async (req, res) => {
  try {
    const userFolder = resolveUserPath(req, req.query.path || "");
    const items = await fs.promises.readdir(userFolder);
    const itemList = await Promise.all(
      items.map(async (itemName) => {
        const itemPath = path.join(userFolder, itemName);
        const stats = await fs.promises.stat(itemPath);
        const isDirectory = stats.isDirectory();
        const fileDate = new Date(stats.ctime);
        const currentDate = new Date();
        const isCurrentDate =
          fileDate.getFullYear() === currentDate.getFullYear() &&
          fileDate.getMonth() === currentDate.getMonth() &&
          fileDate.getDate() === currentDate.getDate();
        let size;
        if (isDirectory) {
          const folderSize = await getFolderSize(itemPath);
          size = formatSize(folderSize);
        } else {
          size = formatSize(stats.size);
        }

        return {
          name: itemName,
          size: size,
          editDate: isCurrentDate
            ? stats.ctime.toLocaleTimeString("sv-SE")
            : stats.ctime.toLocaleDateString("sv-SE"),
          type: isDirectory
            ? "folder"
            : itemName.split(".").pop().toLowerCase(),
          isFolder: isDirectory,
        };
      }),
    );

    res.json(itemList);
  } catch (error) {
    if (isInvalidPathError(error)) {
      return res.status(400).json({ error: "Invalid path" });
    }
    res.status(500).json({ error: "Internal server error" });
  }
});

app.get("/api/files/:filename", authMiddleware, async (req, res) => {
  try {
    const filename = path.basename(req.params.filename);
    const relative = path.join(req.query.path || "", filename);
    const filepath = resolveUserPath(req, relative);

    if (!fs.existsSync(filepath)) {
      return res.status(404).json({ error: "File not found" });
    }

    const stats = await fs.promises.stat(filepath);

    if (stats.isDirectory()) {
      res.setHeader("Content-Type", "application/zip");
      res.setHeader(
        "Content-Disposition",
        `attachment; filename="${filename}.zip"`,
      );

      const archive = archiver("zip", { zlib: { level: 9 } });

      archive.on("error", (err) => {
        res.status(500).json({ error: "Failed to create zip" });
      });

      archive.pipe(res);
      archive.directory(filepath, filename);
      await archive.finalize();
    } else {
      res.sendFile(filepath);
    }
  } catch (error) {
    if (isInvalidPathError(error)) {
      return res.status(400).json({ error: "Invalid path" });
    }
    res.status(500).json({ error: "Internal server error" });
  }
});

app.post("/api/upload", authMiddleware, upload.single("file"), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: "No file uploaded" });
  }

  res.json({
    message: "File uploaded successfully",
    filename: req.file.filename,
  });
});

app.post(
  "/api/upload-folder",
  authMiddleware,
  upload.array("files"),
  async (req, res) => {
    try {
      let paths = req.body.path;
      const files = Array.isArray(req.files) ? req.files : [];

      if (!files.length) {
        return res.status(400).json({ error: "No files uploaded" });
      }

      if (!Array.isArray(paths)) {
        paths = [paths];
      }

      for (let i = 0; i < files.length; i++) {
        const basePath =
          typeof req.query.path === "string" ? req.query.path : "";
        const relativePathRaw = paths[i] || files[i].originalname;
        const safeRelativePath = normalizeClientRelativePath(relativePathRaw);
        const combinedPath = basePath
          ? path.posix.join(basePath, safeRelativePath)
          : safeRelativePath;
        const targetPath = resolveUserPath(req, combinedPath);
        const targetDir = path.dirname(targetPath);

        if (!fs.existsSync(targetDir)) {
          await fs.promises.mkdir(targetDir, { recursive: true });
        }
        await fs.promises.rename(files[i].path, targetPath);
      }

      res.json({ message: "Folder uploaded successfully" });
    } catch (error) {
      if (isInvalidPathError(error)) {
        return res.status(400).json({ error: "Invalid path" });
      }
      console.error("Error uploading folder:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  },
);

app.post("/api/folders", authMiddleware, async (req, res) => {
  try {
    const folderName = getSafePathSegment(req.body.name, "Folder name");
    const relativeFolderPath = req.query.path
      ? path.join(req.query.path, folderName)
      : folderName;
    const folderPath = resolveUserPath(req, relativeFolderPath);

    if (fs.existsSync(folderPath)) {
      return res.status(409).json({ error: "Folder already exists" });
    }

    await fs.promises.mkdir(folderPath);
    res.json({ message: "Folder created successfully", name: folderName });
  } catch (error) {
    if (isInvalidPathError(error) || /Folder name/.test(error.message)) {
      return res.status(400).json({ error: error.message });
    }
    res.status(500).json({ error: "Internal server error" });
  }
});

app.put("/api/files/:filename", authMiddleware, async (req, res) => {
  try {
    const oldFileName = path.basename(req.params.filename);
    const newFileNameInput = getSafePathSegment(
      req.body.newName,
      "New file name",
    );
    const userFolder = resolveUserPath(req, req.query.path || "");
    const extension = path.extname(oldFileName);
    const newFileName = newFileNameInput.endsWith(extension)
      ? newFileNameInput
      : newFileNameInput + extension;
    const oldFilePath = path.join(userFolder, oldFileName);
    const newFilePath = path.join(userFolder, newFileName);
    if (!fs.existsSync(oldFilePath)) {
      return res.status(404).json({ error: "File not found" });
    }
    if (fs.existsSync(newFilePath)) {
      return res.status(409).json({ error: "File already exists" });
    }

    await fs.promises.rename(oldFilePath, newFilePath);
    res.json({
      message: "File renamed",
      oldName: oldFileName,
      newName: newFileName,
    });
  } catch (error) {
    if (isInvalidPathError(error) || /New file name/.test(error.message)) {
      return res.status(400).json({ error: error.message });
    }
    res.status(500).json({ error: "Server error" });
  }
});

app.delete("/api/files/:filename", authMiddleware, async (req, res) => {
  try {
    const filename = path.basename(req.params.filename);
    const userFolder = resolveUserPath(req, req.query.path || "");
    const filepath = path.join(userFolder, filename);
    if (!fs.existsSync(filepath)) {
      return res.status(404).json({ error: "File not found" });
    }
    const stats = await fs.promises.stat(filepath);
    if (stats.isDirectory()) {
      await fs.promises.rm(filepath, { recursive: true, force: true });
    } else {
      await fs.promises.unlink(filepath);
    }
    res.json({ message: "File or folder deleted successfully" });
  } catch (error) {
    if (isInvalidPathError(error)) {
      return res.status(400).json({ error: "Invalid path" });
    }
    res.status(500).json({ error: "Internal server error" });
  }
});

async function getFolderSize(folderPath) {
  let size = 0;
  const files = await fs.promises.readdir(folderPath);

  for (const file of files) {
    const filePath = path.join(folderPath, file);
    const stats = await fs.promises.stat(filePath);

    if (stats.isDirectory()) {
      size += await getFolderSize(filePath);
    } else {
      size += stats.size;
    }
  }

  return size;
}

app.listen(port, () => {
  console.log(`http://localhost:${port}`);
});
