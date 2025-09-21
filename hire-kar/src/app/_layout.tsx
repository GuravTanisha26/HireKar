import { router, Slot, Stack, useSegments } from "expo-router";
import "@/global.css"
import { ClerkProvider} from "@clerk/clerk-expo"
import { tokenCache } from '@clerk/clerk-expo/token-cache'
import { I18nextProvider } from "react-i18next";
import "@/src/i18n/i18n"
import { useEffect } from "react";
import { AuthContextProvider } from "../context/AuthContext";


export default function RootLayout() {
  return (
    <AuthContextProvider>
      <Slot/>
    </AuthContextProvider>
  );
}
