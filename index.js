const express = require("express");
require("dotenv").config();

const app = express();
const PORT = 3000;

// Basic Auth middleware
// Why browsers do this automatically
//Basic Auth is part of the HTTP standard, not a framework feature.
function basicAuth(req, res, next) {
  const authHeader = req.headers["authorization"];

  if (!authHeader) {
    res.setHeader("WWW-Authenticate", 'Basic realm="Secure Area"');
    return res.status(401).send("Authentication required");
  }

  const encoded = authHeader.split(" ")[1];
  const decoded = Buffer.from(encoded, "base64").toString();
  const [username, password] = decoded.split(":");

  //   console.log("username:", username, username.length);
  //   console.log(
  //     "env USERNAME:",
  //     process.env.APP_USERNAME,
  //     process.env.APP_USERNAME.length
  //   );

  if (
    username.trim() === process.env.APP_USERNAME.trim() &&
    password.trim() === process.env.APP_PASSWORD.trim()
  ) {
    next();
  } else {
    return res.status(401).send("Invalid credentials");
  }
}

// Public route
app.get("/", (req, res) => {
  res.send("Hello from CI/CD!");
});

// Protected route
app.get("/secret", basicAuth, (req, res) => {
  res.send(process.env.SECRET_MESSAGE);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
