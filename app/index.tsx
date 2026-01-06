import { View, Text, Button } from 'react-native'
import React from 'react'
import { useRouter } from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context'
export default function App() {

    const router = useRouter()

  return (
    <SafeAreaView  style={{gap:5, justifyContent:"center",flex:1,backgroundColor:"#FFD5D5",padding: 20}}>
 <View style={{display:'flex',height:'30%',width:'100%',backgroundColor:'white',padding:20,gap:15,borderRadius:10,alignItems:"center"}}>
      <Text style={{fontSize:20}}>โปรแกรมคำนวณ</Text>
      <Button title='หน้าคำนวณพื้นที่สี่เหลี่ยมจัตุรัส' onPress={() => router.navigate("/Cal")}/>
      <Button title='เส้นรอบรูปสี่เหลี่ยมคางหมู' onPress={() => router.navigate("/Cal2")}/>
    </View>
    </SafeAreaView>
   
  )
}