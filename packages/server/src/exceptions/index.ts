export abstract class Exception extends Error {
  constructor(
    message: string,
    public readonly statusCode: number
  ) {
    super(message);
    this.name = new.target.name;
    Object.setPrototypeOf(this, new.target.prototype); // fix instanceof across transpile targets
  }
}

export class NotFoundException extends Exception {
  constructor(message = 'Not found') {
    super(message, 404);
  }
}

export class BadRequestException extends Exception {
  constructor(message = 'Bad request') {
    super(message, 400);
  }
}

export class UnauthorizedException extends Exception {
  constructor(message = 'Unauthorized') {
    super(message, 401);
  }
}
