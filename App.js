import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, LogBox, Alert } from 'react-native';
import { useEffect } from 'react';
import { getStorage } from "firebase/storage";


// import react Navigation
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// import AsyncStorage for local storage
import AsyncStorage from "@react-native-async-storage/async-storage";

// detects a network connection to fetch data from either the db or AsynStorage
import { useNetInfo } from '@react-native-community/netinfo';

// Create the navigator
const Stack = createNativeStackNavigator();

import { initializeApp } from "firebase/app";
import { getFirestore, enableNetwork, disableNetwork } from "firebase/firestore";
import { initializeAuth, getReactNativePersistence, getAuth } from "firebase/auth";
import ReactNativeAsyncStorage from "@react-native-async-storage/async-storage";

import Start from './components/Start';
import Chat from './components/Chat';
import MessagesList from './components/MessagesList';
import SettingsScreen from './components/SettingsScreen';
import SearchScreen from './components/SearchScreen';
import GroupsScreen from './components/GroupsScreen';
import NewChatScreen from './components/NewChatScreen';

// Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyABzplPbhYqGersTJqmlPdfyZpY41BZz8Q",
    authDomain: "chat-app-acb2a.firebaseapp.com",
    databaseURL: "https://chat-app-acb2a-default-rtdb.firebaseio.com",
    projectId: "chat-app-acb2a",
    storageBucket: "chat-app-acb2a.appspot.com",
    messagingSenderId: "566112619857",
    appId: "1:566112619857:web:f10e8d25c8f728595b9770"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Cloud Firestore and get a reference to the service
const db = getFirestore(app);

// Initialize Auth with React Native persistence (only once)
let auth;
try {
    auth = initializeAuth(app, {
        persistence: getReactNativePersistence(ReactNativeAsyncStorage),
    });
} catch (error) {
    // If auth is already initialized, get the existing instance
    if (error.code === 'auth/already-initialized') {
        auth = getAuth(app);
    } else {
        throw error;
    }
}

const App = () => {

    const netInfo = useNetInfo();

    const storage = getStorage(app);

    useEffect(() => {
        if (netInfo.isConnected === false) {
            Alert.alert("Connection lost")
            disableNetwork(db);
        } else if (netInfo.isConnected === true) {
            enableNetwork(db);
        }
    }, [netInfo.isConnected]);


    return (
        <NavigationContainer>
            <Stack.Navigator
                initialRouteName="Start"
            >
                <Stack.Screen
                    name="Start"
                    options={{ headerShown: false }}
                >
                    {props => <Start db={db} auth={auth} {...props} />}
                </Stack.Screen>
                <Stack.Screen
                    name="MessagesList"
                    options={{ headerShown: false }}
                >
                    {props => <MessagesList db={db} auth={auth} {...props} />}
                </Stack.Screen>
                <Stack.Screen
                    name="Chat"
                    options={{ headerShown: false }}
                >
                    {props => <Chat db={db} storage={storage} isConnected={netInfo.isConnected} {...props} />}
                </Stack.Screen>
                <Stack.Screen
                    name="Settings"
                    options={{ headerShown: false }}
                >
                    {props => <SettingsScreen {...props} />}
                </Stack.Screen>
                <Stack.Screen
                    name="Search"
                    options={{ headerShown: false }}
                >
                    {props => <SearchScreen {...props} />}
                </Stack.Screen>
                <Stack.Screen
                    name="Groups"
                    options={{ headerShown: false }}
                >
                    {props => <GroupsScreen {...props} />}
                </Stack.Screen>
                <Stack.Screen
                    name="NewChat"
                    options={{ headerShown: false }}
                >
                    {props => <NewChatScreen {...props} />}
                </Stack.Screen>
            </Stack.Navigator>
        </NavigationContainer>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
    },
});

export default App;