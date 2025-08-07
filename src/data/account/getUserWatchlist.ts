import MovieResponse from "@/src/domain/movie/movieResponse";
import MovieResponseDto from "../movies/dto/moviesResponseDto";
import authenticatedApiClient from "../network/authenticatedApiClient";
import { getSessionId } from "../sign-in/handleSessionId";

export default async function getUserWatchlist(page: number): Promise<MovieResponse> {
  const sessionId = getSessionId();
  if (!sessionId) {
    throw new Error("Session ID is not available");
  }

  const response = await authenticatedApiClient.get(`/3/account/${sessionId}/watchlist/movies`, {
    params: {
      page: page,
    },
  });

  // console.log("[getUserWatchlist] response", response);

  if (!response.data) {
    throw new Error("Failed to fetch user watchlist");
  }

  const dto = MovieResponseDto.fromJson(response.data);
  return dto.toDomain();
}
