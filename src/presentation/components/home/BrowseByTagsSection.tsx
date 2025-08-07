import { Image } from "expo-image";
import { useTranslation } from "react-i18next";
import { FlatList, TouchableOpacity } from "react-native";
import { useTheme, View } from "tamagui";
import { TextB7, TextB8 } from "../common/Text/StyledText";
import tags, { TagProps } from "./tag";

export default function BrowseByTagsSection() {
  const { t } = useTranslation("home");

  return (
    <View flexDirection="column" paddingLeft={24}>
      <TextB7>{t("browseByTags")}</TextB7>
      <View height={16} />
      <FlatList
        showsHorizontalScrollIndicator={false}
        horizontal={true}
        data={tags}
        renderItem={({ item }) => <TagTile props={item} />}
        keyExtractor={(item) => item.name}
      />
    </View>
  );
}

function TagTile({ props }: { props: TagProps }) {
  const theme = useTheme();
  const { t } = useTranslation("home");

  return (
    <TouchableOpacity
      onPress={() => {
        // TODO(marekj): Navigate to search by tag page
      }}
    >
      <View
        flexDirection="row"
        height={42}
        marginRight={props.isLast ? 24 : 8}
        borderRadius={4}
        backgroundColor={theme.tag.get()}
        alignItems="center"
        paddingHorizontal={16}
      >
        <TextB8>{t(`${props.translationKey}`)}</TextB8>
        <View width={8} />
        <Image source={props.icon} style={{ width: 16, height: 16 }} />
      </View>
    </TouchableOpacity>
  );
}
