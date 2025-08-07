import unauthenticatedApiClient from "../network/unauthenticatedApiClient";
import ValidateTokenRequestDto from "./dto/validateTokenRequestDto";

export default async function validateTokenWithEmail(
  username: string,
  password: string,
  requestToken: string
): Promise<boolean> {
  const requestDto = new ValidateTokenRequestDto(username, password, requestToken);
  const response = await unauthenticatedApiClient.post(
    "/3/authentication/token/validate_with_login",
    requestDto.toJson()
  );

  // console.log("[validateTokenWithEmail] response", response);

  if (response.data.success !== true) {
    throw new Error("Failed to validate token with email");
  }

  return response.data;
}
