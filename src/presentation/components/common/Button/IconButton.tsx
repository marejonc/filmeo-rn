import { ReactNode } from "react";
import { TouchableOpacity } from "react-native";

export default function IconButton({
  onPress,
  children,
  hitSlop = 0,
}: {
  onPress?: () => void;
  children: ReactNode;
  hitSlop?: number;
}) {
  return (
    <TouchableOpacity onPress={onPress} hitSlop={hitSlop}>
      {children}
    </TouchableOpacity>
  );
}
