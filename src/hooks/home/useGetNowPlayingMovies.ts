import getNowPlayingMovies from "@/src/data/movies/getNowPlayingMovies";
import MovieResponse from "@/src/domain/movie/movieResponse";
import { useInfiniteQuery } from "@tanstack/react-query";

export default function useGetNowPlayingMovies() {
  return useInfiniteQuery({
    queryKey: ["nowPlayingMovies"],
    queryFn: async ({ pageParam = 1 }) => getNowPlayingMovies(pageParam),
    getNextPageParam: (lastPage: MovieResponse) => {
      if (lastPage.page < lastPage.totalPages) {
        return lastPage.page + 1;
      }
      return undefined;
    },
    initialPageParam: 1,
  });
}
