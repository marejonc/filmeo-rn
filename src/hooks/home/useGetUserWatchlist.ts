import getUserWatchlist from "@/src/data/account/getUserWatchlist";
import MovieResponse from "@/src/domain/movie/movieResponse";
import { useInfiniteQuery } from "@tanstack/react-query";

export default function useGetUserWatchlist() {
  return useInfiniteQuery({
    queryKey: ["userWatchlist"],
    queryFn: async ({ pageParam = 1 }) => getUserWatchlist(pageParam),
    getNextPageParam: (lastPage: MovieResponse) => {
      if (lastPage.page < lastPage.totalPages) {
        return lastPage.page + 1;
      }
      return undefined;
    },
    initialPageParam: 1,
  });
}
