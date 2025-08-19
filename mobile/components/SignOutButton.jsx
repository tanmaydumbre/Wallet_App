import { Alert, Text, TouchableOpacity } from "react-native";
import * as Linking from "expo-linking";
import { useClerk } from "@clerk/clerk-expo";
import { styles } from "../assets/styles/home.styles";
import { Ionicons } from "@expo/vector-icons";
import { Colors } from "react-native/Libraries/NewAppScreen";

export const SignOutButton = () => {
    const {signOut} = useClerk();

    const handleSignOut = async () => {
       Alert.alert("LogOut","Are you sure you want to logout?",[
        {text:"Cancel",style:"cancel"},
        {text:"LogOut",style:"destructive",onPress:signOut}

       ])
    };
    return (
        <TouchableOpacity style={styles.logoutButton} onPress={handleSignOut}>
            <Ionicons name="log-out-outline" size={22} color={Colors.Textext}/>
        </TouchableOpacity>
    );
}