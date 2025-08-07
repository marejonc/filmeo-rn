import MovieResponse from "@/src/domain/movie/movieResponse";
import MovieDto from "./movieDto";

class MovieResponseDto {
  page: number;
  results: MovieDto[];
  totalPages: number;
  totalResults: number;

  constructor({
    page,
    results,
    totalPages,
    totalResults,
  }: {
    page: number;
    results: MovieDto[];
    totalPages: number;
    totalResults: number;
  }) {
    this.page = page;
    this.results = results;
    this.totalPages = totalPages;
    this.totalResults = totalResults;
  }

  static fromJson(json: any): MovieResponseDto {
    return new MovieResponseDto({
      page: json.page ?? 0,
      results: (json.results ?? []).map((item: any) => MovieDto.fromJson(item)),
      totalPages: json.total_pages ?? 0,
      totalResults: json.total_results ?? 0,
    });
  }

  toDomain(): MovieResponse {
    return {
      page: this.page,
      results: this.results.map((movieDto) => movieDto.toDomain()),
      totalPages: this.totalPages,
      totalResults: this.totalResults,
    };
  }
}

export default MovieResponseDto;
