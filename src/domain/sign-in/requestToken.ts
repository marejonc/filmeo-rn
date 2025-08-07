class RequestToken {
  success: boolean;
  requestToken: string;
  expiresAt: string;

  constructor({ success, requestToken, expiresAt }: RequestToken) {
    this.success = success;
    this.requestToken = requestToken;
    this.expiresAt = expiresAt;
  }
}

export default RequestToken;
