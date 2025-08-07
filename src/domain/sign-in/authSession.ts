class AuthSession {
  sessionId: string;
  success: boolean;

  constructor({ sessionId, success }: AuthSession) {
    this.sessionId = sessionId;
    this.success = success;
  }

  static empty(): AuthSession {
    return new AuthSession({ sessionId: "", success: false });
  }
}

export default AuthSession;
