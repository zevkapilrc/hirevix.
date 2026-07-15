export interface UserProfile {
  name: string;
  email: string;
  location?: string;
  targetTitle?: string;
  role: "guest" | "member" | "admin";
  authed: boolean;
}
