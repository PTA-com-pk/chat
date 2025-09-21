import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    StatusBar,
    FlatList,
    Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Button } from 'react-native-ui-lib';
import { Colors, getThemeColors } from './Colors';

const GroupsScreen = ({ navigation, route }) => {
    const { userID, name, backgroundColor } = route?.params || {};
    const [isDarkMode, setIsDarkMode] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    
    const theme = getThemeColors(isDarkMode);

    // Sample groups data
    const sampleGroups = [
        {
            id: '1',
            name: 'Web3 Developers',
            description: 'Building the future of the internet',
            members: 24,
            lastMessage: 'Anyone working on DeFi protocols?',
            timestamp: '2 hours ago',
            unreadCount: 3,
            avatar: '🚀',
        },
        {
            id: '2',
            name: 'NFT Artists',
            description: 'Digital art and creativity',
            members: 156,
            lastMessage: 'Check out my latest collection!',
            timestamp: '1 day ago',
            unreadCount: 0,
            avatar: '🎨',
        },
        {
            id: '3',
            name: 'Crypto Traders',
            description: 'Market analysis and trading tips',
            members: 89,
            lastMessage: 'BTC is looking bullish today',
            timestamp: '3 hours ago',
            unreadCount: 12,
            avatar: '📈',
        },
        {
            id: '4',
            name: 'Blockchain Gaming',
            description: 'Play-to-earn and gaming NFTs',
            members: 67,
            lastMessage: 'New game launch next week!',
            timestamp: '1 day ago',
            unreadCount: 0,
            avatar: '🎮',
        },
        {
            id: '5',
            name: 'DeFi Protocols',
            description: 'Decentralized finance discussions',
            members: 43,
            lastMessage: 'Yield farming opportunities',
            timestamp: '2 days ago',
            unreadCount: 5,
            avatar: '🏦',
        },
    ];

    const filteredGroups = sampleGroups.filter(group =>
        group.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        group.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        group.lastMessage.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const getAvatarColor = (id) => {
        const colors = ['#667eea', '#f093fb', '#4facfe', '#43e97b', '#fa709a', '#ffecd2', '#a8edea', '#fed6e3'];
        return colors[id.charCodeAt(0) % colors.length];
    };

    const renderGroupItem = ({ item }) => (
        <TouchableOpacity
            style={[styles.groupItem, { backgroundColor: isDarkMode ? '#2D3748' : '#FFFFFF' }]}
            onPress={() => {
                navigation.navigate('Chat', {
                    userID: userID,
                    name: name,
                    backgroundColor: backgroundColor,
                    chatWith: item.name,
                    chatWithId: item.id,
                    isGroup: true,
                });
            }}
            onLongPress={() => {
                Alert.alert(
                    'Group Options',
                    `Options for ${item.name}:`,
                    [
                        { text: 'Join Group', onPress: () => {
                            navigation.navigate('Chat', {
                                userID: userID,
                                name: name,
                                backgroundColor: backgroundColor,
                                chatWith: item.name,
                                chatWithId: item.id,
                                isGroup: true,
                            });
                        }},
                        { text: 'Group Info', onPress: () => Alert.alert('Group Info', `Name: ${item.name}\nMembers: ${item.members}\nDescription: ${item.description}`) },
                        { text: 'Leave Group', style: 'destructive', onPress: () => {
                            Alert.alert(
                                'Leave Group',
                                `Are you sure you want to leave ${item.name}?`,
                                [
                                    { text: 'Cancel', style: 'cancel' },
                                    { text: 'Leave', style: 'destructive', onPress: () => Alert.alert('Left', `You left ${item.name}`) }
                                ]
                            );
                        }},
                        { text: 'Cancel', style: 'cancel' }
                    ]
                );
            }}
        >
            <View style={[styles.groupAvatar, { backgroundColor: getAvatarColor(item.id) }]}>
                <Text style={styles.groupAvatarText}>{item.avatar}</Text>
            </View>
            
            <View style={styles.groupContent}>
                <View style={styles.groupHeader}>
                    <Text style={[styles.groupName, { color: isDarkMode ? '#E2E8F0' : '#1F2937' }]}>
                        {item.name}
                    </Text>
                    <Text style={[styles.groupTimestamp, { color: isDarkMode ? '#A0AEC0' : '#9CA3AF' }]}>
                        {item.timestamp}
                    </Text>
                </View>
                
                <Text style={[styles.groupDescription, { color: isDarkMode ? '#A0AEC0' : '#6B7280' }]}>
                    {item.description}
                </Text>
                
                <View style={styles.groupFooter}>
                    <Text style={[styles.groupMembers, { color: isDarkMode ? '#A0AEC0' : '#6B7280' }]}>
                        {item.members} members
                    </Text>
                    <Text style={[styles.groupLastMessage, { color: isDarkMode ? '#A0AEC0' : '#6B7280' }]} numberOfLines={1}>
                        {item.lastMessage}
                    </Text>
                </View>
            </View>
            
            {item.unreadCount > 0 && (
                <View style={styles.unreadBadge}>
                    <Text style={styles.unreadText}>{item.unreadCount}</Text>
                </View>
            )}
        </TouchableOpacity>
    );

    return (
        <View style={[styles.container, { backgroundColor: isDarkMode ? '#1A202C' : '#F8FAFC' }]}>
            <StatusBar barStyle={isDarkMode ? "light-content" : "dark-content"} />
            
            {/* Header */}
            <View style={[styles.header, { backgroundColor: isDarkMode ? '#2D3748' : '#FFFFFF' }]}>
                <View style={styles.headerContent}>
                    <Text style={[styles.appTitle, { color: isDarkMode ? '#E2E8F0' : '#1F2937' }]}>
                        Groups
                    </Text>
                    <View style={styles.headerIcons}>
                        <Button
                            label="+"
                            link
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
                        />
                        <Button
                            label="⚙️"
                            link
                            onPress={() => {
                                Alert.alert(
                                    'Group Settings',
                                    'Group management options:\n\n• Edit group info\n• Manage members\n• Group permissions\n• Notification settings',
                                    [
                                        { text: 'Manage Members', onPress: () => Alert.alert('Members', 'Member management feature') },
                                        { text: 'Edit Info', onPress: () => Alert.alert('Edit', 'Group info editing feature') },
                                        { text: 'Cancel', style: 'cancel' }
                                    ]
                                );
                            }}
                        />
                    </View>
                </View>
            </View>

            {/* Search Bar */}
            <View style={[styles.searchContainer, { backgroundColor: isDarkMode ? '#2D3748' : '#F8FAFC' }]}>
                <View style={styles.searchInputContainer}>
                    <TextInput
                        style={[styles.searchInput, { color: isDarkMode ? '#E2E8F0' : '#1F2937' }]}
                        placeholder="Search groups..."
                        placeholderTextColor={isDarkMode ? '#A0AEC0' : '#9CA3AF'}
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                    />
                    {searchQuery.length > 0 && (
                        <TouchableOpacity onPress={() => setSearchQuery('')} style={styles.clearButton}>
                            <Text style={styles.clearButtonText}>✕</Text>
                        </TouchableOpacity>
                    )}
                </View>
            </View>

            {/* Groups List */}
            <FlatList
                data={filteredGroups}
                renderItem={renderGroupItem}
                keyExtractor={(item) => item.id}
                style={styles.groupsList}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.groupsListContent}
                ListEmptyComponent={
                    searchQuery.length > 0 ? (
                        <View style={styles.emptyState}>
                            <Text style={styles.emptyIcon}>🔍</Text>
                            <Text style={[styles.emptyTitle, { color: isDarkMode ? '#E2E8F0' : '#1F2937' }]}>
                                No groups found
                            </Text>
                            <Text style={[styles.emptySubtitle, { color: isDarkMode ? '#A0AEC0' : '#6B7280' }]}>
                                Try searching with different keywords
                            </Text>
                        </View>
                    ) : null
                }
            />

            {/* Floating Action Button */}
            <TouchableOpacity
                style={styles.fab}
                onPress={() => {
                    Alert.prompt(
                        'Create New Group',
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
                <LinearGradient
                    colors={['#667eea', '#764ba2']}
                    style={styles.fabGradient}
                >
                    <Text style={styles.fabIcon}>👥</Text>
                </LinearGradient>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingTop: 50,
        paddingBottom: 20,
        borderBottomWidth: 1,
        borderBottomColor: '#E5E7EB',
    },
    appTitle: {
        fontSize: 24,
        fontWeight: 'bold',
    },
    headerIcons: {
        flexDirection: 'row',
        gap: 15,
    },
    iconButton: {
        padding: 8,
    },
    iconText: {
        fontSize: 20,
    },
    groupsList: {
        flex: 1,
        paddingHorizontal: 20,
    },
    groupsListContent: {
        paddingTop: 20,
    },
    groupItem: {
        flexDirection: 'row',
        paddingVertical: 16,
        paddingHorizontal: 16,
        marginBottom: 12,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#F3F4F6',
    },
    groupAvatar: {
        width: 60,
        height: 60,
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16,
    },
    groupAvatarText: {
        fontSize: 24,
    },
    groupContent: {
        flex: 1,
        justifyContent: 'center',
    },
    groupHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 4,
    },
    groupName: {
        fontSize: 16,
        fontWeight: '600',
        flex: 1,
    },
    groupTimestamp: {
        fontSize: 12,
        marginLeft: 8,
    },
    groupDescription: {
        fontSize: 14,
        marginBottom: 8,
    },
    groupFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    groupMembers: {
        fontSize: 12,
        fontWeight: '500',
    },
    groupLastMessage: {
        fontSize: 14,
        flex: 1,
        marginLeft: 8,
        fontStyle: 'italic',
    },
    unreadBadge: {
        backgroundColor: '#667eea',
        borderRadius: 10,
        minWidth: 20,
        height: 20,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 6,
        marginLeft: 8,
    },
    unreadText: {
        color: '#FFFFFF',
        fontSize: 12,
        fontWeight: 'bold',
    },
    fab: {
        position: 'absolute',
        bottom: 30,
        right: 20,
        width: 60,
        height: 60,
        borderRadius: 30,
        elevation: 8,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 4,
        },
        shadowOpacity: 0.3,
        shadowRadius: 8,
    },
    fabGradient: {
        width: 60,
        height: 60,
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center',
    },
    fabIcon: {
        fontSize: 24,
        color: '#FFFFFF',
    },
    searchContainer: {
        paddingHorizontal: 20,
        paddingVertical: 16,
    },
    searchInputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F3F4F6',
        borderRadius: 10,
        paddingHorizontal: 12,
        paddingVertical: 8,
    },
    searchInput: {
        flex: 1,
        fontSize: 16,
    },
    clearButton: {
        padding: 4,
    },
    clearButtonText: {
        fontSize: 16,
        color: '#9CA3AF',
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

export default GroupsScreen;
