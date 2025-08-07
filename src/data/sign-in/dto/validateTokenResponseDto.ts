class ValidateTokenResponseDto {
  success: boolean;
  expiresAt: string;
  requestToken: string;

  constructor(success: boolean, expiresAt: string, requestToken: string) {
    this.success = success;
    this.expiresAt = expiresAt;
    this.requestToken = requestToken;
  }

  static fromJson(json: any): ValidateTokenResponseDto {
    return new ValidateTokenResponseDto(
      json.success ?? false,
      json.expires_at ?? "",
      json.request_token ?? ""
    );
  }
}

export default ValidateTokenResponseDto;
