import { useState } from 'react'
import {Switch, Text, View} from 'react-native'
import { StatusBar } from 'expo-status-bar';
export default function LoginScreen(){
    
    const [isEnable, setIsEnabled] = useState(false);
    const toggleSwitch = () => setIsEnabled(previousState => !previousState);

    return (
        <View
            style={
                {
                    flex: 1,
                    justifyContent: "center",
                    alignItems: "center"
                }
            }
            >
            <Switch
                trackColor={{false: "#767577", true: "#81b0ff"}}
                thumbColor={isEnable? "#f5dd4b": "#f4f3f4"}
                onValueChange={toggleSwitch}
                value={isEnable}
            />
            <StatusBar style="dark"/>
        </View>
        
    )
}