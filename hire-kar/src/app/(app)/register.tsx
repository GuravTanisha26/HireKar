import {
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  View,
} from "react-native";
import React, { use, useEffect, useRef, useState } from "react";
import ScreenWrapper from "@/src/components/ScreenWrapper";
import Typo from "@/src/components/Typo";
import { colors, spacingX, spacingY } from "@/src/constants/theme";
import { verticalScale } from "@/src/utils/styling";
import Input from "@/src/components/Input";
import BackButton from "@/src/components/BackButton";
import Button from "@/src/components/Button";
import {
  PhoneIcon,
} from "phosphor-react-native";
import { router } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import i18next from "i18next";
import { useTranslation } from "react-i18next";
import { GoogleSignin, statusCodes,isSuccessResponse,isErrorWithCode } from "@react-native-google-signin/google-signin"
import auth from '@react-native-firebase/auth';
import { useAuth } from "@/src/context/AuthContext";






const RegisterScreen = () => {
  const countryCode = useRef("+91");
  const phoneNumber = useRef("");
  const [isLoading, setIsLoading] = useState(false);
  const keyOffseset = Platform.OS === "ios" ? 90 : 0;
  const [userInfo, setUserInfo] = useState(null)
  const { signInWithGoogle } = useAuth()


  const {t} = useTranslation()

  const signIn = async() =>{
    try {
      await GoogleSignin.hasPlayServices({showPlayServicesUpdateDialog:true})
      const response = await GoogleSignin.signIn()
      if (isSuccessResponse(response)) {
        setUserInfo(response)
        const { idToken, user } = response.data
        const  {name, email, photo} = user
      }
      const googleCredentials = auth.GoogleAuthProvider.credential(response.data.idToken)
      return auth().signInWithCredential(googleCredentials)
    } catch (error) {
      if (error.code === statusCodes.SIGN_IN_CANCELLED) {
        console.log("signcalcel")
      }else if (error.code === statusCodes.IN_PROGRESS) {
        console.log("inprogress")
      }else if (error.code === statusCodes.PLAY_SERVICES_NOT_AVAILABLE) {
        console.log("play")
      }else{

      }
    }
  }

   const getSelectedLanguage = async() => {
  try {
    const lang = await AsyncStorage.getItem("LANG");
    console.log(lang) // ✅ store code like "en", "hi"
    i18next.changeLanguage(lang); // ✅ update i18n immediately
  } catch (error) {
    console.log("Error saving language:", error);
  }
};

useEffect(()=>{
  getSelectedLanguage()
},[])
  // const [confirm, setConfirm] = useState(null)
  // const [code, setCode] = useState("")

// const auth = getAuth(getApp());
// const handleSubmit = async () => {
//   try {
//     const confirmation = await signInWithPhoneNumber(
//       auth,
//       `${countryCode.current}${phoneNumber.current}`
//     );
//     setConfirm(confirmation);
//   } catch (error) {
//     console.log("err", error);
//   }
// };

// const confirmCode = async () => {
//   try {
//     const userCredential = await confirm.confirm(code);
//     const user = userCredential.user;

//     const userDocument = await firestore()
//       .collection("users")
//       .doc(user.uid)
//       .get();

//     if (userDocument.exists) {
//       router.push("/(app)/(tabs)");
//     } else {
//       router.push({
//         pathname: "/(app)/(tabs)",
//         params: { details: user.uid },
//       });
//     }
//   } catch (error) {
//     console.log("err", JSON.stringify(error, null, 2));
//   }
// };

  return (
    <ScreenWrapper>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior="padding"
        keyboardVerticalOffset={keyOffseset}
      >
        <View
          style={{
            flex: 1,
            paddingHorizontal: spacingX._20,
            paddingVertical: spacingY._20,
          }}
        >
          {/* Header */}
          <View style={{ gap: spacingY._30 }}>
            <BackButton iconSize={28} />

            <View style={{ gap: 6 }}>
              <Typo size={32} fontWeight={"800"} color={colors.primary}>
                {t('welcome')}
              </Typo>
              <Typo size={32} fontWeight={"800"}>
                {t('back')}
              </Typo>
            </View>

            <Typo
              style={{ marginBottom: spacingY._20 }}
              size={14}
              color={colors.textLighter}
            >
              {t('phone-text')}
            </Typo>
          </View>

          {/* Form */}
          <View style={{ gap: spacingY._40 }}>
            <View style={{ flexDirection: "row", gap: spacingX._10 }}>
              {/* Country Code */}
              <Input
                value={countryCode.current}
                placeholder="Code"
                containerStyle={{ flex: 0.2 }}
                inputStyle={{ textAlign: "center", justifyContent: "center" }}
              />

              {/* Phone Number */}
              <Input
                placeholder={t('placeholder')}
                keyboardType="phone-pad"
                onChangeText={(value) => (phoneNumber.current = value)}
                icon={
                  <PhoneIcon
                    size={verticalScale(24)}
                    color={colors.neutral300}
                  />
                }
                containerStyle={{ flex: 1 }}
              />
            </View>

            <Button loading={isLoading}>
              <Typo size={18} color={colors.black} fontWeight={"700"}>
                {t('otp')}
              </Typo>
            </Button>
          </View>

          {/* Footer */}
          <View
            style={{
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "center",
              gap: 6,
              marginBottom: spacingY._20,
              marginTop: spacingY._20,
            }}
          >
          </View>
          <View
            style={{ marginTop: -spacingY._5 }}
            className="flex-row items-center justify-center"
          >
            {/* Left line */}
            <View className="flex-1 h-[0.8px] bg-gray-300" />

            {/* Text */}
            <View className="px-3">
              <Typo size={14}>{t('or')}</Typo>
            </View>

            {/* Right line */}
            <View className="flex-1 h-[0.8px] bg-gray-300" />
          </View>
          <View style={{ marginTop: spacingY._20 }}>
            <Button onPress={signInWithGoogle} style={{backgroundColor: colors.neutral600}} loading={isLoading}>
              <Typo size={18} color={colors.neutral100} fontWeight={"700"}>
                {t('google')}
              </Typo>
            </Button>
          </View>
        </View>
      </KeyboardAvoidingView>
    </ScreenWrapper>
  );
};

export default RegisterScreen;

const styles = StyleSheet.create({
  enabled: {
    backgroundColor: colors.primary,
  },
  disabled: {
    backgroundColor: colors.neutral600,
  },
  donothing: {},
});
