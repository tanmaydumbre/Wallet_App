import { Redirect } from "expo-router";
import {useUser} from '@clerk/clerk-expo';
import { Stack } from "expo-router/stack";
import { RefreshControl } from "react-native";



export default function Layout() {
    const {isSignedIn,isLoaded} = useUser();

    if (!isLoaded) return null;

    if (!isSignedIn) return <Redirect href={"/sign-in"} />;

    return <Stack screenOptions={{headerShown:false}} />
}