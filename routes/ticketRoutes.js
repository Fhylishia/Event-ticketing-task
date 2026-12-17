import express from "express";
const router = express.Router();

import {
  getTickets,
  getTicket,
  createTicket,
  updateTicket,
  deleteTicket
} from "../controllers/ticketsController";

router.get("/", getTickets);
router.get("/:id", getTicket);
router.post("/", createTicket);
router.put("/:id", updateTicket);
router.delete("/:id", deleteTicket);

export default router;