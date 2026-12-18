const db = require("../data/db.json");

let tickets = [...db.tickets];

const users = db.users;
const events = db.events;

exports.getTickets = (req, res) => {
  res.status(200).json(tickets);
};

exports.getTicket = (req, res) => {
  const ticket = tickets.find(
    (t) => t.id === parseInt(req.params.id)
  );

  if (!ticket) {
    return res.status(404).json({
      message: "Ticket not found"
    });
  }

  res.status(200).json(ticket);
};

exports.createTicket = (req, res) => {
  const {
    userId,
    eventId,
    quantity,
    status
  } = req.body;

  const userExists = users.find(
    (u) => u.id === userId
  );

  const eventExists = events.find(
    (e) => e.id === eventId
  );

  if (!userExists || !eventExists) {
    return res.status(400).json({
      message: "Invalid userId or eventId"
    });
  }

  const bookedTickets = tickets
    .filter(
      (t) =>
        t.eventId === eventId &&
        t.status === "booked"
    )
    .reduce(
      (sum, t) => sum + t.quantity,
      0
    );

  if (
    bookedTickets + quantity >
    eventExists.capacity
  ) {
    return res.status(400).json({
      message: "Capacity exceeded"
    });
  }

  const newTicket = {
    id: tickets.length + 1,
    userId,
    eventId,
    quantity,
    status
  };

  tickets.push(newTicket);

  res.status(201).json(newTicket);
};

exports.updateTicket = (req, res) => {
  const ticket = tickets.find(
    (t) => t.id === parseInt(req.params.id)
  );

  if (!ticket) {
    return res.status(404).json({
      message: "Ticket not found"
    });
  }

  Object.assign(ticket, req.body);

  res.status(200).json(ticket);
};

exports.deleteTicket = (req, res) => {
  tickets = tickets.filter(
    (t) => t.id !== parseInt(req.params.id)
  );

  res.status(200).json({
    message: "Ticket deleted"
  });
};