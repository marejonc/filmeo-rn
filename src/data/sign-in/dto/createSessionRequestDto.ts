class CreateSessionRequestDto {
  requestToken: string;

  constructor(requestToken: string) {
    this.requestToken = requestToken;
  }

  static fromJson(json: any): CreateSessionRequestDto {
    return new CreateSessionRequestDto(json.request_token ?? "");
  }

  toJson(): any {
    return {
      request_token: this.requestToken,
    };
  }
}

export default CreateSessionRequestDto;
