import * as React from "react";
import Svg, { Path, SvgProps } from "react-native-svg";

function NoCoverMovieSvg(props: SvgProps) {
  const { color = "#27272E", ...restProps } = props;
  return (
    <Svg width={56} height={55} viewBox="0 0 56 55" fill="none" {...restProps}>
      <Path
        d="M3.9375 42.1094V14.6094H16.8281L22.4141 7.73438M22.4141 7.73438H28H33.5859M22.4141 7.73438H33.5859M33.5859 7.73438L39.1719 14.6094H52.0625V45.5469H19.4063"
        stroke={color}
        strokeWidth="3.09375"
      />
      <Path
        d="M28 36.9531C32.7462 36.9531 36.5938 33.1056 36.5938 28.3594C36.5938 23.6132 32.7462 19.7656 28 19.7656C23.2538 19.7656 19.4062 23.6132 19.4062 28.3594"
        stroke={color}
        strokeWidth="3.09375"
      />
      <Path d="M50.3438 4.29688L5.65625 50.7031" stroke={color} strokeWidth="3.09375" />
    </Svg>
  );
}

export default NoCoverMovieSvg;
