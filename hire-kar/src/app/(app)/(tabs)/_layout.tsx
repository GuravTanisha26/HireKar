import { Platform, View } from "react-native";
import React from "react";
import { Tabs } from "expo-router";
import { useUser } from "@clerk/clerk-expo";
import {
  UserCircleDashedIcon,
  WalletIcon,
  ChartDonutIcon,
  HouseLineIcon,
  HouseIcon,
  WrenchIcon,
  ChatCenteredDotsIcon,
  ChatCircleDotsIcon,
} from "phosphor-react-native";
import { colors } from "@/src/constants/theme";
import { PlatformPressable } from "@react-navigation/elements";
import { verticalScale } from "@/src/utils/styling";

const TabLayout = () => {

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false, // 🚀 remove labels
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.neutral500,
        tabBarStyle: {
          backgroundColor: colors.neutral800,
          borderTopWidth: 1,
          width: '100%',
          height: Platform.OS == 'ios'? verticalScale(73): verticalScale(55),
          paddingTop: 10,
          borderColor: colors.neutral700
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          tabBarIcon: ({ color, size }) => (
            <HouseIcon size={35} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="chat"
        options={{
          tabBarIcon: ({ color, size }) => (
            <ChatCircleDotsIcon size={35} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="groups"
        options={{
          tabBarIcon: ({ color, size }) => (
            <WrenchIcon size={35}  color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          tabBarIcon: ({ color, size }) => (
            <UserCircleDashedIcon size={35} color={color} />
          ),
        }}
      />
    </Tabs>
  );
};

export default TabLayout;
