import React from "react";
import Svg, { Path, G } from "react-native-svg";

export default function Chevron() {
  return (
    <Svg width="24" height="24" viewBox="0 0 32 32" fill="none">
      <G>
        <Path
          d="M18.629 15.997l-7.083-7.081L13.462 7l8.997 8.997L13.457 25l-1.916-1.916z"
          fill="#9e9e9e"
        />
      </G>
    </Svg>
  );
}
