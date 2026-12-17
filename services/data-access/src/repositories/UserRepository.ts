import { UserModel } from "../models/User";
import { Skill } from "../../../domain/entities";

export interface IUserRepository {
  findByEmail(email: string): Promise<any | null>;
  create(userData: any): Promise<any>;
}

export class UserRepository implements IUserRepository {
  async findByEmail(email: string): Promise<any | null> {
    return (UserModel as any).findOne({ email }).exec();
  }

  async create(userData: any): Promise<any> {
    const user = new (UserModel as any)(userData);
    return user.save();
  }
}
