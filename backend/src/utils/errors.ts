class AppError {
  status: number;
  code: string;
  message: string;

  constructor(status: number, code: string, message: string) {
    this.status = status;
    this.code = code;
    this.message = message;
  }
}

class AppBadRequestError extends AppError {
  constructor(message: string) {
    super(400, "BAD_REQUEST", message);
  }
}

class AppValidationError extends AppError {
  details: {
    property: string;
    constraints: { [type: string]: string } | undefined;
  }[];

  constructor(
    details: {
      property: string;
      constraints: { [type: string]: string } | undefined;
    }[]
  ) {
    super(
      400,
      "VALIDATION_ERROR",
      `Validation of ${
        details.length <= 1 ? `property` : `properties`
      } ${details.map((e) => e.property).join(", ")} failed due to invalid ${
        details.length <= 1 ? `value` : `values`
      }.`
    );
    this.details = details;
  }
}

class AppOutOfRangeError extends AppError {
  constructor(property: string, min: number, max: number) {
    super(
      400,
      "OUT_OF_RANGE",
      `Property ${property} must be between ${min} and ${max}.`
    );
  }
}

class AppNotFoundError extends AppError {
  constructor(resource: string) {
    super(
      404,
      `${resource.toUpperCase()}_NOT_FOUND`,
      `Resource ${resource} not found.`
    );
  }
}

class AppInvalidCredentialsError extends AppError {
  constructor() {
    super(401, "INVALID_CREDENTIALS", "Your credentials are invalid.");
  }
}

class AppUnauthorizedError extends AppError {
  constructor() {
    super(
      401,
      "UNAUTHORIZED",
      "You are not authorized to perform this action."
    );
  }
}

class AppPaymentRequiredError extends AppError {
  constructor() {
    super(402, "PAYMENT_REQUIRED", "Payment is required to access this.");
  }
}

class AppAlreadyPaidError extends AppError {
  constructor() {
    super(403, "ALREADY_PAID", "You have already completed this payment.");
  }
}

export {
  AppError,
  AppBadRequestError,
  AppValidationError,
  AppOutOfRangeError,
  AppNotFoundError,
  AppInvalidCredentialsError,
  AppUnauthorizedError,
  AppPaymentRequiredError,
  AppAlreadyPaidError,
};
