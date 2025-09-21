import React, { useState, useEffect } from 'react';
import { View, StatusBar, Text, TouchableOpacity, StyleSheet, FlatList, TextInput, Alert, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { collection, addDoc, onSnapshot, query, orderBy, serverTimestamp } from "firebase/firestore";
import AsyncStorage from "@react-native-async-storage/async-storage";
import CustomActions from './CustomActions';
import MapView from 'react-native-maps';
import { Button, Chip } from 'react-native-ui-lib';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons, MaterialIcons, Feather } from '@expo/vector-icons';
import { Colors, getThemeColors } from './Colors';

const Chat = ({ route, navigation, db, storage, isConnected }) => {
    const { name, userID, backgroundColor, welcomeMessage, chatWith, chatWithId } = route.params;
    const [messages, setMessages] = useState([]);
    const [isTyping, setIsTyping] = useState(false);
    const [typingUsers, setTypingUsers] = useState([]);
    const [isDarkMode, setIsDarkMode] = useState(false);
    const [inputText, setInputText] = useState('');
    const [messageReactions, setMessageReactions] = useState({});
    const [isTypingMessage, setIsTypingMessage] = useState('');
    
    const theme = getThemeColors(isDarkMode);



    const handleSendMessage = () => {
        if (inputText.trim()) {
            const newMessage = {
                _id: new Date().getTime(),
                text: inputText.trim(),
                createdAt: new Date(),
                user: {
                    _id: userID,
                    name: name,
                },
            };
            
            if (isConnected) {
        addDoc(collection(db, "messages"), {
                    ...newMessage,
            createdAt: serverTimestamp()
        });
            } else {
                // Store locally when offline
                setMessages(prev => [newMessage, ...prev]);
                cacheMessages([newMessage, ...messages]);
            }

            setInputText('');
        }
    }

    let unsubMessages;

    useEffect(() => {
        navigation.setOptions({ title: name });
        
        // Add welcome message if provided
        if (welcomeMessage && messages.length === 0) {
            const welcomeMsg = {
                _id: new Date().getTime(),
                text: welcomeMessage,
                createdAt: new Date(),
                user: {
                    _id: 'system',
                    name: 'System',
                },
            };
            setMessages([welcomeMsg]);
        }
        
        if (isConnected) {
            const q = query(collection(db, "messages"), orderBy("createdAt", "desc"));
            unsubMessages = onSnapshot(q, async (docs) => {
                let newMessages = [];
                docs.forEach(doc => {
                    newMessages.push({
                        id: doc.id,
                        ...doc.data(),
                        createdAt: new Date(doc.data().createdAt.toMillis())
                    })
                })
                
                // Add welcome message to the beginning if it exists
                if (welcomeMessage && newMessages.length > 0) {
                    const welcomeMsg = {
                        _id: 'welcome-' + new Date().getTime(),
                        text: welcomeMessage,
                        createdAt: new Date(),
                        user: {
                            _id: 'system',
                            name: 'System',
                        },
                    };
                    newMessages.unshift(welcomeMsg);
                }
                
                cacheMessages(newMessages);
                setMessages(newMessages);
            })
        } else loadCachedMessages();
        return () => {
            if (unsubMessages) unsubMessages();
        }
    }, [isConnected, welcomeMessage]);

    const loadCachedMessages = async () => {
        try {
            const cachedMessages = await AsyncStorage.getItem('messages');
            if (cachedMessages) {
                setMessages(JSON.parse(cachedMessages));
            }
        } catch (error) {
            console.error('Messages failed to load from AsyncStorage', error);
        }
    };

    const cacheMessages = async (messagesToCache) => {
        try {
            await AsyncStorage.setItem('messages', JSON.stringify(messagesToCache));
        } catch (error) {
            console.error('Failed to cache messages', error);
        }
    };


    const renderTypingIndicator = () => {
        if (typingUsers.length > 0) {
            return (
                <View style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    paddingHorizontal: 16,
                    paddingVertical: 8,
                    backgroundColor: isDarkMode ? '#2D3748' : '#F7FAFC',
                }}>
                    <View style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                    }}>
                        <Text style={{
                            color: isDarkMode ? '#A0AEC0' : '#718096',
                            fontSize: 14,
                            marginRight: 8,
                        }}>
                            {typingUsers.join(', ')} {typingUsers.length === 1 ? 'is' : 'are'} typing
                        </Text>
                        <TypingAnimation />
                    </View>
                </View>
            );
        }
        return null;
    };

    const TypingAnimation = () => {
        const [dots, setDots] = useState('');
        
        useEffect(() => {
            const interval = setInterval(() => {
                setDots(prev => prev.length >= 3 ? '' : prev + '.');
            }, 500);
            return () => clearInterval(interval);
        }, []);
        
        return (
            <Text style={{
                color: isDarkMode ? '#A0AEC0' : '#718096',
                fontSize: 16,
                fontWeight: 'bold',
            }}>
                {dots}
            </Text>
        );
    };

    const getAvatarColor = (id) => {
        const colors = ['#667eea', '#f093fb', '#4facfe', '#43e97b', '#fa709a', '#ffecd2', '#a8edea', '#fed6e3'];
        return colors[id.charCodeAt(0) % colors.length];
    };

    const getAvatarEmoji = (id) => {
        const emojis = ['🐵', '💀', '🎩', '🐨', '⚔️', '👾', '👧', '👩‍💼', '👨‍💻'];
        return emojis[id.charCodeAt(0) % emojis.length];
    };

    const renderCustomView = (props) => {
        const { currentMessage } = props;
        if (currentMessage.location) {
            return (
                <MapView
                    style={{
                        width: 150,
                        height: 100,
                        borderRadius: 13,
                        margin: 3
                    }}
                    region={{
                        latitude: currentMessage.location.latitude,
                        longitude: currentMessage.location.longitude,
                        latitudeDelta: 0.0922,
                        longitudeDelta: 0.0421,
                    }}
                />
            );
        }
        return null;
    }

    return (
        <View style={{ flex: 1, backgroundColor: isDarkMode ? '#1A202C' : '#F8FAFC' }}>
            <StatusBar barStyle={isDarkMode ? "light-content" : "dark-content"} backgroundColor={isDarkMode ? '#1A202C' : '#F8FAFC'} />
            <SafeAreaView style={{ flex: 1 }}
                accessible={false}
                importantForAccessibility="no"
            >
                {/* Modern Chat Header */}
                <LinearGradient
                    colors={[Colors.primary, Colors.primaryDark]}
                    style={styles.chatHeader}
                >
                    <View style={styles.headerContent}>
                    <View style={styles.headerLeft}>
                        <TouchableOpacity
                            onPress={() => navigation.goBack()}
                            style={styles.backButton}
                        >
                                <Ionicons name="arrow-back" size={24} color="white" />
                        </TouchableOpacity>
                        
                        <View style={styles.contactInfo}>
                                <View style={[styles.headerAvatar, { backgroundColor: 'rgba(255,255,255,0.2)' }]}>
                                <Text style={styles.headerAvatarText}>
                                    {getAvatarEmoji(chatWithId || 'default')}
                                </Text>
                            </View>
                            <View style={styles.contactDetails}>
                                    <Text style={styles.contactName}>
                                    {chatWith || name}
                                </Text>
                                    <TouchableOpacity onPress={() => {
                                        Alert.alert(
                                            'Update Status',
                                            'Choose your status:',
                                            [
                                                { text: 'Online', onPress: () => Alert.alert('Status Updated', 'You are now online') },
                                                { text: 'Away', onPress: () => Alert.alert('Status Updated', 'You are now away') },
                                                { text: 'Busy', onPress: () => Alert.alert('Status Updated', 'You are now busy') },
                                                { text: 'Cancel', style: 'cancel' }
                                            ]
                                        );
                                    }}>
                                    <Text style={styles.contactStatus}>
                                            {typingUsers.length > 0 ? 'typing...' : 'online • Tap to update status'}
                                </Text>
                                    </TouchableOpacity>
                                </View>
                        </View>
                    </View>
                    
                        <View style={styles.headerRight}>
                            <TouchableOpacity
                                style={styles.headerActionButton}
                                onPress={() => {
                                    Alert.prompt(
                                        'Search Messages',
                                        'Enter search term:',
                                        [
                                            { text: 'Cancel', style: 'cancel' },
                                            { 
                                                text: 'Search', 
                                                onPress: (searchTerm) => {
                                                    if (searchTerm && searchTerm.trim()) {
                                                        const foundMessages = messages.filter(msg => 
                                                            msg.text && msg.text.toLowerCase().includes(searchTerm.toLowerCase())
                                                        );
                                                        Alert.alert(
                                                            'Search Results',
                                                            `Found ${foundMessages.length} message(s) containing "${searchTerm}"`,
                                                            [{ text: 'OK' }]
                                                        );
                                                    }
                                                }
                                            }
                                        ],
                                        'plain-text'
                                    );
                                }}
                            >
                                <Ionicons name="search" size={20} color="white" />
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={styles.headerActionButton}
                        onPress={() => {
                            Alert.alert(
                                'Chat Options',
                                'Choose an option',
                                [
                                            { 
                                                text: 'View Profile', 
                                                onPress: () => {
                                                    Alert.alert(
                                                        'Profile',
                                                        `Name: ${chatWith || name}\nStatus: Online\nLast seen: Just now`,
                                                        [{ text: 'OK' }]
                                                    );
                                                }
                                            },
                                            { 
                                                text: 'Mute Notifications', 
                                                onPress: () => Alert.alert('Muted', 'Notifications muted for this chat') 
                                            },
                                            { 
                                                text: 'Block User', 
                                                onPress: () => {
                                                    Alert.alert(
                                                        'Block User',
                                                        `Are you sure you want to block ${chatWith || name}?`,
                                                        [
                                                            { text: 'Cancel', style: 'cancel' },
                                                            { 
                                                                text: 'Block', 
                                                                style: 'destructive',
                                                                onPress: () => {
                                                                    Alert.alert('Blocked', 'User has been blocked');
                                                                    navigation.goBack();
                                                                }
                                                            }
                                                        ]
                                                    );
                                                }
                                            },
                                    { text: 'Cancel', style: 'cancel' }
                                ]
                            );
                        }}
                    >
                                <Ionicons name="ellipsis-horizontal" size={20} color="white" />
                            </TouchableOpacity>
                        </View>
                </View>
                </LinearGradient>

                {/* Typing Indicator */}
                {renderTypingIndicator()}

                {/* User Typing Indicator */}
                {isTypingMessage && (
                    <View style={[styles.typingIndicator, { backgroundColor: isDarkMode ? '#2D3748' : '#F7FAFC' }]}>
                        <Text style={[styles.typingText, { color: isDarkMode ? '#A0AEC0' : '#718096' }]}>
                            {isTypingMessage}
                        </Text>
                    </View>
                )}

                {/* Chat interface - Custom implementation */}
                <View style={styles.chatContainer}>
                    {/* Messages List */}
                    <FlatList
                        data={messages}
                        keyExtractor={(item, index) => item.id || index.toString()}
                        renderItem={({ item }) => (
                            <View style={[
                                styles.messageContainer,
                                item.user._id === userID ? styles.currentUserMessage : styles.otherUserMessage
                            ]}>
                                <View style={[
                                    styles.messageBubble,
                                    item.user._id === userID ? styles.currentUserBubble : styles.otherUserBubble
                                ]}>
                                    {item.image && (
                                        <Image 
                                            source={{ uri: item.image }} 
                                            style={styles.messageImage}
                                            resizeMode="cover"
                                        />
                                    )}
                                    {item.location && (
                                        <MapView
                                            style={styles.messageMap}
                                            region={{
                                                latitude: item.location.latitude,
                                                longitude: item.location.longitude,
                                                latitudeDelta: 0.0922,
                                                longitudeDelta: 0.0421,
                                            }}
                                            scrollEnabled={false}
                                            zoomEnabled={false}
                                        />
                                    )}
                                    {item.text && (
                                        <TouchableOpacity onLongPress={() => {
                                            Alert.alert(
                                                'Message Options',
                                                'What would you like to do?',
                                                [
                                                    { text: '👍 Like', onPress: () => Alert.alert('Reacted', 'You liked this message') },
                                                    { text: '❤️ Love', onPress: () => Alert.alert('Reacted', 'You loved this message') },
                                                    { text: '😂 Laugh', onPress: () => Alert.alert('Reacted', 'You laughed at this message') },
                                                    { text: 'Copy Text', onPress: () => Alert.alert('Copied', 'Message text copied to clipboard') },
                                                    { text: 'Cancel', style: 'cancel' }
                                                ]
                                            );
                                        }}>
                                            <Text style={[
                                                styles.messageText,
                                                item.user._id === userID ? styles.currentUserText : styles.otherUserText
                                            ]}>
                                                {item.text}
                                            </Text>
                                        </TouchableOpacity>
                                    )}
                                    <Text style={[
                                        styles.messageTime,
                                        item.user._id === userID ? styles.currentUserTime : styles.otherUserTime
                                    ]}>
                                        {new Date(item.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                        {messageReactions[item._id] && ` • ${messageReactions[item._id]}`}
                                    </Text>
                                </View>
                            </View>
                        )}
                        style={styles.messagesList}
                        contentContainerStyle={styles.messagesListContent}
                        showsVerticalScrollIndicator={false}
                    />
                    
                    {/* Modern Input Area */}
                    <View style={styles.inputContainer}>
                        {/* Quick Actions */}
                        <View style={styles.quickActions}>
                            <TouchableOpacity
                                style={styles.emojiButton}
                                onPress={() => setInputText(prev => prev + '😊')}
                            >
                                <Text style={styles.emojiText}>😊</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={styles.emojiButton}
                                onPress={() => setInputText(prev => prev + '👍')}
                            >
                                <Text style={styles.emojiText}>👍</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={styles.emojiButton}
                                onPress={() => setInputText(prev => prev + '❤️')}
                            >
                                <Text style={styles.emojiText}>❤️</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={styles.emojiButton}
                                onPress={() => setInputText(prev => prev + '🎉')}
                            >
                                <Text style={styles.emojiText}>🎉</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={styles.emojiButton}
                                onPress={() => setInputText(prev => prev + '😂')}
                            >
                                <Text style={styles.emojiText}>😂</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={styles.emojiButton}
                                onPress={() => setInputText(prev => prev + '🔥')}
                            >
                                <Text style={styles.emojiText}>🔥</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={styles.emojiButton}
                                onPress={() => setInputText(prev => prev + '💯')}
                            >
                                <Text style={styles.emojiText}>💯</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={styles.emojiButton}
                                onPress={() => setInputText(prev => prev + '🚀')}
                            >
                                <Text style={styles.emojiText}>🚀</Text>
                            </TouchableOpacity>
                        </View>
                        
                        <View style={styles.inputWrapper}>
                            <CustomActions 
                                storage={storage} 
                                userID={userID} 
                                userName={name}
                                onSend={(messages) => {
                                    if (isConnected) {
                                        addDoc(collection(db, "messages"), {
                                            ...messages[0],
                                            createdAt: serverTimestamp()
                                        });
                                    } else {
                                        setMessages(prev => [messages[0], ...prev]);
                                        cacheMessages([messages[0], ...messages]);
                                    }
                                }}
                            />
                            <View style={styles.textInputContainer}>
                                <TextInput
                                    style={styles.textInput}
                                    placeholder="Type a message..."
                                    placeholderTextColor={Colors.textLightSecondary}
                                    multiline
                                    value={inputText}
                                    onChangeText={(text) => {
                                        setInputText(text);
                                        // Simulate typing indicator
                                        if (text.length > 0) {
                                            setIsTypingMessage('You are typing...');
                                            setTimeout(() => setIsTypingMessage(''), 2000);
                                        }
                                    }}
                                />
                            </View>
                            <TouchableOpacity
                                style={[
                                    styles.sendButton,
                                    !inputText.trim() && styles.sendButtonDisabled
                                ]}
                                onPress={handleSendMessage}
                                disabled={!inputText.trim()}
                            >
                                <LinearGradient
                                    colors={inputText.trim() ? [Colors.primary, Colors.primaryDark] : [Colors.backgroundSecondaryLight, Colors.backgroundSecondaryLight]}
                                    style={styles.sendButtonGradient}
                                >
                                    <Ionicons 
                                        name="send" 
                                        size={20} 
                                        color={inputText.trim() ? 'white' : Colors.textLightSecondary} 
                                    />
                                </LinearGradient>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </SafeAreaView>
        </View>
    );
};

const styles = StyleSheet.create({
    chatHeader: {
        paddingTop: 50,
        paddingBottom: 20,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 4,
        },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 8,
    },
    headerContent: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
    },
    headerLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    headerRight: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    backButton: {
        marginRight: 15,
        padding: 8,
        borderRadius: 20,
        backgroundColor: 'rgba(255,255,255,0.2)',
    },
    contactInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    headerAvatar: {
        width: 44,
        height: 44,
        borderRadius: 22,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    headerAvatarText: {
        fontSize: 20,
        color: 'white',
    },
    contactDetails: {
        flex: 1,
    },
    contactName: {
        fontSize: 18,
        fontWeight: '700',
        color: 'white',
        marginBottom: 2,
    },
    contactStatus: {
        fontSize: 13,
        color: 'rgba(255,255,255,0.8)',
    },
    headerActionButton: {
        padding: 8,
        borderRadius: 20,
        backgroundColor: 'rgba(255,255,255,0.2)',
        marginLeft: 8,
    },
    chatContainer: {
        flex: 1,
    },
    messagesList: {
        flex: 1,
    },
    messagesListContent: {
        padding: 16,
    },
    messageContainer: {
        marginVertical: 4,
        paddingHorizontal: 16,
    },
    currentUserMessage: {
        alignItems: 'flex-end',
    },
    otherUserMessage: {
        alignItems: 'flex-start',
    },
    messageBubble: {
        maxWidth: '80%',
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderRadius: 20,
    },
    currentUserBubble: {
        backgroundColor: '#667eea',
        borderBottomRightRadius: 4,
    },
    otherUserBubble: {
        backgroundColor: '#F3F4F6',
        borderBottomLeftRadius: 4,
    },
    messageText: {
        fontSize: 16,
        lineHeight: 20,
        marginBottom: 4,
    },
    currentUserText: {
        color: 'white',
    },
    otherUserText: {
        color: '#1F2937',
    },
    messageTime: {
        fontSize: 12,
        opacity: 0.7,
    },
    currentUserTime: {
        color: 'rgba(255, 255, 255, 0.7)',
        textAlign: 'right',
    },
    otherUserTime: {
        color: '#9CA3AF',
        textAlign: 'left',
    },
    inputContainer: {
        paddingHorizontal: 16,
        paddingVertical: 16,
        backgroundColor: Colors.surfaceLight,
        borderTopWidth: 1,
        borderTopColor: Colors.borderLight,
    },
    inputWrapper: {
        flexDirection: 'row',
        alignItems: 'flex-end',
        gap: 12,
    },
    textInputContainer: {
        flex: 1,
        backgroundColor: Colors.backgroundSecondaryLight,
        borderRadius: 24,
        paddingHorizontal: 16,
        paddingVertical: 12,
        minHeight: 48,
        maxHeight: 100,
        justifyContent: 'center',
    },
    textInput: {
        fontSize: 16,
        color: Colors.textLightPrimary,
        paddingVertical: 0,
        textAlignVertical: 'center',
    },
    sendButton: {
        width: 48,
        height: 48,
        borderRadius: 24,
        overflow: 'hidden',
    },
    sendButtonGradient: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    sendButtonDisabled: {
        opacity: 0.6,
    },
    quickActions: {
        flexDirection: 'row',
        paddingHorizontal: 16,
        paddingVertical: 12,
        gap: 8,
    },
    emojiButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: Colors.backgroundSecondaryLight,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 4,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
    },
    emojiText: {
        fontSize: 18,
    },
    messageImage: {
        width: 200,
        height: 200,
        borderRadius: 10,
        marginBottom: 8,
    },
    messageMap: {
        width: 200,
        height: 150,
        borderRadius: 10,
        marginBottom: 8,
    },
    typingIndicator: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderBottomWidth: 1,
        borderBottomColor: '#E5E7EB',
    },
    typingText: {
        fontSize: 14,
        fontStyle: 'italic',
    },
});

export default Chat;
