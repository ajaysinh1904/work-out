export type RegisterRequest = {
  email: string;
  password: string;
};

export type RegisterData = unknown;

export type VerifyOtpRequest = {
  email: string;
  otp: string;
};

export type VerifyOtpData = unknown;

export type ResendOtpRequest = {
  email: string;
  password?: string;
};

export type ResendOtpData = unknown;

export type LoginRequest = {
  email: string;
  password: string;
};

export type LoginData = {
  token: string;
};
