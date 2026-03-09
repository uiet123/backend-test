export type LoginResponse = {
  service: string;
  message: string;
  data: {
    id: string;
    email: string;
    password: string;
    createdAt: Date;
  }[];
};
