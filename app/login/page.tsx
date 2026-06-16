import { LoginForm } from "@/components/login/login-form"

export const metadata = {
  title: "로그인",
  description: "계정에 로그인하세요",
}

export default function LoginPage() {
  return (
    <main className="min-h-[calc(100svh-3.5rem)] flex items-center justify-center py-8">
      <LoginForm />
    </main>
  )
}
