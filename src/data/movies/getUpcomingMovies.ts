import MovieResponse from "@/src/domain/movie/movieResponse";
import unauthenticatedApiClient from "../network/unauthenticatedApiClient";
import MovieResponseDto from "./dto/moviesResponseDto";

export default async function getUpcomingMovies(page: number): Promise<MovieResponse> {
  const response = await unauthenticatedApiClient.get("/3/movie/upcoming", {
    params: {
      page: page,
    },
  });

  // console.log("[getUpcomingMovies] response", response);

  if (!response.data) {
    throw new Error("Failed to fetch upcoming movies");
  }

  const dto = MovieResponseDto.fromJson(response.data);
  return dto.toDomain();
}
