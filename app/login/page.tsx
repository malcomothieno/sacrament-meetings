import type { Metadata } from "next";
import LoginForm from "@/components/LoginForm";

export const metadata: Metadata = {
  title: "Sign In",
  description: "Sign in to manage sacrament meeting agendas and ward programs.",
};

export default function LoginPage() {
  return <LoginForm />;
}
