import getFavoriteMovies from "@/src/data/account/getFavoriteMovies";
import MovieResponse from "@/src/domain/movie/movieResponse";
import { useInfiniteQuery } from "@tanstack/react-query";

export default function useGetFavoriteMovies() {
  return useInfiniteQuery({
    queryKey: ["favoriteMovies"],
    queryFn: async ({ pageParam = 1 }) => getFavoriteMovies(pageParam),
    getNextPageParam: (lastPage: MovieResponse) => {
      if (lastPage.page < lastPage.totalPages) {
        return lastPage.page + 1;
      }
      return undefined;
    },
    initialPageParam: 1,
  });
}
