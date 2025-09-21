import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    StatusBar,
    TextInput,
    FlatList,
    Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Button, TextField } from 'react-native-ui-lib';
import { Colors, getThemeColors } from './Colors';

const NewChatScreen = ({ navigation, route }) => {
    const { userID, name, backgroundColor } = route?.params || {};
    const [searchQuery, setSearchQuery] = useState('');
    const [isDarkMode, setIsDarkMode] = useState(false);
    
    const theme = getThemeColors(isDarkMode);

    // Sample contacts data
    const sampleContacts = [
        { id: '1', name: 'kevin.eth', status: 'Online', avatar: '🐵' },
        { id: '2', name: 'druids.eth', status: 'Last seen 2 hours ago', avatar: '💀' },
        { id: '3', name: 'minari.sol', status: 'Online', avatar: '🎩' },
        { id: '4', name: 'Anthony (Web3.io)', status: 'Last seen yesterday', avatar: '🐨' },
        { id: '5', name: 'Sarah Chen', status: 'Online', avatar: '👧' },
        { id: '6', name: 'Mike Johnson', status: 'Last seen 1 week ago', avatar: '👨‍💻' },
        { id: '7', name: 'Emma Wilson', status: 'Online', avatar: '👩‍💼' },
        { id: '8', name: 'Alex Rodriguez', status: 'Last seen 3 days ago', avatar: '⚔️' },
    ];

    const filteredContacts = sampleContacts.filter(contact =>
        contact.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const getAvatarColor = (id) => {
        const colors = ['#667eea', '#f093fb', '#4facfe', '#43e97b', '#fa709a', '#ffecd2', '#a8edea', '#fed6e3'];
        return colors[id.charCodeAt(0) % colors.length];
    };

    const handleContactPress = (contact) => {
        navigation.navigate('Chat', {
            userID: userID,
            name: name,
            backgroundColor: backgroundColor,
            chatWith: contact.name,
            chatWithId: contact.id,
        });
    };

    const renderContactItem = ({ item }) => (
        <TouchableOpacity
            style={[styles.contactItem, { backgroundColor: isDarkMode ? '#2D3748' : '#FFFFFF' }]}
            onPress={() => handleContactPress(item)}
        >
            <View style={[styles.contactAvatar, { backgroundColor: getAvatarColor(item.id) }]}>
                <Text style={styles.contactAvatarText}>{item.avatar}</Text>
            </View>
            
            <View style={styles.contactInfo}>
                <Text style={[styles.contactName, { color: isDarkMode ? '#E2E8F0' : '#1F2937' }]}>
                    {item.name}
                </Text>
                <Text style={[styles.contactStatus, { color: isDarkMode ? '#A0AEC0' : '#6B7280' }]}>
                    {item.status}
                </Text>
            </View>
            
            <TouchableOpacity
                style={styles.startChatButton}
                onPress={() => handleContactPress(item)}
            >
                <LinearGradient
                    colors={['#667eea', '#764ba2']}
                    style={styles.startChatGradient}
                >
                    <Text style={styles.startChatText}>Chat</Text>
                </LinearGradient>
            </TouchableOpacity>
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
                        New Chat
                    </Text>
                    <View style={styles.headerRight} />
                </View>
            </View>

            {/* Search Input */}
            <View style={[styles.searchContainer, { backgroundColor: isDarkMode ? '#2D3748' : '#F8FAFC' }]}>
                <TextField
                    placeholder="Search contacts..."
                    value={searchQuery}
                    onChangeText={setSearchQuery}
                    style={styles.searchInput}
                />
            </View>

            {/* Quick Actions */}
            <View style={[styles.quickActionsContainer, { backgroundColor: isDarkMode ? '#2D3748' : '#FFFFFF' }]}>
                <Text style={[styles.quickActionsTitle, { color: isDarkMode ? '#A0AEC0' : '#6B7280' }]}>
                    Quick Actions
                </Text>
                <View style={styles.quickActionsRow}>
                    <TouchableOpacity
                        style={[styles.quickActionButton, { backgroundColor: isDarkMode ? '#4A5568' : '#F3F4F6' }]}
                        onPress={() => {
                            Alert.prompt(
                                'Create Group',
                                'Enter group name:',
                                [
                                    { text: 'Cancel', style: 'cancel' },
                                    { 
                                        text: 'Create', 
                                        onPress: (groupName) => {
                                            if (groupName && groupName.trim()) {
                                                Alert.alert('Success', `Group "${groupName}" created successfully!`);
                                            } else {
                                                Alert.alert('Error', 'Please enter a valid group name');
                                            }
                                        }
                                    }
                                ],
                                'plain-text'
                            );
                        }}
                    >
                        <Text style={{ fontSize: 20 }}>👥</Text>
                        <Text style={[styles.quickActionText, { color: isDarkMode ? '#E2E8F0' : '#1F2937' }]}>
                            New Group
                        </Text>
                    </TouchableOpacity>
                    
                    <TouchableOpacity
                        style={[styles.quickActionButton, { backgroundColor: isDarkMode ? '#4A5568' : '#F3F4F6' }]}
                        onPress={() => {
                            Alert.alert(
                                'Scan QR Code',
                                'QR Code Scanner:\n\n• Point camera at QR code\n• Automatically detect contacts\n• Add new friends instantly\n\nScanner will open in a new screen.',
                                [
                                    { text: 'Open Scanner', onPress: () => Alert.alert('Scanner', 'QR Scanner opened!') },
                                    { text: 'Cancel', style: 'cancel' }
                                ]
                            );
                        }}
                    >
                        <Text style={{ fontSize: 20 }}>📱</Text>
                        <Text style={[styles.quickActionText, { color: isDarkMode ? '#E2E8F0' : '#1F2937' }]}>
                            Scan QR
                        </Text>
                    </TouchableOpacity>
                    
                    <TouchableOpacity
                        style={[styles.quickActionButton, { backgroundColor: isDarkMode ? '#4A5568' : '#F3F4F6' }]}
                        onPress={() => {
                            Alert.alert(
                                'Invite Friends',
                                'Share Small Talk with friends:\n\n• Send invitation link\n• Share via social media\n• Copy invitation code\n• Earn rewards for referrals',
                                [
                                    { text: 'Share Link', onPress: () => Alert.alert('Shared', 'Invitation link copied to clipboard!') },
                                    { text: 'Copy Code', onPress: () => Alert.alert('Copied', 'Invitation code: SMALLTALK2024') },
                                    { text: 'Cancel', style: 'cancel' }
                                ]
                            );
                        }}
                    >
                        <Text style={{ fontSize: 20 }}>📤</Text>
                        <Text style={[styles.quickActionText, { color: isDarkMode ? '#E2E8F0' : '#1F2937' }]}>
                            Invite
                        </Text>
                    </TouchableOpacity>
                </View>
            </View>

            {/* Contacts List */}
            <View style={styles.contactsSection}>
                <Text style={[styles.contactsTitle, { color: isDarkMode ? '#A0AEC0' : '#6B7280' }]}>
                    Contacts ({filteredContacts.length})
                </Text>
                
                <FlatList
                    data={filteredContacts}
                    renderItem={renderContactItem}
                    keyExtractor={(item) => item.id}
                    style={styles.contactsList}
                    showsVerticalScrollIndicator={false}
                    ListEmptyComponent={
                        <View style={styles.emptyState}>
                            <Text style={styles.emptyIcon}>👥</Text>
                            <Text style={[styles.emptyTitle, { color: isDarkMode ? '#E2E8F0' : '#1F2937' }]}>
                                No contacts found
                            </Text>
                            <Text style={[styles.emptySubtitle, { color: isDarkMode ? '#A0AEC0' : '#6B7280' }]}>
                                Try searching with different keywords
                            </Text>
                        </View>
                    }
                />
            </View>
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
    searchContainer: {
        paddingHorizontal: 20,
        paddingVertical: 16,
    },
    searchInputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#E5E7EB',
    },
    searchIcon: {
        fontSize: 16,
        marginRight: 12,
        color: '#9CA3AF',
    },
    searchInput: {
        flex: 1,
        fontSize: 16,
    },
    quickActionsContainer: {
        marginHorizontal: 20,
        marginBottom: 20,
        padding: 16,
        borderRadius: 12,
    },
    quickActionsTitle: {
        fontSize: 14,
        fontWeight: '600',
        marginBottom: 12,
    },
    quickActionsRow: {
        flexDirection: 'row',
        justifyContent: 'space-around',
    },
    quickActionButton: {
        alignItems: 'center',
        paddingVertical: 12,
        paddingHorizontal: 16,
        borderRadius: 12,
        minWidth: 80,
    },
    quickActionIcon: {
        fontSize: 20,
        marginBottom: 4,
    },
    quickActionText: {
        fontSize: 12,
        fontWeight: '500',
        textAlign: 'center',
    },
    contactsSection: {
        flex: 1,
        paddingHorizontal: 20,
    },
    contactsTitle: {
        fontSize: 14,
        fontWeight: '600',
        marginBottom: 12,
    },
    contactsList: {
        flex: 1,
    },
    contactItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12,
        paddingHorizontal: 16,
        marginBottom: 8,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#F3F4F6',
    },
    contactAvatar: {
        width: 50,
        height: 50,
        borderRadius: 25,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16,
    },
    contactAvatarText: {
        fontSize: 20,
    },
    contactInfo: {
        flex: 1,
    },
    contactName: {
        fontSize: 16,
        fontWeight: '600',
        marginBottom: 2,
    },
    contactStatus: {
        fontSize: 14,
    },
    startChatButton: {
        borderRadius: 20,
        overflow: 'hidden',
    },
    startChatGradient: {
        paddingHorizontal: 16,
        paddingVertical: 8,
    },
    startChatText: {
        color: '#FFFFFF',
        fontSize: 14,
        fontWeight: '600',
    },
    emptyState: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 40,
        paddingTop: 60,
    },
    emptyIcon: {
        fontSize: 48,
        marginBottom: 16,
    },
    emptyTitle: {
        fontSize: 18,
        fontWeight: '600',
        marginBottom: 8,
        textAlign: 'center',
    },
    emptySubtitle: {
        fontSize: 14,
        textAlign: 'center',
        lineHeight: 20,
    },
});

export default NewChatScreen;
