import { useState } from 'react';
import { StyleSheet, View, Text, TextInput, TouchableOpacity, Alert, Dimensions, StatusBar } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { signInAnonymously } from "firebase/auth";
import { Button, TextField, Card, Switch, Chip, Slider } from 'react-native-ui-lib';
import { Colors, getThemeColors } from './Colors';

const { width, height } = Dimensions.get('window');

const Start = ({ navigation, auth }) => {
    const [name, setName] = useState('');
    const [selectedColor, setSelectedColor] = useState(Colors.primary);
    const [notifications, setNotifications] = useState(true);
    const [soundLevel, setSoundLevel] = useState(0.7);
    const [isDarkMode, setIsDarkMode] = useState(false);
    
    const theme = getThemeColors(isDarkMode);

    const signInUser = () => {
        if (!name.trim()) {
            Alert.alert("Please enter your name");
            return;
        }
        
        // Save preferences
        const userPreferences = {
            notifications: notifications,
            soundLevel: soundLevel,
            theme: selectedColor
        };
        
        signInAnonymously(auth).then(res => {
            // Add a welcome message
            const welcomeMessages = [
                `Welcome to Small Talk, ${name}! 🎉`,
                `Hey ${name}! Ready to chat? 💬`,
                `Welcome ${name}! Let's start chatting! 🚀`,
                `Hi ${name}! Great to have you here! ✨`
            ];
            const randomWelcome = welcomeMessages[Math.floor(Math.random() * welcomeMessages.length)];
            
            // Show preferences confirmation
            if (notifications) {
                Alert.alert(
                    'Welcome!',
                    `Hi ${name}! Your preferences have been saved:\n\n• Notifications: ${notifications ? 'Enabled' : 'Disabled'}\n• Sound Level: ${Math.round(soundLevel * 100)}%\n• Theme: ${selectedColor}\n\nLet's start chatting!`,
                    [{ text: 'Start Chatting', onPress: () => {
                        navigation.navigate("MessagesList", { 
                            userID: res.user.uid, 
                            name: name, 
                            backgroundColor: selectedColor,
                            welcomeMessage: randomWelcome,
                            preferences: userPreferences
                        });
                    }}]
                );
            } else {
                navigation.navigate("MessagesList", { 
                    userID: res.user.uid, 
                    name: name, 
                    backgroundColor: selectedColor,
                    welcomeMessage: randomWelcome,
                    preferences: userPreferences
                });
            }
        }).catch((err) => {
            Alert.alert("Unable to sign in, try again later")
        });
    }

    const colorOptions = [
        { color: Colors.primary, name: 'Blue' },
        { color: Colors.secondary, name: 'Purple' },
        { color: Colors.accent, name: 'Orange' },
        { color: Colors.success, name: 'Green' },
        { color: Colors.error, name: 'Red' },
        { color: '#8E8E93', name: 'Gray' }
    ];

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />
            
            {/* Modern gradient background */}
            <LinearGradient
                colors={[Colors.gradientStart, Colors.gradientEnd]}
                style={styles.gradientBackground}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
            >
                {/* Main content */}
                <View style={styles.contentContainer}>
                    {/* App title with modern typography */}
                    <View style={styles.titleContainer}>
                        <Text style={styles.appTitle}>Small Talk</Text>
                        <Text style={styles.appSubtitle}>Connect • Chat • Share</Text>
                    </View>

                        {/* Modern card design */}
                        <Card style={[styles.card, { backgroundColor: theme.surface }]}>
                            <Text style={styles.welcomeText}>Welcome!</Text>
                            <Text style={styles.descriptionText}>
                                Enter your name and choose a theme to start chatting
                            </Text>

                            {/* Modern input field */}
                            <View style={styles.inputContainer}>
                                <TextField
                                    value={name}
                                    onChangeText={setName}
                                    placeholder="What should we call you?"
                                    style={styles.modernInput}
                                />
                            </View>

                        {/* Color selection with modern design */}
                        <View style={styles.colorSection}>
                            <Text style={styles.colorLabel}>Choose your theme</Text>
                            <View style={styles.colorGrid}>
                                {colorOptions.map((option) => (
                                    <Chip
                                        key={option.color}
                                        label={option.name}
                                        selected={selectedColor === option.color}
                                        onPress={() => setSelectedColor(option.color)}
                                        style={[
                                            styles.colorChip,
                                            { backgroundColor: selectedColor === option.color ? option.color : theme.backgroundSecondary }
                                        ]}
                                        labelStyle={{
                                            color: selectedColor === option.color ? 'white' : theme.textSecondary
                                        }}
                                    />
                                ))}
                            </View>
                        </View>

                        {/* Preferences Section */}
                        <View style={styles.preferencesSection}>
                            <Text style={styles.preferencesLabel}>Preferences</Text>
                            
                            {/* Notifications Toggle */}
                            <View style={styles.preferenceRow}>
                                <Text style={styles.preferenceLabel}>Enable Notifications</Text>
                                <Switch
                                    value={notifications}
                                    onValueChange={setNotifications}
                                    onColor={Colors.primary}
                                    offColor={theme.border}
                                />
                            </View>

                            {/* Sound Level Slider */}
                            <View style={styles.preferenceRow}>
                                <Text style={styles.preferenceLabel}>Sound Level: {Math.round(soundLevel * 100)}%</Text>
                                <Slider
                                    value={soundLevel}
                                    onValueChange={setSoundLevel}
                                    minimumValue={0}
                                    maximumValue={1}
                                    step={0.1}
                                    style={styles.slider}
                                    thumbStyle={{ backgroundColor: Colors.primary }}
                                    minimumTrackTintColor={Colors.primary}
                                    maximumTrackTintColor={theme.border}
                                />
                            </View>
                        </View>

                            {/* Modern button with gradient */}
                            <Button
                                label="Start Chatting"
                                size={Button.sizes.large}
                                onPress={signInUser}
                                style={styles.modernButton}
                            />
                        </Card>
                </View>
            </LinearGradient>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    gradientBackground: {
        flex: 1,
        width: '100%',
        height: '100%',
    },
    contentContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingTop: 60,
    },
    titleContainer: {
        alignItems: 'center',
        marginBottom: 40,
    },
    appTitle: {
        fontSize: 42,
        fontWeight: '800',
        color: 'white',
        textAlign: 'center',
        letterSpacing: 1,
        textShadowColor: 'rgba(0, 0, 0, 0.3)',
        textShadowOffset: { width: 0, height: 2 },
        textShadowRadius: 4,
    },
    appSubtitle: {
        fontSize: 16,
        color: 'rgba(255, 255, 255, 0.8)',
        textAlign: 'center',
        marginTop: 8,
        letterSpacing: 0.5,
    },
    card: {
        borderRadius: 24,
        padding: 32,
        width: '100%',
        maxWidth: 400,
        shadowColor: Colors.primary,
        shadowOffset: {
            width: 0,
            height: 10,
        },
        shadowOpacity: 0.15,
        shadowRadius: 20,
        elevation: 10,
    },
    welcomeText: {
        fontSize: 28,
        fontWeight: '700',
        color: Colors.textPrimary,
        textAlign: 'center',
        marginBottom: 8,
    },
    descriptionText: {
        fontSize: 16,
        color: Colors.textSecondary,
        textAlign: 'center',
        marginBottom: 32,
        lineHeight: 24,
    },
    inputContainer: {
        marginBottom: 32,
    },
    modernInput: {
        backgroundColor: Colors.backgroundSecondary,
        borderRadius: 16,
        paddingHorizontal: 20,
        paddingVertical: 16,
        fontSize: 16,
        color: Colors.textPrimary,
        borderWidth: 2,
        borderColor: Colors.border,
        textAlign: 'center',
    },
    colorSection: {
        marginBottom: 32,
    },
    colorLabel: {
        fontSize: 18,
        fontWeight: '600',
        color: Colors.textPrimary,
        textAlign: 'center',
        marginBottom: 20,
    },
    colorGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'center',
        gap: 12,
    },
    modernColorOption: {
        width: 50,
        height: 50,
        borderRadius: 25,
        marginHorizontal: 6,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 4,
        },
        shadowOpacity: 0.15,
        shadowRadius: 8,
        elevation: 5,
    },
    selectedColorOption: {
        transform: [{ scale: 1.1 }],
        shadowOpacity: 0.3,
        shadowRadius: 12,
        elevation: 8,
    },
    checkmark: {
        width: 24,
        height: 24,
        borderRadius: 12,
        backgroundColor: 'rgba(0, 0, 0, 0.2)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    checkmarkText: {
        color: 'white',
        fontSize: 14,
        fontWeight: 'bold',
    },
    modernButton: {
        borderRadius: 16,
        overflow: 'hidden',
        shadowColor: Colors.primary,
        shadowOffset: {
            width: 0,
            height: 6,
        },
        shadowOpacity: 0.2,
        shadowRadius: 12,
        elevation: 8,
    },
    colorChip: {
        marginHorizontal: 4,
        marginVertical: 4,
    },
    preferencesSection: {
        marginBottom: 32,
    },
    preferencesLabel: {
        fontSize: 18,
        fontWeight: '600',
        color: Colors.textPrimary,
        textAlign: 'center',
        marginBottom: 20,
    },
    preferenceRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
        paddingHorizontal: 8,
    },
    preferenceLabel: {
        fontSize: 16,
        color: Colors.textPrimary,
        flex: 1,
    },
    slider: {
        width: 120,
        height: 40,
    },
    buttonGradient: {
        paddingVertical: 18,
        paddingHorizontal: 32,
        alignItems: 'center',
        justifyContent: 'center',
    },
    buttonText: {
        color: 'white',
        fontSize: 18,
        fontWeight: '700',
        letterSpacing: 0.5,
    },
});

export default Start;