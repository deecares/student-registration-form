const express = require("express");
const bodyParser = require("body-parser");
const app = express();
const PORT = 3000;

app.use(bodyParser.urlencoded({ extended: true }));

app.post("/register", (req, res) => {
  console.log("Form Submitted:");
  console.log(req.body);

  res.send("<h2>Registration Done!</h2><p>Check console for details</p>");
});

app.listen(PORT, () => {
  console.log("Server running at http://localhost:" + PORT);
});
