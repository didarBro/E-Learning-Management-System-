import z from "zod";

export const register=z.object({
 firstName: z.string().min(2, "Name must be at least 2 characters"),
 lastName: z.string().min(2, "Name must be at least 2 characters"),
 email: z.string().email("Invalid email"),
 password: z.string().min(8, "Password must be at least 8 characters"),
 confirmPassword: z.string().min(8, "Confirm Password must be at least 8 characters"),
 role: z.enum(['STUDENT', 'INSTRUCTOR']).default('STUDENT')
}).refine((data) => data.password === data.confirmPassword, {
 message: "Passwords do not match",
 path: ["confirmPassword"]
}).refine((data) => /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{6,}$/.test(data.password), {
  message: "Password must include uppercase, lowercase, number & special character",
  path: ["password"], 
  
  
})

export type RegisterInput = z.infer<typeof register>;
export type RegisterFormData = z.infer<typeof register>;