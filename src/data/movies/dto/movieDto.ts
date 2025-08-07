import Movie from "@/src/domain/movie/movie";

class MovieDto {
  id: number;
  adult: boolean;
  backdropPath?: string;
  genreIds: number[];
  originalLanguage: string;
  originalTitle: string;
  overview: string;
  popularity: number;
  posterPath?: string;
  releaseDate: string;
  title: string;
  video: boolean;
  voteAverage: number;
  voteCount: number;

  constructor(
    id: number,
    adult: boolean,
    genreIds: number[],
    originalLanguage: string,
    originalTitle: string,
    overview: string,
    popularity: number,
    releaseDate: string,
    title: string,
    video: boolean,
    voteAverage: number,
    voteCount: number,
    backdropPath?: string,
    posterPath?: string
  ) {
    this.id = id;
    this.adult = adult;
    this.backdropPath = backdropPath;
    this.genreIds = genreIds;
    this.originalLanguage = originalLanguage;
    this.originalTitle = originalTitle;
    this.overview = overview;
    this.popularity = popularity;
    this.posterPath = posterPath;
    this.releaseDate = releaseDate;
    this.title = title;
    this.video = video;
    this.voteAverage = voteAverage;
    this.voteCount = voteCount;
  }

  static fromJson(json: any): MovieDto {
    return new MovieDto(
      json.id ?? 0,
      json.adult ?? false,
      json.genre_ids ?? [],
      json.original_language ?? "",
      json.original_title ?? "",
      json.overview ?? "",
      json.popularity ?? 0,
      json.release_date ?? "",
      json.title ?? "",
      json.video ?? false,
      json.vote_average ?? 0,
      json.vote_count ?? 0,
      json.poster_path ?? undefined,
      json.backdrop_path ?? undefined
    );
  }

  toDomain(): Movie {
    return new Movie({
      id: this.id,
      adult: this.adult,
      backdropPath:
        this.backdropPath != null ? `https://image.tmdb.org/t/p/w500${this.backdropPath}` : "",
      genreIds: this.genreIds,
      originalLanguage: this.originalLanguage,
      originalTitle: this.originalTitle,
      overview: this.overview,
      popularity: this.popularity,
      posterPath:
        this.posterPath != null ? `https://image.tmdb.org/t/p/w500${this.posterPath}` : "",
      releaseDate: new Date(this.releaseDate),
      title: this.title,
      video: this.video,
      voteAverage: this.voteAverage,
      voteCount: this.voteCount,
    });
  }
}

export default MovieDto;
