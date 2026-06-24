# receipt

MYZ Studio 기업 홈페이지 + B2B SaaS 관리자 CMS (Next.js 15)

## 로컬 개발

```bash
npm install
npm run dev
```

http://localhost:3000

## GitHub Pages

- **URL:** https://richosj.github.io/receipt/
- `main` 브랜치에 push할 때마다 GitHub Actions가 자동 빌드·배포합니다.

### 최초 1회 (GitHub 저장소 설정)

1. https://github.com/richosj/receipt → **Settings** → **Pages**
2. **Build and deployment** → Source: **GitHub Actions** 선택

이후 push만 하면 됩니다.

## 스크립트

| 명령 | 설명 |
|------|------|
| `npm run dev` | 개발 서버 |
| `npm run build` | 프로덕션 빌드 (정적 export → `out/`) |
| `npm run lint` | ESLint |
