const express = require("express");
const cors = require("cors");

const usersRoutes = require("./routes/usersRoutes");
const eventsRoutes = require("./routes/eventsRoutes");
const ticketsRoutes = require("./routes/ticketsRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/users", usersRoutes);
app.use("/api/events", eventsRoutes);
app.use("/api/tickets", ticketsRoutes);

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});