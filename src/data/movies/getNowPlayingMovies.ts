import MovieResponse from "@/src/domain/movie/movieResponse";
import unauthenticatedApiClient from "../network/unauthenticatedApiClient";
import MovieResponseDto from "./dto/moviesResponseDto";

export default async function getNowPlayingMovies(page: number): Promise<MovieResponse> {
  const response = await unauthenticatedApiClient.get("/3/movie/now_playing", {
    params: {
      page: page,
    },
  });

  // console.log("[getNowPlayingMovies] response", response);

  if (!response.data) {
    throw new Error("Failed to fetch now playing movies");
  }

  const dto = MovieResponseDto.fromJson(response.data);
  return dto.toDomain();
}
