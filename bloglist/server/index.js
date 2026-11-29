require("dotenv").config();
const cors = require("cors");
const express = require("express");
const mongoose = require("mongoose");
const path = require("path");
const crypto = require("crypto");
const User = require("./models/user");
const Blog = require("./models/blog");
const Session = require("./models/session");

const isTest = process.env.NODE_ENV === "test";

const connectToDatabase = async () => {
  const { MONGODB_URI, MONGODB_NAME } = process.env;
  if (!MONGODB_URI || !MONGODB_NAME) {
    throw new Error("MONGODB_URI and MONGODB_NAME must be set in server/.env");
  };
  // tests wipe the database, so they always use a separate "<name>_test" database
  await mongoose.connect(MONGODB_URI, {
    dbName: isTest ? `${MONGODB_NAME}_test` : MONGODB_NAME,
  });
};

const hashPassword = (password, salt) =>
  crypto.scryptSync(password, salt, 32).toString("hex");

const buildUser = ({ username, name, password }) => {
  const salt = crypto.randomBytes(16).toString("hex");
  return { username, name, salt, passwordHash: hashPassword(password, salt) };
};

const passwordMatches = (user, password) => {
  const expected = Buffer.from(user.passwordHash, "hex");
  const actual = Buffer.from(hashPassword(password, user.salt), "hex");
  return crypto.timingSafeEqual(expected, actual);
};

const randomLikes = () => Math.floor(Math.random() * 50) + 1;

// the first start of an empty (non-test) database gets a demo user
// together with two example blogs that already have likes and comments
const seedDemoData = async () => {
  if (isTest || (await User.countDocuments()) > 0) {
    return;
  };

  const user = await User.create(
    buildUser({ username: "testuser", name: "Test User", password: "password123" }),
  );

  await Blog.insertMany([
    {
      title: "If it hurts, do it more often",
      author: "Jez Humble",
      url: "https://martinfowler.com/bliki/FrequencyReducesDifficulty.html",
      likes: randomLikes(),
      user: user._id,
      comments: [
        { text: "Great reminder to deploy small and often.", author: user._id },
        { text: "Works for backups and releases alike.", author: user._id },
      ],
    },
    {
      title: "Premature optimization is the root of all evil",
      author: "Donald Knuth",
      url: "http://wiki.c2.com/?PrematureOptimization",
      likes: randomLikes(),
      user: user._id,
      comments: [
        { text: "Measure first, then optimize.", author: user._id },
        {
          text: "A classic quote that is often misunderstood.",
          author: user._id,
        },
      ],
    },
  ]);
};

const withRelations = (query) =>
  query
    .populate("user", "username name")
    .populate("comments.author", "username name");

const loadBlog = async (id) =>
  mongoose.isValidObjectId(id) ? withRelations(Blog.findById(id)) : null;

const publicUser = (user) =>
  user ? { username: user.username, name: user.name } : null;

// a blog as returned by the API: the owner and comment authors are expanded
const publicBlog = (blog) => ({
  id: blog.id,
  title: blog.title,
  author: blog.author,
  url: blog.url,
  likes: blog.likes,
  user: publicUser(blog.user),
  comments: blog.comments.map((comment) => ({
    text: comment.text,
    createdAt: comment.createdAt,
    author: publicUser(comment.author),
  })),
});

// id of the user that owns the bearer token, or null
const getAuthUserId = async (req) => {
  const token = (req.get("authorization") || "").replace(/^Bearer /, "");
  if (!token) {
    return null;
  };
  const session = await Session.findOne({ token });
  return session ? session.user : null;
};

const app = express();

app.use(cors({
  origin: "*",
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
}));

app.use(express.json());

if (isTest) {
  app.post("/api/testing/reset", async (req, res) => {
    await Promise.all([
      Blog.deleteMany({}),
      User.deleteMany({}),
      Session.deleteMany({}),
    ]);
    res.status(204).end();
  });
};

app.post("/api/users", async (req, res) => {
  const { username, name, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ error: "username and password are required" });
  };
  if (await User.exists({ username })) {
    return res.status(400).json({ error: "username must be unique" });
  };
  const user = await User.create(
    buildUser({ username, name: name || username, password }),
  );
  res.status(201).json(publicUser(user));
});

app.get("/api/users", async (req, res) => {
  const [users, counts] = await Promise.all([
    User.find(),
    Blog.aggregate([{ $group: { _id: "$user", count: { $sum: 1 } } }]),
  ]);
  const blogCounts = new Map(counts.map((c) => [String(c._id), c.count]));
  res.json(
    users.map((user) => ({
      ...publicUser(user),
      blogs: blogCounts.get(String(user._id)) || 0,
    })),
  );
});

app.get("/api/users/:username", async (req, res) => {
  const user = await User.findOne({ username: req.params.username });
  if (!user) {
    return res.status(404).json({ error: "user not found" });
  };
  const blogs = await withRelations(Blog.find({ user: user._id }));
  res.json({ ...publicUser(user), blogs: blogs.map(publicBlog) });
});

app.post("/api/login", async (req, res) => {
  const { username, password } = req.body;
  const user = username ? await User.findOne({ username }) : null;
  if (!user || !password || !passwordMatches(user, password)) {
    return res.status(401).json({ error: "invalid username or password" });
  };
  const token = crypto.randomUUID();
  await Session.create({ token, user: user._id });
  res.json({ token, username: user.username, name: user.name });
});

app.get("/api/blogs", async (req, res) => {
  const blogs = await withRelations(Blog.find());
  res.json(blogs.map(publicBlog));
});

app.post("/api/blogs", async (req, res) => {
  const userId = await getAuthUserId(req);
  if (!userId) {
    return res.status(401).json({ error: "token missing or invalid" });
  };
  const { title, author, url } = req.body;
  if (!title || !url) {
    return res.status(400).json({ error: "title and url are required" });
  };
  const saved = await Blog.create({ title, author, url, user: userId });
  res.status(201).json(publicBlog(await loadBlog(saved.id)));
});

app.post("/api/blogs/:id/comments", async (req, res) => {
  const blog = await loadBlog(req.params.id);
  if (!blog) {
    return res.status(404).json({ error: "blog not found" });
  };
  const { comment } = req.body;
  if (!comment) {
    return res.status(400).json({ error: "comment is required" });
  };
  // the author is optional: anonymous comments are still accepted
  blog.comments.push({ text: comment, author: await getAuthUserId(req) });
  await blog.save();
  res.status(201).json(publicBlog(await loadBlog(blog.id)));
});

app.put("/api/blogs/:id", async (req, res) => {
  const blog = await loadBlog(req.params.id);
  if (!blog) {
    return res.status(404).json({ error: "blog not found" });
  };
  for (const field of ["title", "author", "url", "likes"]) {
    if (req.body[field] !== undefined) {
      blog[field] = req.body[field];
    };
  };
  await blog.save();
  res.json(publicBlog(await loadBlog(blog.id)));
});

app.delete("/api/blogs/:id", async (req, res) => {
  const blog = mongoose.isValidObjectId(req.params.id)
    ? await Blog.findByIdAndDelete(req.params.id)
    : null;
  if (!blog) {
    return res.status(404).json({ error: "blog not found" });
  };
  res.status(204).end();
});

app.get("/api/ping", (req, res) => {
  res.json({ message: "pong", time: new Date().toISOString() });
});

// serve the built Vite frontend in production
if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "../client/dist")));
  app.get("/*splat", (req, res) => {
    res.sendFile(path.join(__dirname, "../client/dist/index.html"));
  });
};

app.use((error, req, res, next) => {
  if (error.name === "ValidationError") {
    return res.status(400).json({ error: error.message });
  };
  console.error(error);
  res.status(500).json({ error: "internal server error" });
});

const PORT = process.env.PORT || 3001;

const start = async () => {
  await connectToDatabase();
  await seedDemoData();
  app.listen(PORT, () => console.log(`server running on port ${PORT}`));
};

start().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
