import * as React from "react";
import Svg, { Path, SvgProps } from "react-native-svg";

function LogoutSvg(props: SvgProps) {
  const { color = "white", ...restProps } = props;
  return (
    <Svg width={32} height={32} viewBox="0 0 32 32" fill="none" {...restProps}>
      <Path
        d="M15 6L7 6C5.89543 6 5 6.89543 5 8V24C5 25.1046 5.89543 26 7 26H15"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <Path
        d="M21.0869 10.0871L26.2926 15.2929C26.6832 15.6834 26.6832 16.3166 26.2926 16.7071L21.0869 21.9129M12 16L25.5 16"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="square"
      />
    </Svg>
  );
}

export default LogoutSvg;
