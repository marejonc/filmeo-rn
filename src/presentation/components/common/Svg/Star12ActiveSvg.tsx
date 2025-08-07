import * as React from "react";
import Svg, { Path, SvgProps } from "react-native-svg";

function Star12ActiveSvg(props: SvgProps) {
  const { color = "white", width = 12, height = 12, ...restProps } = props;
  return (
    <Svg width={width} height={height} viewBox="0 0 12 12" fill="none" {...restProps}>
      <Path
        d="M6 0.75L7.54294 3.87633L10.993 4.37766L8.49652 6.81117L9.08587 10.2473L6 8.625L2.91413 10.2473L3.50348 6.81117L1.00695 4.37766L4.45706 3.87633L6 0.75Z"
        fill={color}
      />
    </Svg>
  );
}

export default Star12ActiveSvg;
