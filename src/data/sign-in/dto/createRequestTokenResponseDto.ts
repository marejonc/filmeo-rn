import RequestToken from "@/src/domain/sign-in/requestToken";

class CreateRequestTokenResponseDto {
  success: boolean;
  requestToken: string;
  expiresAt: string;

  constructor(success: boolean, requestToken: string, expiresAt: string) {
    this.success = success;
    this.requestToken = requestToken;
    this.expiresAt = expiresAt;
  }

  static fromJson(json: any): CreateRequestTokenResponseDto {
    return new CreateRequestTokenResponseDto(
      json.success ?? false,
      json.request_token ?? "",
      json.expires_at ?? ""
    );
  }

  toDomain(): RequestToken {
    return new RequestToken({
      success: this.success,
      requestToken: this.requestToken,
      expiresAt: this.expiresAt,
    });
  }
}

export default CreateRequestTokenResponseDto;
