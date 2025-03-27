import { validate, ValidationError } from "class-validator";
import { ApiError, ValidatorOptions } from "./types";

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
      `${details.length <= 1 ? `Property` : `Properties`} ${details
        .map((e) => e.property)
        .join(", ")} ${details.length <= 1 ? `has` : `have`} invalid ${
        details.length <= 1 ? `value` : `values`
      }.`,
      details
    );
  }
};

export default validateClass;
