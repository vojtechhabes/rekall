export interface AsyncAction<Args extends any[] = any[], Result = void> {
  execute: (...args: Args) => Promise<Result>;
  loading: boolean;
  error: ApiError | null;
}

export class ApiError {
  status: number;
  code: string;
  message: string;
  details?: {
    property: string;
    constraints: { [type: string]: string } | undefined;
  }[];

  constructor(
    status: number,
    code: string,
    message: string,
    details?: {
      property: string;
      constraints: { [type: string]: string } | undefined;
    }[]
  ) {
    this.status = status;
    this.code = code;
    this.message = message;
    this.details = details;
  }
}

export class NormalError {
  message: string;

  constructor(message: string) {
    this.message = message;
  }
}

export interface ValidatorOptions {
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
