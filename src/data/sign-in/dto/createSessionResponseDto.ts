import AuthSession from "@/src/domain/sign-in/authSession";

class CreateSessionResponseDto {
  success: boolean;
  sessionId: string;

  constructor(success: boolean, sessionId: string) {
    this.success = success;
    this.sessionId = sessionId;
  }

  static fromJson(json: any): CreateSessionResponseDto {
    return new CreateSessionResponseDto(json.success ?? false, json.session_id ?? "");
  }

  toDomain(): AuthSession {
    return new AuthSession({ sessionId: this.sessionId, success: this.success });
  }
}

export default CreateSessionResponseDto;
