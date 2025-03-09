class ApiError {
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

export default ApiError;
