import { View, TouchableOpacity, StyleSheet } from "react-native";
import React, { useEffect, useState } from "react";
import ScreenWrapper from "@/src/components/ScreenWrapper";
import Typo from "@/src/components/Typo";
import { colors, spacingY, spacingX } from "@/src/constants/theme";
import { verticalScale } from "@/src/utils/styling";
import Button from "@/src/components/Button";
import Animated, {
  FadeIn,
  FadeInDown,
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withSequence,
  withTiming,
} from "react-native-reanimated";
import { router } from "expo-router";
import { useTranslation } from "react-i18next";
import LanguageModal from "@/src/components/LangModel";
import AsyncStorage from "@react-native-async-storage/async-storage"

const WelcomeScreen = () => {
  const translateY = useSharedValue(0);
  const [langVisible, setLangVisible] = useState(false)
  const [selected, setSelected] = useState<string|null>('en')
  const { t, i18n } = useTranslation()


  const saveSelectedLanguage = async (langCode) => {
  try {
    await AsyncStorage.setItem("LANG", langCode); // ✅ store code like "en", "hi"
    i18n.changeLanguage(langCode); // ✅ update i18n immediately
  } catch (error) {
    console.log("Error saving language:", error);
  }
};

const getSelectedLanguage = async () => {
  try {
    const value = await AsyncStorage.getItem("LANG");
    if (value) {
      i18n.changeLanguage(value); // ✅ restore language on app start
      setSelected(value)
    }
  } catch (error) {
    console.log("Error reading language:", error);
  }
};

  

  useEffect(() => {
    getSelectedLanguage
    translateY.value = withRepeat(
      withSequence(
        withTiming(-10, { duration: 1500 }),
        withTiming(0, { duration: 1500 })
      ),
      -1,
      true
    );
  }, []);

  const hoverStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
  }));

  return (
    <ScreenWrapper>
      <View style={{ paddingTop: spacingY._7 }} className="flex-1 justify-between">
        {/* login button and image */}
        <View>
          <View
            style={{ marginRight: spacingX._20 }}
            className="self-end"
          >
            {/* <LanguageSelector/> */}
            {/* <LanguageSelector /> */}
          </View>
          {/* Hovering Image */}
          <Animated.Image
            entering={FadeIn.duration(2000)}
            style={[
              {
                height: verticalScale(300),
                marginTop: verticalScale(100),
                resizeMode: "contain",
              },
              hoverStyle,
            ]}
            className="w-[700] h-[400px] self-center"
            source={require("@/src/assets/images/welcome.png")}
          />

         

        </View>

        {/* Bottom content */}
        <View
          style={{
            paddingTop: verticalScale(30),
            paddingBottom: verticalScale(45),
            gap: spacingY._20,
            shadowColor: "white",
            shadowOffset: { width: 0, height: -10 },
            elevation: 10,
            shadowRadius: 25,
            shadowOpacity: 0.15,
            backgroundColor: colors.neutral900,
          }}
          className="items-center"
        >
          <TouchableOpacity onPress={()=>setLangVisible(true)} style={styles.btn}>
            <Typo style={{fontSize:verticalScale(12), textAlign:"center"}}>{t('select-lang')}</Typo>
          </TouchableOpacity>
          
          <LanguageModal langModalVisible={langVisible} setLangModalVisible={setLangVisible} onSelectLang={(x)=>{
            setSelected(x)
            saveSelectedLanguage(x)
            }} />


          <Animated.View
            entering={FadeInDown.duration(1000)
              .delay(500)
              .springify()
              .damping(16)}
            className="items-center"
          >
            <Typo style={{justifyContent:"center", textAlign: 'center'}} size={25} fontWeight={"800"}>
              {t('welcome-title')}
            </Typo>
          </Animated.View>

          <Animated.View
            entering={FadeInDown.duration(1000)
              .delay(600)
              .springify()
              .damping(15)}
            className="items-center gap-2"
          >
            <Typo style={{textAlign: 'center', width: 400}} color={colors.textLight} size={13}>
              {t('welcome-subTitle')}
            </Typo>
          </Animated.View>

          <Animated.View
            entering={FadeInDown.duration(1000)
              .delay(200)
              .springify()
              .damping(15)}
            style={{ paddingHorizontal: spacingX._25 }}
            className="w-[100%]"
          >
            <Button onPress={()=>router.push('/(app)/register')}>
              <Typo size={18} color={colors.black} fontWeight={"600"}>
                {t('started')}
              </Typo>
            </Button>
          </Animated.View>
        </View>
      </View>
    </ScreenWrapper>
  );
};

export default WelcomeScreen;
const styles = StyleSheet.create({
    btn: {
        width: verticalScale(150),
        height:verticalScale(50),
        borderWidth: 1,
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
        borderColor: colors.white
    }
})
