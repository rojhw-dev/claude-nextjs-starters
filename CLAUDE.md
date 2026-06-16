@AGENTS.md

## 프로젝트 개요

claude-nextjs-starters — Next.js 16 + React 19 + Tailwind CSS 4 기반 스타터킷

| 분야 | 기술 |
|------|------|
| Framework | Next.js 16.2.9 (App Router) |
| Language | TypeScript 5 (strict mode) |
| Styling | Tailwind CSS 4 + shadcn/ui (radix-nova) |
| UI Primitives | Radix UI |
| Icons | lucide-react |
| Theme | next-themes (다크 모드) |
| Class Utils | clsx + tailwind-merge via `cn()` |

## 디렉토리 구조

```
app/              # App Router 페이지 및 레이아웃
components/
  layout/         # Header, Footer, ThemeToggle
  ui/             # shadcn/ui 컴포넌트 (Button, Sheet 등)
lib/
  utils.ts        # cn() 유틸리티
providers/
  theme-provider.tsx  # next-themes 래퍼
```

## 개발 명령어

```bash
npm run dev    # 개발 서버 (http://localhost:3000)
npm run build  # 프로덕션 빌드
npm run lint   # ESLint 실행
npx shadcn@latest add [component]  # shadcn 컴포넌트 추가
```

## 코드 패턴

### className 병합
항상 `cn()` 사용 (`lib/utils.ts`):
```ts
import { cn } from "@/lib/utils"
className={cn("base-class", condition && "conditional-class", className)}
```

### 컴포넌트 variant (CVA 패턴)
`class-variance-authority` 사용 — `components/ui/button.tsx` 참고

### Import Alias
모든 import는 `@/` 절대 경로 사용:
```ts
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
```

### 클라이언트/서버 컴포넌트
- 인터랙션 필요 시 파일 상단에 `"use client"` 선언
- 기본은 서버 컴포넌트

## shadcn/ui 컴포넌트 추가

```bash
npx shadcn@latest add [component-name]
```

`components.json` 설정:
- Style: `radix-nova` (기존 default/new-york와 다름)
- RSC 활성화
- Base color: neutral
