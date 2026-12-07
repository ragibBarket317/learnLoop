export class AppError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

export const badRequest = (message: string) => new AppError(400, message);
export const unauthorized = (message = "আবার লগ ইন করতে হবে।") => new AppError(401, message);
export const notFound = (message = "খুঁজে পাওয়া গেল না।") => new AppError(404, message);
export const conflict = (message: string) => new AppError(409, message);
