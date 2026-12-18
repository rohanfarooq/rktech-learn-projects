// An error that already knows its HTTP status, so routes can just `throw`.
export class HttpError extends Error {
  constructor(status, message) {
    super(message)
    this.status = status
  }
}
