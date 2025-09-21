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

const SearchScreen = ({ navigation, route }) => {
    const { userID, name, backgroundColor } = route?.params || {};
    const [searchQuery, setSearchQuery] = useState('');
    const [searchResults, setSearchResults] = useState([]);
    const [isDarkMode, setIsDarkMode] = useState(false);
    
    const theme = getThemeColors(isDarkMode);

    // Sample search data
    const sampleData = [
        { id: '1', type: 'conversation', name: 'kevin.eth', lastMessage: 'Hey, how are you doing?', timestamp: '2 hours ago' },
        { id: '2', type: 'conversation', name: 'druids.eth', lastMessage: 'I thought it was you, lol', timestamp: '1 day ago' },
        { id: '3', type: 'conversation', name: 'minari.sol', lastMessage: 'Just sent the design, feel thi...', timestamp: '3 days ago' },
        { id: '4', type: 'message', content: 'Whats up Sam, it\'s Frankie. 😊', sender: '0x71c7656ec7ab4...dfb7', timestamp: '1 week ago' },
        { id: '5', type: 'message', content: 'Done, 😊', sender: 'Samuel Garry', timestamp: '2 weeks ago' },
        { id: '6', type: 'conversation', name: 'Anthony (Web3.io)', lastMessage: 'Lemme join ur club, buddy', timestamp: '1 month ago' },
    ];

    const handleSearch = (query) => {
        setSearchQuery(query);
        if (query.trim().length > 0) {
            const filtered = sampleData.filter(item => 
                item.name?.toLowerCase().includes(query.toLowerCase()) ||
                item.content?.toLowerCase().includes(query.toLowerCase()) ||
                item.lastMessage?.toLowerCase().includes(query.toLowerCase()) ||
                item.sender?.toLowerCase().includes(query.toLowerCase())
            );
            setSearchResults(filtered);
        } else {
            setSearchResults([]);
        }
    };

    const handleQuickSearch = (query) => {
        setSearchQuery(query);
        handleSearch(query);
    };

    const getAvatarColor = (id) => {
        const colors = ['#667eea', '#f093fb', '#4facfe', '#43e97b', '#fa709a', '#ffecd2', '#a8edea', '#fed6e3'];
        return colors[id.charCodeAt(0) % colors.length];
    };

    const getAvatarEmoji = (id) => {
        const emojis = ['🐵', '💀', '🎩', '🐨', '⚔️', '👾', '👧', '👩‍💼', '👨‍💻'];
        return emojis[id.charCodeAt(0) % emojis.length];
    };

    const renderSearchResult = ({ item }) => {
        if (item.type === 'conversation') {
            return (
                <TouchableOpacity
                    style={[styles.resultItem, { backgroundColor: isDarkMode ? '#2D3748' : '#FFFFFF' }]}
                    onPress={() => {
                        navigation.navigate('Chat', {
                            userID: userID,
                            name: name,
                            backgroundColor: backgroundColor,
                            chatWith: item.name,
                            chatWithId: item.id,
                        });
                    }}
                    onLongPress={() => {
                        Alert.alert(
                            'Search Result Options',
                            `Options for ${item.name}:`,
                            [
                                { text: 'Start Chat', onPress: () => {
                                    navigation.navigate('Chat', {
                                        userID: userID,
                                        name: name,
                                        backgroundColor: backgroundColor,
                                        chatWith: item.name,
                                        chatWithId: item.id,
                                    });
                                }},
                                { text: 'View Profile', onPress: () => Alert.alert('Profile', `Viewing ${item.name}'s profile`) },
                                { text: 'Add to Contacts', onPress: () => Alert.alert('Added', `${item.name} added to contacts`) },
                                { text: 'Cancel', style: 'cancel' }
                            ]
                        );
                    }}
                >
                    <View style={[styles.avatar, { backgroundColor: getAvatarColor(item.id) }]}>
                        <Text style={styles.avatarText}>{getAvatarEmoji(item.id)}</Text>
                    </View>
                    <View style={styles.resultContent}>
                        <Text style={[styles.resultName, { color: isDarkMode ? '#E2E8F0' : '#1F2937' }]}>
                            {item.name}
                        </Text>
                        <Text style={[styles.resultMessage, { color: isDarkMode ? '#A0AEC0' : '#6B7280' }]} numberOfLines={1}>
                            {item.lastMessage}
                        </Text>
                    </View>
                    <Text style={[styles.resultTime, { color: isDarkMode ? '#A0AEC0' : '#9CA3AF' }]}>
                        {item.timestamp}
                    </Text>
                </TouchableOpacity>
            );
        } else {
            return (
                <TouchableOpacity
                    style={[styles.resultItem, { backgroundColor: isDarkMode ? '#2D3748' : '#FFFFFF' }]}
                    onPress={() => Alert.alert('Message', `From: ${item.sender}\n\n${item.content}`)}
                >
                    <View style={styles.messageIcon}>
                        <Text style={styles.messageIconText}>💬</Text>
                    </View>
                    <View style={styles.resultContent}>
                        <Text style={[styles.resultSender, { color: isDarkMode ? '#E2E8F0' : '#1F2937' }]}>
                            {item.sender}
                        </Text>
                        <Text style={[styles.resultMessage, { color: isDarkMode ? '#A0AEC0' : '#6B7280' }]} numberOfLines={2}>
                            {item.content}
                        </Text>
                    </View>
                    <Text style={[styles.resultTime, { color: isDarkMode ? '#A0AEC0' : '#9CA3AF' }]}>
                        {item.timestamp}
                    </Text>
                </TouchableOpacity>
            );
        }
    };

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
                        Search
                    </Text>
                    <View style={styles.headerRight} />
                </View>
            </View>

            {/* Search Input */}
            <View style={[styles.searchContainer, { backgroundColor: isDarkMode ? '#2D3748' : '#F8FAFC' }]}>
                <TextField
                    placeholder="Search conversations and messages..."
                    value={searchQuery}
                    onChangeText={handleSearch}
                    style={styles.searchInput}
                />
            </View>

            {/* Search Results */}
            {searchQuery.length > 0 ? (
                <FlatList
                    data={searchResults}
                    renderItem={renderSearchResult}
                    keyExtractor={(item) => item.id}
                    style={styles.resultsList}
                    showsVerticalScrollIndicator={false}
                    ListEmptyComponent={
                        <View style={styles.emptyState}>
                            <Text style={styles.emptyIcon}>🔍</Text>
                            <Text style={[styles.emptyTitle, { color: isDarkMode ? '#E2E8F0' : '#1F2937' }]}>
                                No results found
                            </Text>
                            <Text style={[styles.emptySubtitle, { color: isDarkMode ? '#A0AEC0' : '#6B7280' }]}>
                                Try searching with different keywords
                            </Text>
                        </View>
                    }
                />
            ) : (
                <View style={styles.emptyState}>
                    <Text style={styles.emptyIcon}>🔍</Text>
                    <Text style={[styles.emptyTitle, { color: isDarkMode ? '#E2E8F0' : '#1F2937' }]}>
                        Search your conversations
                    </Text>
                    <Text style={[styles.emptySubtitle, { color: isDarkMode ? '#A0AEC0' : '#6B7280' }]}>
                        Find messages, contacts, and conversations
                    </Text>
                </View>
            )}

            {/* Quick Filters */}
            {searchQuery.length === 0 && (
                <View style={[styles.filtersContainer, { backgroundColor: isDarkMode ? '#2D3748' : '#FFFFFF' }]}>
                    <Text style={[styles.filtersTitle, { color: isDarkMode ? '#A0AEC0' : '#6B7280' }]}>
                        Quick Search
                    </Text>
                    <View style={styles.filtersRow}>
                        <TouchableOpacity
                            style={[styles.filterButton, { backgroundColor: isDarkMode ? '#4A5568' : '#F3F4F6' }]}
                            onPress={() => handleQuickSearch('kevin')}
                        >
                            <Text style={[styles.filterText, { color: isDarkMode ? '#E2E8F0' : '#1F2937' }]}>
                                kevin.eth
                            </Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[styles.filterButton, { backgroundColor: isDarkMode ? '#4A5568' : '#F3F4F6' }]}
                            onPress={() => handleQuickSearch('design')}
                        >
                            <Text style={[styles.filterText, { color: isDarkMode ? '#E2E8F0' : '#1F2937' }]}>
                                design
                            </Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[styles.filterButton, { backgroundColor: isDarkMode ? '#4A5568' : '#F3F4F6' }]}
                            onPress={() => handleQuickSearch('😊')}
                        >
                            <Text style={[styles.filterText, { color: isDarkMode ? '#E2E8F0' : '#1F2937' }]}>
                                😊
                            </Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[styles.filterButton, { backgroundColor: isDarkMode ? '#4A5568' : '#F3F4F6' }]}
                            onPress={() => handleQuickSearch('audio')}
                        >
                            <Text style={[styles.filterText, { color: isDarkMode ? '#E2E8F0' : '#1F2937' }]}>
                                Audio
                            </Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[styles.filterButton, { backgroundColor: isDarkMode ? '#4A5568' : '#F3F4F6' }]}
                            onPress={() => handleQuickSearch('photo')}
                        >
                            <Text style={[styles.filterText, { color: isDarkMode ? '#E2E8F0' : '#1F2937' }]}>
                                Photos
                            </Text>
                        </TouchableOpacity>
                    </View>
                </View>
            )}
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
    clearIcon: {
        fontSize: 16,
        color: '#9CA3AF',
        padding: 4,
    },
    resultsList: {
        flex: 1,
        paddingHorizontal: 20,
    },
    resultItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12,
        paddingHorizontal: 16,
        marginBottom: 8,
        borderRadius: 12,
    },
    avatar: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    avatarText: {
        fontSize: 18,
    },
    messageIcon: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#667eea',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    messageIconText: {
        fontSize: 18,
    },
    resultContent: {
        flex: 1,
    },
    resultName: {
        fontSize: 16,
        fontWeight: '600',
        marginBottom: 2,
    },
    resultSender: {
        fontSize: 14,
        fontWeight: '600',
        marginBottom: 2,
    },
    resultMessage: {
        fontSize: 14,
    },
    resultTime: {
        fontSize: 12,
        marginLeft: 8,
    },
    emptyState: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 40,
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
    filtersContainer: {
        margin: 20,
        padding: 16,
        borderRadius: 12,
    },
    filtersTitle: {
        fontSize: 14,
        fontWeight: '600',
        marginBottom: 12,
    },
    filtersRow: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
    },
    filterButton: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
    },
    filterText: {
        fontSize: 14,
        fontWeight: '500',
    },
});

export default SearchScreen;
