import { Request, Response } from "express";
import { UserService } from "../services/user.service";

const service = new UserService();

export class UserController {
  getAll(req: Request, res: Response) {
    return res.json(service.getAll());
  }

  getById(req: Request, res: Response) {
    try {
      const user = service.getById(req.params.id);
      if (!user) return res.status(404).json({ error: "User not found" });
      res.json(user);
    } catch (err) {
      res.status(400).json({ error: String(err) });
    }
  }

  create(req: Request, res: Response) {
    try {
      const user = service.create(req.body);
      res.status(201).json(user);
    } catch (err) {
      res.status(400).json({ error: String(err) });
    }
  }

  update(req: Request, res: Response) {
    try {
      const user = service.update(req.params.id, req.body);
      res.json(user);
    } catch (err) {
      res.status(400).json({ error: String(err) });
    }
  }

  delete(req: Request, res: Response) {
    try {
      service.delete(req.params.id);
      res.status(204).send();
    } catch (err) {
      res.status(400).json({ error: String(err) });
    }
  }
}
