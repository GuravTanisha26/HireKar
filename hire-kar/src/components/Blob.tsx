import React from "react";
import { View, StyleSheet } from "react-native";
import Svg, { Path, Defs, LinearGradient, Stop } from "react-native-svg";
import ScreenWrapper from "./ScreenWrapper";
import { scale } from "../utils/styling";

const BlobBackground = () => {
  return (
    <ScreenWrapper>
    <View style={StyleSheet.absoluteFill}>
      {/* Purple Blob */}
      <Svg
        width={scale(400)}
        height={scale(700)}
        viewBox="0 0 400 400"
        style={{ position: "absolute", top: scale(-60), right: scale(5) }}
      >
        <Defs>
          <LinearGradient id="gradPurple" x1="0" y1="0" x2="1" y2="1">
            <Stop offset="0%" stopColor="#a855f7" stopOpacity="0.7" />
            <Stop offset="100%" stopColor="#9333ea" stopOpacity="0.3" />
          </LinearGradient>
        </Defs>
        <Path
          d="M325,100 Q400,200 300,300 Q200,400 100,300 Q0,200 100,100 Q200,0 325,100Z"
          fill="url(#gradPurple)"
          opacity={0.5}
        />
      </Svg> 

    </View>
    </ScreenWrapper>
  );
};

export default BlobBackground;
