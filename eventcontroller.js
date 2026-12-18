const db = require("../data/db.json");

let events = [...db.events];

exports.getEvents = (req, res) => {
  res.status(200).json(events);
};

exports.getEvent = (req, res) => {
  const event = events.find(
    (e) => e.id === parseInt(req.params.id)
  );

  if (!event) {
    return res.status(404).json({
      message: "Event not found"
    });
  }

  res.status(200).json(event);
};

exports.createEvent = (req, res) => {
  const { title, venue, date, price, capacity } = req.body;

  if (!title || !venue || !date || !price || !capacity) {
    return res.status(400).json({
      message: "All fields required"
    });
  }

  const newEvent = {
    id: events.length + 1,
    title,
    venue,
    date,
    price,
    capacity
  };

  events.push(newEvent);

  res.status(201).json(newEvent);
};