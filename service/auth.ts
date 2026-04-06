import { apiFetch } from "@/lib/http";
import type {
  LoginRequest,
  LoginData,
  RegisterRequest,
  RegisterData,
  ResendOtpRequest,
  ResendOtpData,
  VerifyOtpRequest,
  VerifyOtpData,
} from "@/types/auth";

export const register = async (payload: RegisterRequest) => {
  return apiFetch<RegisterData>("/auth/register", {
    method: "POST",
    json: payload,
  });
};

export const verifyOtp = async (payload: VerifyOtpRequest) => {
  return apiFetch<VerifyOtpData>("/auth/verify-otp", {
    method: "POST",
    json: payload,
  });
};

export const resendOtp = async (payload: ResendOtpRequest) => {
  return apiFetch<ResendOtpData>("/auth/resend-otp", {
    method: "POST",
    json: payload,
  });
};

export const login = async (payload: LoginRequest) => {
  return apiFetch<LoginData>("/auth/login", {
    method: "POST",
    json: payload,
  });
};
