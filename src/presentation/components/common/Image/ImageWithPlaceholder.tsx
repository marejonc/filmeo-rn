import { Image } from "expo-image";
import { useState } from "react";
import { TouchableOpacity } from "react-native";
import { useTheme, View } from "tamagui";
import NoCoverMovieSvg from "../Svg/NoCoverMovieSvg";

export default function ImageWithPlaceholder({
  source,
  width,
  height,
  borderRadius = 8,
  onPress,
}: {
  source: string;
  width: number;
  height: number;
  borderRadius?: number;
  onPress?: () => void;
}) {
  const theme = useTheme();
  const [isLoaded, setIsLoaded] = useState(false);

  const imageStyle = {
    width: width as any,
    height: height as any,
    position: isLoaded ? ("relative" as const) : ("absolute" as const),
    opacity: isLoaded ? 1 : 0,
    borderRadius: borderRadius,
  };

  return (
    <TouchableOpacity onPress={onPress}>
      <View
        width={width}
        height={height}
        backgroundColor={isLoaded ? "transparent" : theme.secondaryBackground.get()}
        borderRadius={borderRadius}
        borderWidth={1}
        borderColor={isLoaded ? "transparent" : `${theme.typo.get()}40`}
        justifyContent="center"
        alignItems="center"
        position="relative"
      >
        {!isLoaded && <NoCoverMovieSvg color={theme.background.get()} width={48} height={48} />}
        <Image source={source} style={imageStyle} onLoad={() => setIsLoaded(true)} />
      </View>
    </TouchableOpacity>
  );
}
