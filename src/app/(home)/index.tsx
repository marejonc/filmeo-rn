import useGetFavoriteMovies from "@/src/hooks/home/useGetFavoriteMovies";
import useGetNowPlayingMovies from "@/src/hooks/home/useGetNowPlayingMovies";
import useGetPopularMovies from "@/src/hooks/home/useGetPopularMovies";
import useGetTopRatedMovies from "@/src/hooks/home/useGetTopRatedMovies";
import useGetUpcomingMovies from "@/src/hooks/home/useGetUpcomingMovies";
import useGetUserWatchlist from "@/src/hooks/home/useGetUserWatchlist";
import IconButton from "@/src/presentation/components/common/Button/IconButton";
import FilmeoLoader from "@/src/presentation/components/common/FilmeoLoader";
import LogoutSvg from "@/src/presentation/components/common/Svg/LogoutSvg";
import SearchSvg from "@/src/presentation/components/common/Svg/SearchSvg";
import { TextH4 } from "@/src/presentation/components/common/Text/StyledText";
import BrowseByTagsSection from "@/src/presentation/components/home/BrowseByTagsSection";
import MovieCategorySection from "@/src/presentation/components/home/MovieCategorySection";
import PopularSection from "@/src/presentation/components/home/PopularSection";
import useBoundStore from "@/src/store/useBoundStore";
import { router, Stack } from "expo-router";
import { useTranslation } from "react-i18next";
import { SafeAreaView, ScrollView } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useTheme, View } from "tamagui";

export default function Home() {
  const theme = useTheme();

  return (
    <View flex={1} backgroundColor={theme.background.get()}>
      <Stack.Screen
        options={{
          header: () => <Header />,
          headerShown: true,
        }}
      />
      <View position="absolute" flexDirection="column" top={0} left={0} right={0} bottom={0}>
        <View flex={1} />
        <View flex={1} backgroundColor={theme.secondaryBackground.get()} />
      </View>
      <Content />
    </View>
  );
}

function Header() {
  const theme = useTheme();
  const { t } = useTranslation("home");

  return (
    <View backgroundColor={theme.background.get()}>
      <SafeAreaView>
        <View
          flexDirection="row"
          justifyContent="space-between"
          height={60}
          borderBottomColor={theme.divider.get()}
          borderBottomWidth={0.75}
          paddingHorizontal={24}
          paddingTop={12}
        >
          <IconButton onPress={useBoundStore((state) => state.clearSession)}>
            <LogoutSvg />
          </IconButton>
          <TextH4 textAlign="center">{t("discover")}</TextH4>
          <IconButton onPress={() => router.push("/search")}>
            <SearchSvg />
          </IconButton>
        </View>
      </SafeAreaView>
    </View>
  );
}

function Content() {
  const { t } = useTranslation("home");

  const { bottom } = useSafeAreaInsets();

  const { data: popularMovies, isLoading: isLoadingPopular } = useGetPopularMovies();
  const initialPopularMovies = popularMovies?.pages[0]?.results || [];

  const { data: favoriteMovies, isLoading: isLoadingFavorite } = useGetFavoriteMovies();
  const initialFavoriteMovies = favoriteMovies?.pages[0]?.results || [];

  const { data: topRatedMovies, isLoading: isLoadingTopRated } = useGetTopRatedMovies();
  const initialTopRatedMovies = topRatedMovies?.pages[0]?.results || [];

  const { data: nowPlayingMovies, isLoading: isLoadingNowPlaying } = useGetNowPlayingMovies();
  const initialNowPlayingMovies = nowPlayingMovies?.pages[0]?.results || [];

  const { data: upcomingMovies, isLoading: isLoadingUpcoming } = useGetUpcomingMovies();
  const initialUpcomingMovies = upcomingMovies?.pages[0]?.results || [];

  const { data: userWatchlist, isLoading: isLoadingWatchlist } = useGetUserWatchlist();
  const initialUserWatchlist = userWatchlist?.pages[0]?.results || [];

  const isLoading =
    isLoadingPopular ||
    isLoadingFavorite ||
    isLoadingTopRated ||
    isLoadingNowPlaying ||
    isLoadingUpcoming ||
    isLoadingWatchlist;

  if (isLoading) {
    return (
      <View flex={1} justifyContent="center" alignItems="center">
        <FilmeoLoader />
      </View>
    );
  }

  return (
    <ScrollView showsVerticalScrollIndicator={false}>
      <View height={32} />
      <BrowseByTagsSection />

      <View height={32} />
      <PopularSection
        movies={initialPopularMovies}
        onViewAll={() => {
          // Handle view all popular movies
          console.log("View all popular movies");
        }}
      />
      <View height={32} />
      <MovieCategorySection
        title={t("favorite")}
        movies={initialFavoriteMovies}
        isFavoriteSection={true}
      />
      <View height={32} />
      <MovieCategorySection title={t("topRated")} movies={initialTopRatedMovies} />
      <View height={32} />
      <MovieCategorySection title={t("nowPlaying")} movies={initialNowPlayingMovies} />
      <View height={32} />
      <MovieCategorySection title={t("upcoming")} movies={initialUpcomingMovies} />
      <View height={32} />
      <MovieCategorySection title={t("myWatchlist")} movies={initialUserWatchlist} />
      <View height={Math.max(bottom, 32)} />
    </ScrollView>
  );
}
