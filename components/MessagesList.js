import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    TouchableOpacity,
    StatusBar,
    Alert,
  RefreshControl,
  Modal,
} from 'react-native';
import { Button, TextField } from 'react-native-ui-lib';
import { Ionicons, MaterialIcons, Feather } from '@expo/vector-icons';
import { Colors } from './Colors';

const MessagesList = ({ navigation, route }) => {
  const { userID, name, backgroundColor } = route?.params || {};
    const [activeTab, setActiveTab] = useState('Chats');
    const [searchText, setSearchText] = useState('');
  const [refreshing, setRefreshing] = useState(false);
    const [conversations, setConversations] = useState([]);
  const [showArchived, setShowArchived] = useState(false);
  const [showChatOptions, setShowChatOptions] = useState(false);
  const [selectedChat, setSelectedChat] = useState(null);

    const currentUserID = userID || 'default-user';
    const currentName = name || 'User';
  const currentBackgroundColor = backgroundColor || Colors.primary;

  // Sample conversations data
    const sampleConversations = [
        {
            id: '1',
            name: 'Gyllinton',
      lastMessage: "I don't know what you're talking about...",
            timestamp: '3:44 pm',
            unreadCount: 3,
            avatar: 'G',
            isOnline: true,
      avatarColor: Colors.primary,
      isPinned: false,
      isArchived: false,
      isRead: false,
        },
        {
            id: '2',
            name: 'Mark',
      lastMessage: 'You: Why are you asking?',
            timestamp: '9:00 am',
            unreadCount: 0,
            avatar: 'M',
            isOnline: false,
      avatarColor: Colors.secondary,
      isPinned: false,
      isArchived: false,
      isRead: true,
        },
        {
            id: '3',
      name: 'Sarah',
      lastMessage: 'Thanks for the help! 🙏',
      timestamp: 'Yesterday',
      unreadCount: 1,
      avatar: 'S',
      isOnline: true,
      avatarColor: Colors.accent,
      isPinned: false,
      isArchived: false,
      isRead: false,
        },
        {
            id: '4',
      name: 'Alex',
      lastMessage: 'Can we meet tomorrow?',
      timestamp: '2 days ago',
            unreadCount: 0,
            avatar: 'A',
            isOnline: false,
      avatarColor: Colors.success,
      isPinned: false,
      isArchived: false,
      isRead: true,
        },
        {
            id: '5',
      name: 'Emma',
      lastMessage: '🎵 Audio message',
      timestamp: '3 days ago',
            unreadCount: 0,
      avatar: 'E',
            isOnline: false,
      avatarColor: Colors.error,
            isAudio: true,
      isPinned: false,
      isArchived: false,
      isRead: true,
        },
        {
            id: '6',
      name: 'David',
      lastMessage: '📷 Photo',
      timestamp: '1 week ago',
            unreadCount: 0,
      avatar: 'D',
      isOnline: true,
      avatarColor: Colors.info,
            isPhoto: true,
      isPinned: false,
      isArchived: false,
      isRead: true,
    },
  ];

  // Initialize conversations state
  useEffect(() => {
    setConversations(sampleConversations);
  }, []);

  // Filter and sort conversations
  const filteredConversations = conversations
    .filter(conv => {
      const matchesSearch = conv.name.toLowerCase().includes(searchText.toLowerCase()) ||
                           conv.lastMessage.toLowerCase().includes(searchText.toLowerCase());
      
      if (showArchived) {
        return conv.isArchived && matchesSearch;
      } else {
        return !conv.isArchived && matchesSearch;
      }
    })
    .sort((a, b) => {
      // Pinned conversations first
      if (a.isPinned && !b.isPinned) return -1;
      if (!a.isPinned && b.isPinned) return 1;
      
      // Then by timestamp (most recent first)
      const timeA = new Date(a.timestamp);
      const timeB = new Date(b.timestamp);
      return timeB - timeA;
    });

  // Pull to refresh functionality
  const onRefresh = () => {
    setRefreshing(true);
    // Simulate API call
    setTimeout(() => {
      setRefreshing(false);
      Alert.alert('Refreshed', 'Conversations updated successfully!');
    }, 1000);
  };

  // Handle conversation long press
  const handleConversationLongPress = (item) => {
    setSelectedChat(item);
    setShowChatOptions(true);
  };

  // Handle chat option actions
  const handleChatAction = (action) => {
    if (!selectedChat) return;

    switch (action) {
      case 'pin':
        setConversations(prev => prev.map(conv => 
          conv.id === selectedChat.id ? { ...conv, isPinned: !conv.isPinned } : conv
        ));
        Alert.alert(
          selectedChat.isPinned ? 'Unpinned' : 'Pinned', 
          `${selectedChat.name} chat ${selectedChat.isPinned ? 'unpinned' : 'pinned to top'}`
        );
        break;
      
      case 'markRead':
        const hasUnread = selectedChat.unreadCount > 0;
        setConversations(prev => prev.map(conv => 
          conv.id === selectedChat.id ? { 
            ...conv, 
            unreadCount: hasUnread ? 0 : 1, 
            isRead: hasUnread 
          } : conv
        ));
        Alert.alert(
          hasUnread ? 'Marked as Read' : 'Marked as Unread', 
          `Chat ${hasUnread ? 'marked as read' : 'marked as unread'}`
        );
        break;
      
      case 'archive':
        const isArchived = selectedChat.isArchived;
        setConversations(prev => prev.map(conv => 
          conv.id === selectedChat.id ? { ...conv, isArchived: !isArchived } : conv
        ));
        Alert.alert(
          isArchived ? 'Unarchived' : 'Archived', 
          `${selectedChat.name} chat ${isArchived ? 'unarchived' : 'archived'}`
        );
        break;
      
      case 'delete':
        Alert.alert(
          'Delete Chat',
          `Are you sure you want to delete the chat with ${selectedChat.name}?`,
          [
            { text: 'Cancel', style: 'cancel' },
            { 
              text: 'Delete', 
              style: 'destructive', 
              onPress: () => {
                setConversations(prev => prev.filter(conv => conv.id !== selectedChat.id));
                Alert.alert('Deleted', 'Chat deleted successfully');
              }
            }
          ]
        );
        break;
    }
    
    setShowChatOptions(false);
    setSelectedChat(null);
  };

  // Render conversation item
    const renderConversationItem = ({ item }) => (
    <TouchableOpacity
      style={styles.conversationItem}
      onPress={() =>
                navigation.navigate('Chat', {
                    userID: currentUserID,
                    name: currentName,
                    backgroundColor: currentBackgroundColor,
                    chatWith: item.name,
                    chatWithId: item.id,
        })
      }
      onLongPress={() => handleConversationLongPress(item)}
    >
      {/* Avatar */}
            <View style={styles.avatarContainer}>
                <View style={[styles.avatar, { backgroundColor: item.avatarColor }]}>
                    <Text style={styles.avatarText}>{item.avatar}</Text>
                </View>
                {item.isOnline && <View style={styles.onlineIndicator} />}
            </View>
            
      {/* Content */}
            <View style={styles.conversationContent}>
                <View style={styles.conversationHeader}>
                    <View style={styles.nameContainer}>
            {item.isPinned && (
              <Ionicons 
                name="pin" 
                size={14} 
                color={Colors.primary} 
                style={styles.pinIcon}
              />
            )}
            <Text style={styles.conversationName}>{item.name}</Text>
                    </View>
          <Text style={styles.messageTime}>{item.timestamp}</Text>
                </View>
                
                <View style={styles.conversationFooter}>
          <View style={styles.lastMessageContainer}>
            {(item.isAudio || item.isPhoto) && (
              <Ionicons 
                name={item.isPhoto ? 'camera' : 'musical-notes'}
                size={14} 
                color={Colors.textLightSecondary}
                style={styles.mediaIcon}
              />
            )}
                    <Text style={[
                        styles.lastMessage, 
                        (item.isAudio || item.isPhoto) && styles.mediaMessage
                    ]} numberOfLines={1}>
                        {item.lastMessage}
                    </Text>
          </View>
                    {item.unreadCount > 0 && (
                        <View style={styles.unreadBadge}>
                            <Text style={styles.unreadText}>{item.unreadCount}</Text>
                        </View>
                    )}
                </View>
            </View>
    </TouchableOpacity>
    );

  // Render bottom tab
  const renderBottomTab = (tabName, iconName, isActive) => (
        <TouchableOpacity
            style={styles.bottomTab}
            onPress={() => {
                setActiveTab(tabName);
        // Handle navigation for different tabs
        if (tabName === 'Settings') {
                    navigation.navigate('Settings', {
                        userID: currentUserID,
                        name: currentName,
                        backgroundColor: currentBackgroundColor,
                    });
                } else if (tabName === 'Contacts') {
                    navigation.navigate('NewChat', {
                        userID: currentUserID,
                        name: currentName,
                        backgroundColor: currentBackgroundColor,
                    });
        } else if (tabName === 'Calls') {
          Alert.alert('Calls', 'Call functionality coming soon!');
        } else if (tabName === 'Saved') {
          Alert.alert('Saved Messages', 'Saved messages feature coming soon!');
        }
      }}
    >
      <View style={[
        styles.tabIconContainer,
        isActive && { backgroundColor: Colors.primary }
      ]}>
        <Ionicons 
          name={iconName} 
          size={20} 
          color={isActive ? Colors.textDarkPrimary : Colors.textLightSecondary} 
          style={styles.tabIcon}
        />
            </View>
      <Text style={[
        styles.bottomTabText,
        { color: isActive ? Colors.primary : Colors.textLightSecondary }
      ]}>
        {tabName}
      </Text>
        </TouchableOpacity>
    );

    return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Text style={styles.headerTitle}>
            {showArchived ? 'Archived Chats' : 'Messages'}
          </Text>
          {showArchived && (
            <Button
              label="Back"
              link
              onPress={() => setShowArchived(false)}
            />
          )}
        </View>
        <View style={styles.headerRight}>
          {!showArchived && (
            <Button
              label="Edit"
              link
              onPress={() => setShowArchived(true)}
              style={{ marginRight: 8 }}
            />
          )}
          <Button
            label="New"
            size={Button.sizes.small}
            backgroundColor={Colors.primary}
            labelStyle={{ color: Colors.textDarkPrimary }}
            onPress={() =>
                                navigation.navigate('NewChat', {
                                    userID: currentUserID,
                                    name: currentName,
                                    backgroundColor: currentBackgroundColor,
              })
            }
          />
        </View>
                </View>

      {/* Enhanced Search Bar */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBarWrapper}>
          <View style={styles.searchIconContainer}>
            <Ionicons name="search" size={18} color={Colors.textLightSecondary} />
          </View>
          <TextField
            placeholder="Search conversations..."
                        value={searchText}
                        onChangeText={setSearchText}
                        style={styles.searchInput}
            placeholderTextColor={Colors.textLightSecondary}
            containerStyle={styles.searchInputContainer}
            fieldStyle={styles.searchField}
            hideUnderline={true}
            enableErrors={false}
          />
          {searchText.length > 0 && (
            <TouchableOpacity
              style={styles.clearButton}
              onPress={() => setSearchText('')}
            >
              <Ionicons name="close-circle" size={18} color={Colors.textLightSecondary} />
            </TouchableOpacity>
          )}
                </View>
            </View>

            {/* Conversations List */}
            <FlatList
                data={filteredConversations}
                renderItem={renderConversationItem}
        keyExtractor={item => item.id}
                style={styles.conversationsList}
                showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={Colors.primary}
            colors={[Colors.primary]}
          />
        }
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyIcon}>🔍</Text>
            <Text style={styles.emptyTitle}>No conversations found</Text>
            <Text style={styles.emptySubtitle}>
              {searchText ? 'Try adjusting your search terms' : 'Start a new conversation'}
            </Text>
          </View>
        }
      />

      {/* Bottom Navigation */}
      <View style={styles.bottomNavigation}>
        {renderBottomTab('Chats', 'chatbubbles', activeTab === 'Chats')}
        {renderBottomTab('Calls', 'call', activeTab === 'Calls')}
        {renderBottomTab('Saved', 'bookmark', activeTab === 'Saved')}
        {renderBottomTab('Contacts', 'people', activeTab === 'Contacts')}
        {renderBottomTab('Settings', 'settings', activeTab === 'Settings')}
      </View>

      {/* Custom Chat Options Modal */}
      <Modal
        visible={showChatOptions}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowChatOptions(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setShowChatOptions(false)}
        >
          <TouchableOpacity
            style={styles.modalContent}
            activeOpacity={1}
            onPress={() => {}} // Prevent closing when tapping inside modal
          >
            <Text style={styles.modalTitle}>Chat Options</Text>
            <Text style={styles.modalSubtitle}>Options for {selectedChat?.name}:</Text>
            
            <View style={styles.modalOptions}>
              {/* Pin/Unpin Option */}
              <TouchableOpacity
                style={styles.modalOption}
                onPress={() => handleChatAction('pin')}
              >
                <Ionicons 
                  name={selectedChat?.isPinned ? 'pin' : 'pin-outline'} 
                  size={18} 
                  color={Colors.primary}
                  style={styles.modalOptionIcon}
                />
                <Text style={styles.modalOptionText}>
                  {selectedChat?.isPinned ? 'Unpin Chat' : 'Pin Chat'}
                </Text>
              </TouchableOpacity>

              {/* Mark as Read/Unread Option */}
              <TouchableOpacity
                style={styles.modalOption}
                onPress={() => handleChatAction('markRead')}
              >
                <Ionicons 
                  name={selectedChat?.unreadCount > 0 ? 'checkmark-circle' : 'mail-unread'} 
                  size={18} 
                  color={Colors.success}
                  style={styles.modalOptionIcon}
                />
                <Text style={styles.modalOptionText}>
                  {selectedChat?.unreadCount > 0 ? 'Mark as Read' : 'Mark as Unread'}
                </Text>
              </TouchableOpacity>

              {/* Archive/Unarchive Option */}
              <TouchableOpacity
                style={styles.modalOption}
                onPress={() => handleChatAction('archive')}
              >
                <Ionicons 
                  name={selectedChat?.isArchived ? 'archive' : 'archive-outline'} 
                  size={18} 
                  color={Colors.warning}
                  style={styles.modalOptionIcon}
                />
                <Text style={styles.modalOptionText}>
                  {selectedChat?.isArchived ? 'Unarchive Chat' : 'Archive Chat'}
                </Text>
              </TouchableOpacity>

              {/* Delete Option */}
              <TouchableOpacity
                style={[styles.modalOption, styles.deleteOption]}
                onPress={() => handleChatAction('delete')}
              >
                <Ionicons 
                  name="trash" 
                  size={18} 
                  color={Colors.error}
                  style={styles.modalOptionIcon}
                />
                <Text style={[styles.modalOptionText, styles.deleteText]}>
                  Delete Chat
                </Text>
              </TouchableOpacity>

              {/* Cancel Option */}
              <TouchableOpacity
                style={[styles.modalOption, styles.cancelOption]}
                onPress={() => setShowChatOptions(false)}
              >
                <Text style={styles.cancelText}>Cancel</Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        </TouchableOpacity>
      </Modal>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    backgroundColor: Colors.backgroundLight,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
    paddingVertical: 16,
        paddingTop: 50,
    backgroundColor: Colors.surfaceLight,
        borderBottomWidth: 1,
    borderBottomColor: Colors.borderLight,
    },
  headerLeft: {
    flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
  },
  headerRight: {
        flexDirection: 'row',
        alignItems: 'center',
    },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.textLightPrimary,
    },
    searchContainer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: Colors.backgroundLight,
    },
  searchBarWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
    backgroundColor: Colors.backgroundSecondaryLight,
    borderRadius: 16,
    paddingHorizontal: 4,
    paddingVertical: 4,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  searchIconContainer: {
        paddingHorizontal: 12,
        paddingVertical: 8,
    },
    searchIcon: {
    fontSize: 16,
    color: Colors.textLightSecondary,
    },
  searchInputContainer: {
        flex: 1,
    backgroundColor: 'transparent',
  },
  searchField: {
    backgroundColor: 'transparent',
    borderWidth: 0,
    paddingVertical: 0,
    },
    searchInput: {
        fontSize: 16,
    color: Colors.textLightPrimary,
    paddingVertical: 8,
    paddingHorizontal: 8,
  },
  clearButton: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginRight: 4,
  },
  clearIcon: {
        fontSize: 16,
    color: Colors.textLightSecondary,
    fontWeight: '600',
    },
    conversationsList: {
        flex: 1,
    },
    conversationItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: Colors.surfaceLight,
        borderBottomWidth: 1,
    borderBottomColor: Colors.dividerLight,
    },
    avatarContainer: {
    marginRight: 16,
        position: 'relative',
    },
    avatar: {
        width: 50,
        height: 50,
        borderRadius: 25,
        justifyContent: 'center',
        alignItems: 'center',
    },
    avatarText: {
    color: Colors.textDarkPrimary,
    fontWeight: '700',
        fontSize: 18,
    },
    onlineIndicator: {
        position: 'absolute',
        bottom: 2,
        right: 2,
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: Colors.success,
        borderWidth: 2,
    borderColor: Colors.surfaceLight,
    },
    conversationContent: {
        flex: 1,
    },
    conversationHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 4,
    },
    nameContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
  pinIcon: {
    marginRight: 6,
  },
  lastMessageContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  mediaIcon: {
    marginRight: 6,
  },
    conversationName: {
    fontSize: 17,
        fontWeight: '600',
    color: Colors.textLightPrimary,
    },
    messageTime: {
    fontSize: 13,
    color: Colors.textLightSecondary,
    },
    conversationFooter: {
        flexDirection: 'row',
    alignItems: 'center',
        justifyContent: 'space-between',
    },
    lastMessage: {
    fontSize: 15,
    color: Colors.textLightSecondary,
        flex: 1,
        marginRight: 8,
    },
    mediaMessage: {
    color: Colors.primary,
        fontWeight: '500',
    },
    unreadBadge: {
    backgroundColor: Colors.primary,
    borderRadius: 12,
    minWidth: 24,
    height: 24,
        justifyContent: 'center',
        alignItems: 'center',
    paddingHorizontal: 8,
    },
    unreadText: {
    color: Colors.textDarkPrimary,
        fontSize: 12,
    fontWeight: '700',
    },
    bottomNavigation: {
        flexDirection: 'row',
        justifyContent: 'space-around',
    paddingVertical: 16,
    paddingBottom: 34,
    backgroundColor: Colors.surfaceLight,
        borderTopWidth: 1,
    borderTopColor: Colors.borderLight,
    },
    bottomTab: {
        alignItems: 'center',
        flex: 1,
    },
    tabIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
        justifyContent: 'center',
        alignItems: 'center',
    marginBottom: 6,
  },
  tabIcon: {
    fontSize: 20,
    },
    bottomTabText: {
        fontSize: 12,
        fontWeight: '500',
    },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.textLightPrimary,
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 14,
    color: Colors.textLightSecondary,
    textAlign: 'center',
    paddingHorizontal: 40,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: Colors.surfaceLight,
    borderRadius: 16,
    padding: 24,
    marginHorizontal: 20,
    maxWidth: 300,
    width: '100%',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 8,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.textLightPrimary,
    textAlign: 'center',
    marginBottom: 8,
  },
  modalSubtitle: {
    fontSize: 14,
    color: Colors.textLightSecondary,
    textAlign: 'center',
    marginBottom: 20,
  },
  modalOptions: {
    gap: 8,
  },
  modalOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    backgroundColor: Colors.backgroundSecondaryLight,
  },
  modalOptionIcon: {
    marginRight: 12,
    width: 24,
    textAlign: 'center',
  },
  modalOptionText: {
    fontSize: 16,
    color: Colors.textLightPrimary,
    flex: 1,
  },
  deleteOption: {
    backgroundColor: '#FFEBEE',
    marginTop: 8,
  },
  deleteText: {
    color: Colors.error,
  },
  cancelOption: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: Colors.borderLight,
    marginTop: 8,
  },
  cancelText: {
    fontSize: 16,
    color: Colors.textLightSecondary,
    textAlign: 'center',
    flex: 1,
  },
});

export default MessagesList;
