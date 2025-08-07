import * as React from "react";
import Svg, { Path, SvgProps } from "react-native-svg";

function LogoSvg(props: SvgProps) {
  return (
    <Svg width={42} height={46} viewBox="0 0 42 46" fill="none" {...props}>
      <Path
        d="M.071 11.644V0l10.782 5.948L.07 11.644zM.071 17.655V46l9.122-5.383v-8.19l7.814 4.115 8.77-5.199L.072 17.655zM41.69 22.962l-10.749-5.93-10.984 5.801 10.929 5.82 10.804-5.691zM25.94 14.272L15.854 8.708 4.597 14.654l10.268 5.468 11.075-5.85z"
        fill="#FF6500"
      />
    </Svg>
  );
}

export default LogoSvg;
