import * as React from "react";
import Svg, { Circle, Path, SvgProps } from "react-native-svg";

function SearchSvg(props: SvgProps) {
  const { color = "white", ...restProps } = props;
  return (
    <Svg width={32} height={32} viewBox="0 0 32 32" fill="none" {...restProps}>
      <Circle cx={16} cy={16} r={9.1} stroke={color} strokeWidth="1.8" strokeLinecap="round" />
      <Path d="M23 23L25 25" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
    </Svg>
  );
}

export default SearchSvg;
