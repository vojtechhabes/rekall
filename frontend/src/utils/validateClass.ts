import { validate, ValidationError } from "class-validator";
import ApiError from "./apiError";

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
};

const validateClass = async <T extends object>(object: T): Promise<void> => {
  const errors: ValidationError[] = await validate(object, validatorOptions);

  if (errors.length > 0) {
    const details = errors.map((e) => ({
      property: e.property,
      constraints: e.constraints,
    }));
    throw new ApiError(
      400,
      "VALIDATION_ERROR",
      `Validation of ${
        details.length <= 1 ? `property` : `properties`
      } ${details.map((e) => e.property).join(", ")} failed due to invalid ${
        details.length <= 1 ? `value` : `values`
      }.`,
      details
    );
  }
};

export default validateClass;
