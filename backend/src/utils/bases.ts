import { v4 } from "uuid";
import { PrimaryKey, Property, Entity } from "@mikro-orm/core";
import { IsString, IsDate } from "class-validator";
import { RequestContext, wrap, EntityManager } from "@mikro-orm/core";
import { AppNotFoundError } from "./errors.js";

@Entity({ abstract: true })
abstract class BaseEntity {
  @PrimaryKey()
  id = v4();

  @Property()
  createdAt = new Date();

  @Property({ onUpdate: () => new Date() })
  updatedAt = new Date();
}

abstract class BaseResponseDto {
  @IsString()
  id!: string;

  @IsDate()
  createdAt!: Date;

  @IsDate()
  updatedAt!: Date;
}

abstract class BaseService {
  protected getEntityManager(): EntityManager {
    const em = RequestContext.getEntityManager();
    if (!em) {
      throw new Error("No EntityManager found in RequestContext");
    }
    return em;
  }
}

export { BaseEntity, BaseResponseDto, BaseService };
