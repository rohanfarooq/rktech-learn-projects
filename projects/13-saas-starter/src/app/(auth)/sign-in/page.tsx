import AuthForm from "@/components/AuthForm";
import { githubEnabled } from "@/lib/auth";

export default function SignInPage() {
  return <AuthForm mode="sign-in" github={githubEnabled} />;
}
