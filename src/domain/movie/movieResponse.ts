import Movie from "@/src/domain/movie/movie";

class MovieResponse {
  page: number;
  results: Movie[];
  totalPages: number;
  totalResults: number;

  constructor({ page, results, totalPages, totalResults }: MovieResponse) {
    this.page = page;
    this.results = results;
    this.totalPages = totalPages;
    this.totalResults = totalResults;
  }
}

export default MovieResponse;
