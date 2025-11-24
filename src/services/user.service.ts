import { UserRepository } from "../repositories/user.repository";
import { CreateUserDto, UpdateUserDto } from "../dtos/user.dto";
import { User } from "../types/user.types";

const repo = new UserRepository();

export class UserService {
  getAll(): User[] {
    return repo.getAll();
  }

  getById(id: string): User | undefined {
    return repo.getById(id);
  }

  create(data: CreateUserDto): User {
    if (repo.getById(data.id)) throw new Error("User ID already exists");
    if (repo.findByEmail(data.email)) throw new Error("Email already exists");
    if (repo.findByUsername(data.username)) throw new Error("Username already exists");

    const newUser: User = {
      id: data.id,
      username: data.username,
      email: data.email,
      name: data.name,
      age: data.age || null,
    };

    return repo.create(newUser);
  }

  update(id: string, data: UpdateUserDto): User {
    const existing = repo.getById(id);
    if (!existing) throw new Error("User not found");

    if (repo.findByEmail(data.email) && repo.findByEmail(data.email)?.id !== id)
      throw new Error("Email already exists");

    if (repo.findByUsername(data.username) && repo.findByUsername(data.username)?.id !== id)
      throw new Error("Username already exists");

    const updated: User = {
      id,
      username: data.username,
      email: data.email,
      name: data.name,
      age: data.age ?? existing.age,
    };

    return repo.update(id, updated);
  }

  delete(id: string): void {
    const existing = repo.getById(id);
    if (!existing) throw new Error("User not found");

    repo.delete(id);
  }
}
