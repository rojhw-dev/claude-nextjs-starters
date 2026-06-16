# 로그인 페이지 디자인 스펙

## 개요

shadcn/ui 기반의 클린 미니멀 로그인 페이지 구현. `/login` 라우트에 카드 형태의 중앙 정렬 폼을 제공하며, 헤더에 아이콘 기반 로그인 진입 버튼을 추가한다.

## 범위

- UI 전용 (실제 API 인증 연동 없음)
- 소셜 로그인 없음
- 이메일 + 비밀번호 폼

---

## 파일 구조

### 신규 생성
- `app/login/page.tsx` — `/login` 라우트 진입점 (Server Component)
- `components/login/login-form.tsx` — 폼 로직 ("use client")

### 수정
- `components/layout/header.tsx` — 우측 상단에 로그인 아이콘 버튼(`LogIn` lucide) 추가

### shadcn/ui 컴포넌트 설치
```bash
npx shadcn@latest add input card label form
```

---

## 레이아웃

```
[전체 화면 - min-h-screen flex items-center justify-center]
  └─ Card (max-w-md w-full mx-4 shadow-lg)
       ├─ CardHeader (text-center)
       │    ├─ KeyRound 아이콘 (lucide, 중앙, mb-2)
       │    ├─ CardTitle "로그인"
       │    └─ CardDescription "계정에 로그인하세요"
       ├─ CardContent (space-y-4)
       │    ├─ FormField: 이메일
       │    │    ├─ Label "이메일"
       │    │    ├─ Input type="email" placeholder="name@example.com"
       │    │    └─ 에러 메시지 (빨간 텍스트, text-sm)
       │    ├─ FormField: 비밀번호
       │    │    ├─ Label "비밀번호"
       │    │    ├─ Input type="password" + Eye/EyeOff 토글 버튼
       │    │    └─ 에러 메시지
       │    └─ Button "로그인하기" (w-full)
       └─ CardFooter (justify-center text-sm)
            └─ "계정이 없으신가요? [회원가입]" (Next.js Link)
```

---

## 컴포넌트 상세

### `components/login/login-form.tsx`
- `"use client"` 선언
- `react-hook-form` + zod 스키마로 유효성 검사
- zod 스키마:
  - `email`: 필수, 이메일 형식
  - `password`: 필수, 최소 8자
- 비밀번호 표시/숨기기: `useState`로 `showPassword` 관리
- 제출 핸들러: `console.log(data)` (UI only)

### `app/login/page.tsx`
- Server Component
- `LoginForm` 임포트 및 중앙 정렬 래퍼 렌더링

### 헤더 수정 (`components/layout/header.tsx`)
- 기존 ThemeToggle 옆에 `LogIn` 아이콘 버튼 추가
- `Button` variant="ghost" size="icon"
- Next.js `Link`로 `/login` 연결
- `aria-label="로그인"`

---

## 반응형

| 뷰포트 | 동작 |
|--------|------|
| 모바일 (< 768px) | 카드 양 옆 16px 패딩, 전체 너비에 가깝게 |
| 데스크탑 (≥ 768px) | 카드 고정 max-w-md (448px) |

---

## 유효성 검사 규칙

| 필드 | 규칙 | 에러 메시지 |
|------|------|------------|
| 이메일 | 필수, 이메일 형식 | "올바른 이메일을 입력해주세요" |
| 비밀번호 | 필수, 최소 8자 | "비밀번호는 8자 이상이어야 합니다" |

---

## 다크모드

기존 `globals.css` CSS 변수 자동 적용 — 별도 처리 없음.

---

## 검증 방법

1. `npm run dev` 실행
2. `http://localhost:3000` 접속 — 헤더 우측 상단 LogIn 아이콘 확인
3. 아이콘 클릭 → `/login` 이동 확인
4. 빈 폼 제출 → 에러 메시지 표시 확인
5. 잘못된 이메일 형식 → 에러 확인
6. 비밀번호 8자 미만 → 에러 확인
7. 비밀번호 Eye 토글 → 표시/숨기기 전환 확인
8. 모바일 뷰 (375px) — 레이아웃 확인
9. 다크모드 토글 — 색상 확인
