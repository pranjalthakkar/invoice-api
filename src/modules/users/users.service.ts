import { Injectable } from "@nestjs/common";

@Injectable()
export class UsersService {
      private users = [
    { id: 1, name: 'Pranjal' },
    { id: 2, name: 'Test User' },
  ];

  findAll() {
    return this.users;
  }
}