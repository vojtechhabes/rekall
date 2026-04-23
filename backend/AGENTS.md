# Backend Coding Rules

These rules guide AI coding agents when writing code for this Express backend.

## Tech Stack

- Express + TypeScript
- MikroORM (PostgreSQL + pgvector)
- JWT authentication (access + refresh tokens)
- Google GenAI + HuggingFace for AI features

**Do not use:** TypeORM, Prisma, other ORMs, SQLite in production.

## Project Structure

```
backend/src/
├── config/                  # Database configuration
├── features/               # Feature modules
│   ├── auth/              # Authentication (controller, service, router, DTOs, entity)
│   ├── set/               # Sets + learning state
│   ├── folder/            # Folders
│   ├── card/              # Cards (separate from set)
│   └── contentSearch/    # AI-powered search
├── types/                  # TypeScript type extensions
```

## Feature Module Structure

Each feature follows a consistent pattern:

```
features/{feature}/
├── {feature}Controller.ts   # HTTP request handling
├── {feature}Service.ts     # Business logic
├── {feature}Router.ts     # Route definitions
├── {feature}Entity.ts     # Database entity
├── {feature}Dtos.ts      # DTOs (input/output)
└── index.ts              # Barrel export (optional)
```

## Layers

**Order:** Router → Controller → Service → Entity

### Router (`*Router.ts`)

- Use Express Router
- Apply middleware in order
- Export default instance

```ts
import express from "express";
import authMiddleware from "../../middlewares/authMiddleware.js";
import setController from "./setController.js";

const router = express.Router();

router.post("/", authMiddleware, setController.create);
router.get("/:setId", authMiddleware, setController.find);

export default router;
```

### Controller (`*Controller.ts`)

- Receive Request, send Response
- Validate input with `useDto`
- Call service methods
- Return DTOs with `useDto`
- Wrap in `wrapAsync`

```ts
import { Request, Response } from "express";
import useDto from "../../utils/useDto.js";
import wrapAsync from "../../utils/wrapAsync.js";
import { CreateSetDto, ResponseSetDto } from "./setDtos.js";
import { setService } from "../services.js";

const setController = {
  create: async (req: Request, res: Response) => {
    const body = await useDto(CreateSetDto, req.body);
    const set = await setService.create(body);
    res.json(await useDto(ResponseSetDto, set));
  },
};

export default wrapAsync(setController);
```

### Service (`*Service.ts`)

- Extend `BaseService` for entity manager access
- Implement business logic
- Throw errors (AppNotFoundError, AppForbiddenError, etc.)

```ts
import Set from "./setEntity.js";
import { BaseService } from "../../utils/bases.js";

class SetService extends BaseService {
  async create(data: Partial<Set>): Promise<Set> {
    const em = this.getEntityManager();
    const set = new Set();
    wrap(set).assign(data);
    await em.persistAndFlush(set);
    return set;
  }

  async find(setId: string): Promise<Set> {
    const em = this.getEntityManager();
    const set = await em.findOne(Set, { id: setId });
    if (!set) {
      throw new AppNotFoundError("set");
    }
    return set;
  }
}
```

### Entity (`*Entity.ts`)

- Use MikroORM decorators
- Extend `BaseEntity` for id, timestamps

```ts
import { Entity, Property, ManyToOne } from "@mikro-orm/core";
import { BaseEntity } from "../../utils/bases.js";
import User from "../auth/userEntity.js";

@Entity()
class Set extends BaseEntity {
  @Property()
  name!: string;

  @Property({ nullable: true })
  color: string | null = null;

  @ManyToOne(() => User, { deleteRule: "cascade" })
  owner!: User;
}
```

## DTOs

Location: `src/features/{feature}/{feature}Dtos.ts`

### Request DTOs

```ts
import { IsString, Length, IsOptional, IsHexColor } from "class-validator";

class CreateSetDto {
  @IsString()
  @Length(1, 100)
  name!: string;

  @IsOptional()
  @IsString()
  @IsHexColor()
  color?: string | null;
}
```

### Response DTOs

```ts
import { BaseResponseDto } from "../../utils/bases.js";

class ResponseSetDto extends BaseResponseDto {
  @IsString()
  name!: string;

  @IsOptional()
  @IsString()
  color: string | null = null;
}
```

### Validation Decorators

| Decorator | Use |
|----------|-----|
| `@IsString()` | String fields |
| `@IsEmail()` | Email validation |
| `@IsUUID()` | UUID validation |
| `@Length(min, max)` | String length |
| `@IsOptional()` | Nullable field |
| `@IsHexColor()` | Hex color |
| `@IsArray()` | Array field |
| `@ValidateNested()` | Nested objects |
| `@Type(() => Class)` | class-transformer |
| `@IsIn(['a', 'b'])` | Enum-like |
| `@ValidateIf(...)` | Conditional validation |

## Services Setup

All feature services are instantiated in `src/features/services.ts`:

```ts
import { SetService } from "./set/setService.js";
import { FolderService } from "./folder/folderService.js";

export const setService = new SetService();
export const folderService = new FolderService();
```

## Middleware

### Auth Middleware

Attaches `req.user` to the request:

```ts
import AuthRequest from "../types/authRequest.js";

const authMiddleware = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  const user = await authService.findUserById(userId);
  req.user = user;
  next();
};
```

Access in controller via `req.user`:

```ts
const update: async (req: AuthRequest, res: Response) => {
  const user = req.user!;
  // ... use user
};
```

## Error Handling

Use custom error classes from `src/utils/errors.ts`:

```ts
throw new AppNotFoundError("set");
throw new AppUnauthorizedError();
throw new AppForbiddenError();
throw new AppConflictError("email", "Email already exists");
```

Errors are handled by `src/middlewares/errorHandler.ts`.

## Database Access

Get entity manager from BaseService:

```ts
const em = this.getEntityManager();
```

Common operations:

```ts
// Find one
const entity = await em.findOne(Entity, { id });

// Find all
const entities = await em.find(Entity, { owner: user.id });

// Create
await em.persistAndFlush(entity);

// Update
wrap(entity).assign(data);
await em.flush();

// Delete
await em.removeAndFlush(entity);
```

## API Router Setup

All routers are combined in `src/features/apiRouter.ts`:

```ts
import express from "express";
import authRouter from "./auth/authRouter.js";
import folderRouter from "./folder/folderRouter.js";
import setRouter from "./set/setRouter.js";

const apiRouter = express.Router();

apiRouter.use("/auth", authRouter);
apiRouter.use("/folder", folderRouter);
apiRouter.use("/set", setRouter);

export default apiRouter;
```

Routes use prefix `/v1` (see `server.ts`).

## Running Commands

```bash
npm run build          # Compile TypeScript
npm run start         # Build and run server
npm run start:refreshDb  # Rebuild and refresh database schema
npm run db:refresh     # Refresh database schema only
```

## Quick Reference

| Task | Pattern |
|------|---------|
| New feature | Create feature module with controller/service/router/entity/dtos |
| New endpoint | Add route to router, method to controller, service |
| Query DB | Use service methods, not raw queries |
| Input validation | Create DTO with class-validator |
| Response validation | Use useDto to transform entity to response DTO |
| Auth check | Middleware adds req.user, access via req.user! |

## API Versioning

All routes are under `/v1` prefix:
- `/v1/auth/*`
- `/v1/folder/*`
- `/v1/set/*`