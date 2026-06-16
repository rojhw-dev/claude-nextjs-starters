export default function Home() {
  return (
    <section className="flex flex-col items-center justify-center min-h-[calc(100vh-8rem)] text-center px-4">
      <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
        스타터킷에 오신 것을 환영합니다
      </h1>
      <p className="mt-4 text-muted-foreground max-w-md text-lg">
        Next.js 15 · TypeScript · Tailwind CSS · shadcn/ui 기반 범용 스타터
      </p>
    </section>
  )
}
