import getTopRatedMovies from "@/src/data/movies/getTopRatedMovies";
import MovieResponse from "@/src/domain/movie/movieResponse";
import { useInfiniteQuery } from "@tanstack/react-query";

export default function useGetTopRatedMovies() {
  return useInfiniteQuery({
    queryKey: ["topRatedMovies"],
    queryFn: async ({ pageParam = 1 }) => getTopRatedMovies(pageParam),
    getNextPageParam: (lastPage: MovieResponse) => {
      if (lastPage.page < lastPage.totalPages) {
        return lastPage.page + 1;
      }
      return undefined;
    },
    initialPageParam: 1,
  });
}
