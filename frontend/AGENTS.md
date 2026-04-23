# Frontend Coding Rules

These rules guide AI coding agents when writing code for this React frontend.

## Tech Stack

- React 18 + TypeScript + Vite
- react-router v7 for routing
- class-validator + class-transformer for DTO validation
- SCSS (BEM methodology) for styling
- Tiptap for rich text editing
- GSAP for animations
- @dnd-kit for drag-and-drop
- react-hot-toast for notifications

**Do not use:** Tailwind CSS, CSS-in-JS libraries, styled-components, Emotion.

## Project Structure

```
frontend/src/
├── components/          # Feature-specific components
│   └── design/         # Reusable UI primitives (Button, Input, Modal, etc.)
├── contexts/           # React Context providers
├── dtos/               # Data Transfer Objects with class-validator
├── hooks/              # Custom hooks (named exports, use* prefix)
├── pages/              # Route page components
├── styles/             # SCSS files organized by type
│   ├── base/          # Variables, typography, reset
│   ├── components/    # Component styles
│   ├── layouts/       # Layout styles
│   └── mixins/        # Shared mixins
└── utils/             # Utility functions
```

## Component Patterns

### Design Components

Location: `src/components/design/`

- Export as default
- Use TypeScript interfaces for props
- Accept CSS class names via props when needed
- Use CSS variables (e.g., `var(--color-primary)`) instead of hardcoded colors
- Example:

```tsx
interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label?: string;
  icon?: string;
  format: "small" | "normal" | "large";
  color: "primary" | "secondary" | "danger" | "background" | "container" | "transparent" | "success";
  to?: string;
}

const Button = ({ label, icon, format, color, to, ...rest }: ButtonProps) => {
  // ...
};
```

### Contexts

Location: `src/contexts/`

- Name: `*Context.tsx`
- Exports: `{ Provider, use* }`
- Use `createContext` with explicit type
- Throw error if used outside provider:

```tsx
const useAuth = (): AuthContextProps => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
```

## API Requests

All API calls must go through `AuthContext.apiRequest`:

```tsx
const { apiRequest } = useAuth();

const response = await apiRequest<ResponseDto>(
  "/endpoint",
  "POST",           // GET | POST | PUT | DELETE | PATCH
  DtoClass,       // Optional: class-validator class
  { key: value }  // Optional: body
);
```

- First generic: response type
- Second generic: body DTO class (optional)
- Always use DTOs for request/response validation

## DTOs (Data Transfer Objects)

Location: `src/dtos/`

- Use class-validator decorators
- Use class-transformer for serialization
- Follow naming: `{Name}Dto`, `Response{Name}Dto`

```tsx
import { IsEmail, IsString, Length } from "class-validator";

class LoginDto {
  @IsEmail()
  email!: string;

  @IsString()
  @Length(8, 100)
  password!: string;
}
```

Response DTOs extend `BaseResponseDto`:

```tsx
import BaseResponseDto from "./baseResponseDto";

class ResponseUserDto extends BaseResponseDto {
  @IsEmail()
  email!: string;
}
```

## Async Operations

Use the `useAsync` hook for data fetching:

```tsx
const handleFetch = useAsync(async () => {
  const data = await apiRequest<ResponseDto>("/endpoint", "GET");
  return data;
});

// In JSX:
{handleFetch.loading && <LoadingBox message="Loading..." />}
{handleFetch.error && <p>{handleFetch.error.message}</p>}
```

The hook handles:
- Loading state management
- Error handling with toast notifications
- Success messages (optional)

## Routing

Use `createBrowserRouter` with nested layouts (see `src/components/Router.tsx`):

```tsx
const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      {
        path: "subroute",
        element: <ProtectedRoute><Page /></ProtectedRoute>,
      },
    ],
  },
]);
```

### Route Patterns

- `/` - Dashboard
- `/auth` - Public routes
- `/folder/:folderId` - Folder view
- `/set/:setId` - Set view
- `/set/:setId/edit` - Edit set
- `/set/:setId/learn` - Learning mode
- `/account` - User account

### Protected Routes

Wrap protected content in `<ProtectedRoute>`:

```tsx
<ProtectedRoute>
  <Dashboard />
</ProtectedRoute>
```

Use `<PublicRoute>` for public pages when logged-in users should be redirected.

## Styling

### SCSS Organization

- Components: `src/styles/components/_*.scss`
- Layouts: `src/styles/layouts/_*.scss`
- Mixins: `src/styles/mixins/_*.scss`
- Variables: `src/styles/base/_variables.scss`

### BEM Naming

```scss
.block {}
.block--modifier {}
.block__element {}
.block__element--modifier {}
```

### CSS Variables

Always use CSS variables for colors, spacing, typography:

```scss
.button {
  background: var(--color-primary);
  padding: var(-- spacing-medium);
}
```

Define variables in `src/styles/base/_variables.scss`.

### Layout Classes

Use provided layout classes:
- `.normal-layout` - Main content container
- `.normal-layout__box` - Content card
- `.normal-layout__group` - Section with heading

## Animations

Use existing animation hooks:

- `usePageTransition` - For page transitions
- `useStaggerAnimation` - For staggered list animations

```tsx
const { containerRef } = useStaggerAnimation([
  !!items.length,
]);

// In JSX:
<ul ref={containerRef}>
  {items.map(item => <li key={item.id}>{item.name}</li>)}
</ul>
```

## Error Handling

- Use `ApiError` from `src/utils/types.ts` for API errors
- Use `NormalError` for non-API errors
- Errors are automatically displayed via react-hot-toast in useAsync

## Running Commands

```bash
npm run dev          # Development server
npm run build       # Production build
npm run lint       # ESLint check
```

## Quick Reference

| Task | Pattern |
|------|---------|
| New API endpoint | Add DTO to `dtos/`, use `apiRequest` in context |
| New page | Add to `Router.tsx`, create in `pages/` |
| New UI component | Create in `components/design/` |
| New feature context | Create in `contexts/` |
| Styling | Use existing SCSS or add to `styles/` |