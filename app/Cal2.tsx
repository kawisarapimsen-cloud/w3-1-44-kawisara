import { View, Text, Button, TextInput} from 'react-native'
import React from 'react'
import { useRouter } from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useState } from 'react'
import { red } from 'react-native-reanimated/lib/typescript/Colors'

export default function Cal2() {
     const router = useRouter()
     const [side, setSide1] = useState(0)
     const [side2, setSide2] = useState(0)
     const [side3, setSide3] = useState(0)
     const [side4, setSide4] = useState(0)
     const [area, setArea] = useState(0)

     function CalArea() {
        var result = side + side2 + side3 + side4
        setArea(result)
     }
    
  return (
   
    <SafeAreaView style={{gap:5, justifyContent:"center",flex:1,backgroundColor:"#FFD5D5",padding: 20}}>
      <View style={{display:'flex',height:'55%',width:'100%',backgroundColor:'white',padding:20,gap:15,borderRadius:10}}>
        <View style={{alignItems:"center"}}>
      <Text style={{fontSize:20,fontWeight:100}}>คำนวณเส้นรอบรูปสี่เหลี่ยมคางหมู</Text>
      <Text>ขนาดของแต่ละด้าน : {side}, ขนาดของด้านหลัง : {area}</Text>
      </View>
      <TextInput
       style={{borderWidth : 1}}
        placeholder='กรอกขนาดของด้านหน้า'
        value={side.toString()}
        onChangeText={(e) => setSide1(Number(e))}
        /> 
      <TextInput
       style={{borderWidth : 1}}
        placeholder='กรอกขนาดของด้านหลัง'
        value={side2.toString()}
        onChangeText={(e) => setSide2(Number(e))}
        /> 
      <TextInput
       style={{borderWidth : 1}}
        placeholder='กรอกขนาดของด้านข้าง1'
        value={side3.toString()}
        onChangeText={(e) => setSide3(Number(e))}
        /> 
      <TextInput
       style={{borderWidth : 1}}
        placeholder='กรอกขนาดของด้านข้าง2'
        value={side4.toString()}
        onChangeText={(e) => setSide4(Number(e))}
        /> 
     <Button  title='คำนวณ' onPress={() => CalArea()}/>
     <Button title='กลับหน้าหลัก' onPress={() => router.navigate("/")} />
      </View>
    </SafeAreaView>
    
  )
}