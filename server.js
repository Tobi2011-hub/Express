const express = require("express");
const path = require("path");
const app = express();
const PORT = 3000;

// Custom middleware: only allow Mon-Fri, 9:00 to 17:00
function workingHours(req, res, next) {
  const now = new Date();
  const day = now.getDay();   // 0 = Sunday, 6 = Saturday
  const hour = now.getHours();

  const isWeekday = day >= 1 && day <= 5;
  const isOpen = hour >= 9 && hour < 17;

  if (isWeekday && isOpen) {
    next();
  } else {
    res
      .status(503)
      .send(
        "<h1>We're closed</h1><p>Our site is available Monday to Friday, 9:00 to 17:00.</p>"
      );
  }
}

app.use(workingHours);                              // runs before every route
app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) =>
  res.sendFile(path.join(__dirname, "views", "home.html")));
app.get("/services", (req, res) =>
  res.sendFile(path.join(__dirname, "views", "services.html")));
app.get("/contact", (req, res) =>
  res.sendFile(path.join(__dirname, "views", "contact.html")));

app.listen(PORT, () => console.log(`Running at http://localhost:${PORT}`));