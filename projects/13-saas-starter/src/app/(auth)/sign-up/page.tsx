import AuthForm from "@/components/AuthForm";
import { githubEnabled } from "@/lib/auth";

export default function SignUpPage() {
  return <AuthForm mode="sign-up" github={githubEnabled} />;
}
