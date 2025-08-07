class ValidateTokenRequestDto {
  username: string;
  password: string;
  requestToken: string;

  constructor(username: string, password: string, requestToken: string) {
    this.username = username;
    this.password = password;
    this.requestToken = requestToken;
  }

  static fromJson(json: any): ValidateTokenRequestDto {
    return new ValidateTokenRequestDto(
      json.username ?? "",
      json.password ?? "",
      json.request_token ?? ""
    );
  }

  toJson(): any {
    return {
      username: this.username,
      password: this.password,
      request_token: this.requestToken,
    };
  }
}

export default ValidateTokenRequestDto;
