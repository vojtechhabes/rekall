import { validate, ValidationError } from "class-validator";
import { AppValidationError } from "./errors.js";

interface ValidatorOptions {
  skipMissingProperties?: boolean;
  whitelist?: boolean;
  forbidNonWhitelisted?: boolean;
  groups?: string[];
  dismissDefaultMessages?: boolean;
  validationError?: {
    target?: boolean;
    value?: boolean;
  };
  forbidUnknownValues?: boolean;
  stopAtFirstError?: boolean;
}

const validatorOptions: ValidatorOptions = {
  whitelist: true,
  forbidNonWhitelisted: true,
  forbidUnknownValues: true,
};

const validateClass = async <T extends object>(object: T): Promise<void> => {
  const errors: ValidationError[] = await validate(object, validatorOptions);

  if (errors.length > 0) {
    throw new AppValidationError(
      errors.map((e) => ({
        property: e.property,
        constraints: e.constraints,
      }))
    );
  }
};

export default validateClass;
