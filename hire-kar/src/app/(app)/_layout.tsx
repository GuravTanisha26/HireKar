import { View, Text, ActivityIndicator } from 'react-native'
import React, { useEffect, useState } from 'react'
import { router, Slot, Stack, useSegments } from 'expo-router'
import BlobBackground from '@/src/components/Blob'
import { GoogleSignin } from '@react-native-google-signin/google-signin'
import { useAuth } from '@/src/context/AuthContext'

const AppLayout = () => {
  const {isAuthenticated, loading} = useAuth()
  const [showLoader, setShowLoader] = useState(true);

  useEffect(()=>{


  GoogleSignin.configure({
    webClientId: "620447701501-tca1u8562k4pj39227nsb6b40srvf4qh.apps.googleusercontent.com"
  })
  const timer = setTimeout(() => setShowLoader(false), 2000);

    return () => clearTimeout(timer);
},[])


if (loading|| showLoader) {
      return(
          <BlobBackground/>
      )

}

  return (
    <Stack screenOptions={{headerShown: false}}>
      <Stack.Protected guard={isAuthenticated}>
         <Stack.Screen name='(tabs)' options={{animation:'simple_push'}} /> 
      </Stack.Protected>
      <Stack.Protected guard={!isAuthenticated}>
          <Stack.Screen name='welcome' />
        <Stack.Screen name='register' options={{animation:'slide_from_bottom'}} /> 
      </Stack.Protected>
    </Stack>
  )
}

export default AppLayout