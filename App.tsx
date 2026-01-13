



import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import {GoogleSignin} from '@react-native-google-signin/google-signin'

GoogleSignin.configure({
  webClientId:'REDACTED_GOOGLE_CLIENT_ID',
  forceCodeForRefreshToken:true,
  offlineAccess:false
})

const App = () => {
  return (
    <View>
      <Text>App</Text>
    </View>
  )
}

export default App

const styles = StyleSheet.create({})