import React from "react";
import { useState } from "react";
import {View,Text,TextInput,Linking,TouchableOpacity,StyleSheet} from "react-native";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";

const Lienprofil= () =>{
    const[lien,setLien]= useState('');
    const ouvrirlien = () =>{
        if(lien){
            Linking.openURL(lien.startsWith('http')? lien: `https://${lien}`);
        }
    };
    return(
        <View style={styles.container}>
            <Icon name="link" size={30} color="#007AFF"/>
                <TextInput
                placeholder="linkedin.com/in/tonprofil"
                value={lien}
                onChangeText={setLien}
                style={styles.input}
                />
                {lien !== ''&&(
                    <TouchableOpacity onPress={ouvrirlien}>
                        <Text style={styles.lien}>{lien}</Text>
                    </TouchableOpacity>
                )}
        </View>
    );
};

const styles= StyleSheet.create({
    container:{
        top:70,
        flexDirection:'row',
        alignItems:'center'
    },
    input:{
        borderWidth:1,
        borderColor:'#ccc',
        borderRadius:8,
        padding:10,
        marginBottom:10,
    },
    lien:{
        color:'white',
        textDecorationColor:'underline',
    },
    label:{
        fontSize:16,
        marginBottom:8,
    }
});

export default Lienprofil;