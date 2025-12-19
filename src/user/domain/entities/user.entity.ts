import { UserId } from '../value-objects/user-id.vo';
import { Email } from '../value-objects/email.vo';

export class User {
  constructor(
    private readonly id: UserId,
    private email: Email,
    private name: string,
    private readonly createdAt: Date,
    private updatedAt: Date,
  ) {}

  static create(email: string, name: string): User {
    return new User(
      new UserId(),
      new Email(email),
      name,
      new Date(),
      new Date(),
    );
  }

  getId(): UserId {
    return this.id;
  }

  getNames(): string {
    return this.name;
  }

  getEmail(): Email {
    return this.email;
  }

  getCreatedAt(): Date {
    return this.createdAt;
  }

  getUpdatedAt(): Date {
    return this.updatedAt;
  }

  updateName(name: string) {
    if (!name || !(name.trim().length > 2)) {
      throw new Error('Name must be at least 2 characters long');
    }

    this.name = name;
    this.updatedAt = new Date();
  }

  updateEmail(email: string) {
    this.email = new Email(email);
    this.updatedAt = new Date();
  }

  getAccountAge(): number {
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - this.createdAt.getTime());
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  }
}
