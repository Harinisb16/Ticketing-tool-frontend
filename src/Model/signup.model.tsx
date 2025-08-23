// types/User.ts
export interface Signup {
  id?: number; // optional, since it's auto-increment
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dob: string; // keep as string (yyyy-mm-dd) for form handling
  gender: "Male" | "Female" | "Other";
  photo?: File | null; // UI will use File type for uploads
  password: string;
}
