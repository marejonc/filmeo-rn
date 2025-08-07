import getUpcomingMovies from "@/src/data/movies/getUpcomingMovies";
import MovieResponse from "@/src/domain/movie/movieResponse";
import { useInfiniteQuery } from "@tanstack/react-query";

export default function useGetUpcomingMovies() {
  return useInfiniteQuery({
    queryKey: ["upcomingMovies"],
    queryFn: async ({ pageParam = 1 }) => getUpcomingMovies(pageParam),
    getNextPageParam: (lastPage: MovieResponse) => {
      if (lastPage.page < lastPage.totalPages) {
        return lastPage.page + 1;
      }
      return undefined;
    },
    initialPageParam: 1,
  });
}
