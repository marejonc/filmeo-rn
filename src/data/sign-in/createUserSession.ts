import AuthSession from "@/src/domain/sign-in/authSession";
import unauthenticatedApiClient from "../network/unauthenticatedApiClient";
import CreateSessionRequestDto from "./dto/createSessionRequestDto";
import CreateSessionResponseDto from "./dto/createSessionResponseDto";

export default async function createUserSession(requestToken: string): Promise<AuthSession> {
  const requestDto = new CreateSessionRequestDto(requestToken);
  const response = await unauthenticatedApiClient.post(
    "/3/authentication/session/new",
    requestDto.toJson()
  );

  // console.log("[createUserSession] response", response);

  if (response.data.success !== true) {
    throw new Error("Failed to create user session");
  }

  const dto = CreateSessionResponseDto.fromJson(response.data);
  const session = dto.toDomain();

  return session;
}
