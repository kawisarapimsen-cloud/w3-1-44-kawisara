import { View, Text, Button, TextInput} from 'react-native'
import React from 'react'
import { useRouter } from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useState } from 'react'
import { red } from 'react-native-reanimated/lib/typescript/Colors'

export default function Cal() {
     const router = useRouter()
     const [side, setSidr] = useState(0)
     const [area, setArea] = useState(0)

     function CalArea() {
        var result = side * side
        setArea(result)
     }
    
  return (
   
    <SafeAreaView style={{gap:5, justifyContent:"center",flex : 1,backgroundColor:"FFD5D5", padding: 20}}>
      <View style={{display:'flex',height:'55%',width:'100%',backgroundColor:'white',padding:20,gap:15,borderRadius:10}}>
        <View style={{alignItems:"center"}}>
      <Text>คำนวณพื้นทีสี่เหลี่ยมจัตุรัส</Text>
      <Text>ขนาดของด้าน : {side}, พื้นที่สี่เหลี่ยมจัตุรัส : {area}</Text>
      </View>
      <TextInput

       style={{borderWidth : 1}}
        placeholder='กรอกขนาดของด้าน'
        value={side.toString()}

        onChangeText={(e) => setSidr(Number(e))}
        />
     <Button color={"#7132CA"} title='คำนวณ' onPress={() => CalArea()}/>
      <Button color={"#301CA0"} title='กลับหน้าหลัก' onPress={() => router.navigate("/")}/>
       </View>

    </SafeAreaView>
    
  )
}