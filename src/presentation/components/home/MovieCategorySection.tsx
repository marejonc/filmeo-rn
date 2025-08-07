import Movie from "@/src/domain/movie/movie";
import { useTranslation } from "react-i18next";
import { FlatList } from "react-native";
import { useTheme, View } from "tamagui";
import ImageWithPlaceholder from "../common/Image/ImageWithPlaceholder";
import HeartFilledSvg from "../common/Svg/HeartFilledSvg";
import Star12ActiveSvg from "../common/Svg/Star12ActiveSvg";
import { TextB4, TextInfo, TextInfo2 } from "../common/Text/StyledText";

export default function MovieCategorySection({
  title,
  movies,
  isFavoriteSection,
  onViewAll,
}: {
  title: string;
  movies: Movie[];
  isFavoriteSection?: boolean;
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
        <TextB4>{title}</TextB4>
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
        showsHorizontalScrollIndicator={false}
        data={movies}
        renderItem={({ item, index }) => (
          <MovieTile
            movie={item}
            isFavoriteSection={isFavoriteSection}
            isLast={index === movies.length - 1}
          />
        )}
      />
    </View>
  );
}

function MovieTile({
  movie,
  isFavoriteSection,
  isLast,
}: {
  movie: Movie;
  isFavoriteSection?: boolean;
  isLast?: boolean;
}) {
  const theme = useTheme();

  return (
    <View position="relative" marginRight={isLast ? 24 : 16}>
      <ImageWithPlaceholder
        source={movie.posterPath}
        width={128}
        height={168}
      ></ImageWithPlaceholder>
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
      {isFavoriteSection && (
        <View
          position="absolute"
          top={6}
          right={6}
          padding={4}
          borderRadius={"50%"}
          backgroundColor={theme.tag.get()}
        >
          <HeartFilledSvg />
        </View>
      )}
    </View>
  );
}
