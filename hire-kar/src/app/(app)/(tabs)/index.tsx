import { View, Text } from 'react-native'
import React, { useEffect } from 'react'
import auth from '@react-native-firebase/auth'
import Button from '@/src/components/Button'
import Typo from '@/src/components/Typo'
import { GoogleSignin } from '@react-native-google-signin/google-signin'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { router } from 'expo-router'
import { useAuth } from '@/src/context/AuthContext'

const Home = () => {
  const {signOut } = useAuth()
  return (
    <View>
      <Text>Tanisha madarchod </Text>
      <Button onPress={signOut}>
        <Typo>Logout</Typo>
      </Button>
    </View>
  )
}

export default Home