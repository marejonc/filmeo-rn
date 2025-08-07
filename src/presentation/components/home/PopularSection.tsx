import Movie from "@/src/domain/movie/movie";
import { useTranslation } from "react-i18next";
import { FlatList } from "react-native";
import { useTheme, View } from "tamagui";
import ImageWithPlaceholder from "../common/Image/ImageWithPlaceholder";
import Star12ActiveSvg from "../common/Svg/Star12ActiveSvg";
import { TextB4, TextInfo, TextInfo2 } from "../common/Text/StyledText";

export default function PopularSection({
  movies,
  onViewAll,
}: {
  movies: Movie[];
  onViewAll?: () => void;
}) {
  const { t } = useTranslation("home");
  const theme = useTheme();

  return (
    <View flexDirection="column" paddingLeft={24}>
      <View
        flexDirection="row"
        justifyContent="space-between"
        alignItems="center"
        paddingRight={24}
      >
        <TextB4>{t("popular")}</TextB4>
        <TextInfo
          color={theme.activeLink.get()}
          style={{ textDecorationLine: "underline" }}
          onPress={onViewAll}
          hitSlop={8}
        >
          {t("viewAll")}
        </TextInfo>
      </View>
      <View height={16} />
      <FlatList
        horizontal={true}
        data={movies}
        showsHorizontalScrollIndicator={false}
        renderItem={({ item, index }) => (
          <MovieTile movie={item} isLast={index === movies.length - 1} />
        )}
      />
    </View>
  );
}

function MovieTile({ movie, isLast }: { movie: Movie; isLast?: boolean }) {
  const theme = useTheme();

  return (
    <View position="relative" marginRight={isLast ? 24 : 16} borderRadius={8}>
      <ImageWithPlaceholder source={movie.backdropPath} width={320} height={186} />
      <View
        position="absolute"
        flexDirection={"row"}
        bottom={6}
        left={6}
        paddingHorizontal={4}
        paddingVertical={2}
        borderRadius={4}
        backgroundColor={theme.tag.get()}
        alignItems="center"
      >
        <Star12ActiveSvg />
        <View width={2} />
        <TextInfo2>{movie.voteAverage.toFixed(1)}</TextInfo2>
      </View>
    </View>
  );
}
