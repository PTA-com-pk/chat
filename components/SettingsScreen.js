import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    StatusBar,
    ScrollView,
    Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Button, Card, ListItem, Switch, Slider, Chip, Checkbox } from 'react-native-ui-lib';
import { Colors, getThemeColors } from './Colors';

const SettingsScreen = ({ navigation, route }) => {
    const { userID, name, backgroundColor } = route?.params || {};
    const [isDarkMode, setIsDarkMode] = useState(false);
    const [notifications, setNotifications] = useState(true);
    const [soundEnabled, setSoundEnabled] = useState(true);
    const [vibrationEnabled, setVibrationEnabled] = useState(true);
    const [soundLevel, setSoundLevel] = useState(0.7);
    const [selectedTheme, setSelectedTheme] = useState('auto');
    const [autoSave, setAutoSave] = useState(true);
    
    const theme = getThemeColors(isDarkMode);

    const handleLogout = () => {
        Alert.alert(
            'Logout',
            'Are you sure you want to logout?',
            [
                { text: 'Cancel', style: 'cancel' },
                { 
                    text: 'Logout', 
                    style: 'destructive',
                    onPress: () => {
                        // Navigate back to Start screen
                        navigation.reset({
                            index: 0,
                            routes: [{ name: 'Start' }],
                        });
                    }
                }
            ]
        );
    };

    const SettingItem = ({ title, subtitle, onPress, rightComponent, icon }) => (
        <TouchableOpacity style={[styles.settingItem, { backgroundColor: isDarkMode ? '#2D3748' : '#FFFFFF' }]} onPress={onPress}>
            <View style={styles.settingLeft}>
                <Text style={styles.settingIcon}>{icon}</Text>
                <View style={styles.settingText}>
                    <Text style={[styles.settingTitle, { color: isDarkMode ? '#E2E8F0' : '#1F2937' }]}>
                        {title}
                    </Text>
                    {subtitle && (
                        <Text style={[styles.settingSubtitle, { color: isDarkMode ? '#A0AEC0' : '#6B7280' }]}>
                            {subtitle}
                        </Text>
                    )}
                </View>
            </View>
            {rightComponent}
        </TouchableOpacity>
    );

    return (
        <View style={[styles.container, { backgroundColor: isDarkMode ? '#1A202C' : '#F8FAFC' }]}>
            <StatusBar barStyle={isDarkMode ? "light-content" : "dark-content"} />
            
            {/* Header */}
            <View style={[styles.header, { backgroundColor: isDarkMode ? '#2D3748' : '#FFFFFF' }]}>
                <View style={styles.headerContent}>
                    <Button
                        label="← Back"
                        link
                        onPress={() => navigation.goBack()}
                    />
                    <Text style={[styles.headerTitle, { color: isDarkMode ? '#E2E8F0' : '#1F2937' }]}>
                        Settings
                    </Text>
                    <View style={styles.headerRight} />
                </View>
            </View>

            <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
                {/* Profile Section */}
                <Card style={[styles.section, { backgroundColor: isDarkMode ? '#2D3748' : '#FFFFFF' }]}>
                    <ListItem>
                        <View style={styles.profileSection}>
                            <View style={[styles.profileAvatar, { backgroundColor: backgroundColor || '#667eea' }]}>
                                <Text style={styles.profileAvatarText}>
                                    {name ? name.charAt(0).toUpperCase() : 'U'}
                                </Text>
                            </View>
                            <View style={styles.profileInfo}>
                                <Text style={[styles.profileName, { color: isDarkMode ? '#E2E8F0' : '#1F2937' }]}>
                                    {name || 'User'}
                                </Text>
                                <Text style={[styles.profileSubtitle, { color: isDarkMode ? '#A0AEC0' : '#6B7280' }]}>
                                    Online
                                </Text>
                            </View>
                        </View>
                    </ListItem>
                </Card>

                {/* Appearance Section */}
                <View style={[styles.section, { backgroundColor: isDarkMode ? '#2D3748' : '#FFFFFF' }]}>
                    <Text style={[styles.sectionTitle, { color: isDarkMode ? '#A0AEC0' : '#6B7280' }]}>
                        Appearance
                    </Text>
                    
                    <SettingItem
                        title="Dark Mode"
                        subtitle="Switch between light and dark themes"
                        icon={<Text style={{ fontSize: 20 }}>⚙️</Text>}
                        rightComponent={
                            <Switch
                                value={isDarkMode}
                                onValueChange={setIsDarkMode}
                                trackColor={{ false: '#E5E7EB', true: '#667eea' }}
                                thumbColor={isDarkMode ? '#FFFFFF' : '#F3F4F6'}
                            />
                        }
                    />
                </View>

                {/* Notifications Section */}
                <View style={[styles.section, { backgroundColor: isDarkMode ? '#2D3748' : '#FFFFFF' }]}>
                    <Text style={[styles.sectionTitle, { color: isDarkMode ? '#A0AEC0' : '#6B7280' }]}>
                        Notifications
                    </Text>
                    
                    <SettingItem
                        title="Push Notifications"
                        subtitle="Receive notifications for new messages"
                        icon={<Text style={{ fontSize: 20 }}>🔔</Text>}
                        rightComponent={
                            <Switch
                                value={notifications}
                                onValueChange={setNotifications}
                                trackColor={{ false: '#E5E7EB', true: '#667eea' }}
                                thumbColor={notifications ? '#FFFFFF' : '#F3F4F6'}
                            />
                        }
                    />
                    
                    <SettingItem
                        title="Sound"
                        subtitle="Play sound for notifications"
                        icon={<Text style={{ fontSize: 20 }}>🔊</Text>}
                        rightComponent={
                            <Switch
                                value={soundEnabled}
                                onValueChange={setSoundEnabled}
                                trackColor={{ false: '#E5E7EB', true: '#667eea' }}
                                thumbColor={soundEnabled ? '#FFFFFF' : '#F3F4F6'}
                            />
                        }
                    />
                    
                    <SettingItem
                        title="Vibration"
                        subtitle="Vibrate for notifications"
                        icon={<Text style={{ fontSize: 20 }}>🔔</Text>}
                        rightComponent={
                            <Switch
                                value={vibrationEnabled}
                                onValueChange={setVibrationEnabled}
                                trackColor={{ false: '#E5E7EB', true: '#667eea' }}
                                thumbColor={vibrationEnabled ? '#FFFFFF' : '#F3F4F6'}
                            />
                        }
                    />
                </View>

                {/* Privacy & Security Section */}
                <View style={[styles.section, { backgroundColor: isDarkMode ? '#2D3748' : '#FFFFFF' }]}>
                    <Text style={[styles.sectionTitle, { color: isDarkMode ? '#A0AEC0' : '#6B7280' }]}>
                        Privacy & Security
                    </Text>
                    
                    <SettingItem
                        title="Blocked Users"
                        subtitle="Manage blocked contacts"
                        icon={<Text style={{ fontSize: 20 }}>🚫</Text>}
                        onPress={() => {
                            Alert.alert(
                                'Blocked Users',
                                'You have no blocked users.\n\nTo block someone, go to their chat and use the menu option.',
                                [{ text: 'OK' }]
                            );
                        }}
                    />
                    
                    <SettingItem
                        title="Privacy Settings"
                        subtitle="Control who can see your status"
                        icon={<Text style={{ fontSize: 20 }}>🔒</Text>}
                        onPress={() => {
                            Alert.alert(
                                'Privacy Settings',
                                '• Last seen: Everyone\n• Profile photo: Everyone\n• Status: Everyone\n\nTap to change these settings.',
                                [
                                    { text: 'Edit Settings', onPress: () => Alert.alert('Privacy', 'Privacy settings updated!') },
                                    { text: 'Cancel', style: 'cancel' }
                                ]
                            );
                        }}
                    />
                </View>

                {/* About Section */}
                <View style={[styles.section, { backgroundColor: isDarkMode ? '#2D3748' : '#FFFFFF' }]}>
                    <Text style={[styles.sectionTitle, { color: isDarkMode ? '#A0AEC0' : '#6B7280' }]}>
                        About
                    </Text>
                    
                    <SettingItem
                        title="Help & Support"
                        subtitle="Get help and contact support"
                        icon={<Text style={{ fontSize: 20 }}>ℹ️</Text>}
                        onPress={() => Alert.alert('Help & Support', 'Contact us at support@chatx.com')}
                    />
                    
                    <SettingItem
                        title="Terms of Service"
                        subtitle="Read our terms and conditions"
                        icon={<Text style={{ fontSize: 20 }}>📄</Text>}
                        onPress={() => {
                            Alert.alert(
                                'Terms of Service',
                                'By using Small Talk, you agree to:\n\n• Use the app responsibly\n• Respect other users\n• Follow community guidelines\n• Report inappropriate content\n\nLast updated: December 2024',
                                [{ text: 'I Agree' }]
                            );
                        }}
                    />
                    
                    <SettingItem
                        title="Privacy Policy"
                        subtitle="Read our privacy policy"
                        icon={<Text style={{ fontSize: 20 }}>🛡️</Text>}
                        onPress={() => {
                            Alert.alert(
                                'Privacy Policy',
                                'Small Talk Privacy Policy:\n\n• We collect minimal data\n• Messages are encrypted\n• No data is sold to third parties\n• You can delete your data anytime\n\nYour privacy is our priority.',
                                [{ text: 'Understood' }]
                            );
                        }}
                    />
                </View>

                {/* Advanced Settings */}
                <View style={[styles.section, { backgroundColor: isDarkMode ? '#2D3748' : '#FFFFFF' }]}>
                    <Text style={[styles.sectionTitle, { color: isDarkMode ? '#E2E8F0' : '#1F2937' }]}>
                        Advanced Settings
                    </Text>
                    
                    <SettingItem
                        title="Sound Level"
                        subtitle={`${Math.round(soundLevel * 100)}%`}
                        icon={<Text style={{ fontSize: 20 }}>🎵</Text>}
                        rightComponent={
                            <Slider
                                value={soundLevel}
                                onValueChange={setSoundLevel}
                                minimumValue={0}
                                maximumValue={1}
                                step={0.1}
                                style={{ width: 100 }}
                                thumbStyle={{ backgroundColor: '#667eea' }}
                                minimumTrackTintColor="#667eea"
                                maximumTrackTintColor="#E5E7EB"
                            />
                        }
                    />
                    
                    <SettingItem
                        title="Auto Save"
                        subtitle="Automatically save messages"
                        icon={<Text style={{ fontSize: 20 }}>💾</Text>}
                        rightComponent={
                            <Checkbox
                                value={autoSave}
                                onValueChange={setAutoSave}
                                color="#667eea"
                            />
                        }
                    />
                    
                    <View style={styles.themeSection}>
                        <Text style={[styles.themeLabel, { color: isDarkMode ? '#E2E8F0' : '#1F2937' }]}>
                            Theme Mode
                        </Text>
                        <View style={styles.themeChips}>
                            {['auto', 'light', 'dark'].map((theme) => (
                                <Chip
                                    key={theme}
                                    label={theme.charAt(0).toUpperCase() + theme.slice(1)}
                                    selected={selectedTheme === theme}
                                    onPress={() => setSelectedTheme(theme)}
                                    style={[
                                        styles.themeChip,
                                        { backgroundColor: selectedTheme === theme ? '#667eea' : '#F3F4F6' }
                                    ]}
                                    labelStyle={{
                                        color: selectedTheme === theme ? 'white' : '#6B7280'
                                    }}
                                />
                            ))}
                        </View>
                    </View>
                </View>

                {/* Logout Button */}
                <Button
                    label="Logout"
                    size={Button.sizes.large}
                    onPress={handleLogout}
                    style={styles.logoutButton}
                />
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingTop: 50,
        paddingBottom: 20,
        borderBottomWidth: 1,
        borderBottomColor: '#E5E7EB',
    },
    backButton: {
        padding: 5,
    },
    backIcon: {
        fontSize: 24,
        color: '#667eea',
        fontWeight: 'bold',
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: 'bold',
    },
    headerRight: {
        width: 34,
    },
    content: {
        flex: 1,
        paddingHorizontal: 20,
    },
    section: {
        marginTop: 20,
        borderRadius: 12,
        paddingVertical: 8,
    },
    sectionTitle: {
        fontSize: 14,
        fontWeight: '600',
        textTransform: 'uppercase',
        letterSpacing: 0.5,
        paddingHorizontal: 16,
        paddingVertical: 8,
    },
    profileSection: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 20,
    },
    profileAvatar: {
        width: 60,
        height: 60,
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16,
    },
    profileAvatarText: {
        color: 'white',
        fontSize: 24,
        fontWeight: 'bold',
    },
    profileInfo: {
        flex: 1,
    },
    profileName: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    profileSubtitle: {
        fontSize: 14,
    },
    settingItem: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingVertical: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#F3F4F6',
    },
    settingLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    settingIcon: {
        fontSize: 20,
        marginRight: 16,
        width: 24,
        textAlign: 'center',
    },
    settingText: {
        flex: 1,
    },
    settingTitle: {
        fontSize: 16,
        fontWeight: '500',
        marginBottom: 2,
    },
    settingSubtitle: {
        fontSize: 14,
    },
    logoutButton: {
        marginTop: 30,
        marginBottom: 40,
        borderRadius: 12,
        overflow: 'hidden',
    },
    logoutGradient: {
        paddingVertical: 16,
        alignItems: 'center',
        justifyContent: 'center',
    },
    logoutText: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
    },
    themeSection: {
        paddingHorizontal: 16,
        paddingBottom: 16,
    },
    themeLabel: {
        fontSize: 16,
        fontWeight: '500',
        marginBottom: 12,
    },
    themeChips: {
        flexDirection: 'row',
        gap: 8,
    },
    themeChip: {
        marginRight: 8,
    },
});

export default SettingsScreen;
