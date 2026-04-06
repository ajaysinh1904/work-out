export type ApiResponse<T> = {
  status: boolean | number | string;
  message: string;
  data: T;
};
