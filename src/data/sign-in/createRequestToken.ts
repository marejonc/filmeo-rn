import RequestToken from "@/src/domain/sign-in/requestToken";
import unauthenticatedApiClient from "../network/unauthenticatedApiClient";
import CreateRequestTokenResponseDto from "./dto/createRequestTokenResponseDto";

export default async function createRequestToken(): Promise<RequestToken> {
  const response = await unauthenticatedApiClient.get("/3/authentication/token/new");

  // console.log("[createRequestToken] response", response);

  if (response.data.success !== true) {
    throw new Error("Failed to create request token");
  }

  const dto = CreateRequestTokenResponseDto.fromJson(response.data);
  return dto.toDomain();
}
