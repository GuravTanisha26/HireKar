import { LinearGradient } from "expo-linear-gradient";
import { GoogleLogo, GoogleLogoIcon } from "phosphor-react-native";
import { View } from "react-native";

export const GoogleLogoGradient = ({ size = 26 }) => (
  <LinearGradient
    colors={["#4285F4", "#34A853", "#FBBC05", "#EA4335"]}
    start={{ x: 0, y: 0 }}
    end={{ x: 1, y: 1 }}
    style={{ width: size, height: size, borderRadius: size / 2, alignItems: "center", justifyContent: "center" }}
  >
    <GoogleLogoIcon size={size} weight="regular" color="white" />
  </LinearGradient>
);
