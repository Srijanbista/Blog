export type AuthUser = {
  id: string;
  name: string;
  email: string;
};

export type AuthCredentials = {
  email: string;
  password: string;
};

export type RegisterInput = AuthCredentials & {
  name: string;
};

export type AuthResponse = {
  user: AuthUser;
  token: string;
};

