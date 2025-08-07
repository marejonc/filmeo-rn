import MovieResponse from "@/src/domain/movie/movieResponse";
import unauthenticatedApiClient from "../network/unauthenticatedApiClient";
import MovieResponseDto from "./dto/moviesResponseDto";

export default async function getPopularMovies(page: number): Promise<MovieResponse> {
  const response = await unauthenticatedApiClient.get("/3/movie/popular", {
    params: {
      page: page,
    },
  });

  // console.log("[getPopularMovies] response", response);

  if (!response.data) {
    throw new Error("Failed to fetch popular movies");
  }

  const dto = MovieResponseDto.fromJson(response.data);
  return dto.toDomain();
}
