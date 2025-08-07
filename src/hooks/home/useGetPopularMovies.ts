import getPopularMovies from "@/src/data/movies/getPopularMovies";
import MovieResponse from "@/src/domain/movie/movieResponse";
import { useInfiniteQuery } from "@tanstack/react-query";

export default function useGetPopularMovies() {
  return useInfiniteQuery({
    queryKey: ["popularMovies"],
    queryFn: async ({ pageParam = 1 }) => getPopularMovies(pageParam),
    getNextPageParam: (lastPage: MovieResponse) => {
      if (lastPage.page < lastPage.totalPages) {
        return lastPage.page + 1;
      }
      return undefined;
    },
    initialPageParam: 1,
  });
}
