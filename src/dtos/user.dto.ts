export interface CreateUserDto {
  id: string;
  username: string;
  email: string;
  name: string;
  age?: number;
}

export interface UpdateUserDto {
  username: string;
  email: string;
  name: string;
  age?: number;
}
