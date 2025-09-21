import React, { useState } from 'react';
import { TouchableOpacity, Text, View, StyleSheet, Alert, Modal } from "react-native";
import { useActionSheet } from '@expo/react-native-action-sheet';
import * as ImagePicker from 'expo-image-picker';
import * as Location from 'expo-location';
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons, MaterialIcons, Feather } from '@expo/vector-icons';
import { Colors } from './Colors';


const CustomActions = ({ wrapperStyle, iconTextStyle, onSend, storage, userID, userName }) => {
    const [showCustomModal, setShowCustomModal] = useState(false);
    const actionSheet = useActionSheet();
    
    const onActionPress = () => {
        setShowCustomModal(true);
    };

    const handleActionSelect = (action) => {
        setShowCustomModal(false);
        switch (action) {
            case 'gallery':
                pickImage();
                break;
            case 'camera':
                takePhoto();
                break;
            case 'location':
                getLocation();
                break;
            case 'emoji':
                sendEmoji();
                break;
            default:
                break;
        }
    };

    const generateReference = (uri) => {
        const imageName = uri.split("/")[uri.split("/").length - 1];
        const timeStamp = (new Date()).getTime();
        return `${userID}-${timeStamp}-${imageName}`;
    }

    const pickImage = async () => {
        let permissions = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (permissions?.granted) {
            let result = await ImagePicker.launchImageLibraryAsync();
            if (!result.canceled) await uploadAndSendImage(result.assets[0].uri);
            else Alert.alert("Permissions haven't been granted.");
        }
    }

    const takePhoto = async () => {
        let permissions = await ImagePicker.requestCameraPermissionsAsync();
        if (permissions?.granted) {
            let result = await ImagePicker.launchCameraAsync();
            if (!result.canceled) await uploadAndSendImage(result.assets[0].uri);
            else Alert.alert("Permissions haven't been granted.");
        }
    }

    const uploadAndSendImage = async (imageURI) => {
        const uniqueRefString = generateReference(imageURI);
        const newUploadRef = ref(storage, uniqueRefString);
        const response = await fetch(imageURI);
        const blob = await response.blob();
        uploadBytes(newUploadRef, blob).then(async (snapshot) => {
            const imageURL = await getDownloadURL(snapshot.ref);
            onSend([{
                _id: new Date().getTime(),
                createdAt: new Date(),
                text: '',
                user: { _id: userID, name: userName },
                image: imageURL
            }])
        });
    };

    const getLocation = async () => {
        let permissions = await Location.requestForegroundPermissionsAsync();
        if (permissions?.granted) {
            const location = await Location.getCurrentPositionAsync({});
            if (location) {
                onSend([{
                    _id: new Date().getTime(),
                    createdAt: new Date(),
                    text: '',
                    user: { _id: userID, name: userName },
                    location: {
                        longitude: location.coords.longitude,
                        latitude: location.coords.latitude,
                    },
                }])

            } else Alert.alert("Error occurred while fetching location");
        } else Alert.alert("Permissions haven't been granted.");
    };

    const sendEmoji = () => {
        const emojis = ['😀', '😂', '😍', '🤔', '👍', '❤️', '🎉', '🔥', '💯', '🚀'];
        const randomEmoji = emojis[Math.floor(Math.random() * emojis.length)];
        
        onSend([{
            _id: new Date().getTime(),
            createdAt: new Date(),
            text: randomEmoji,
            user: { _id: userID, name: userName },
        }]);
    };

    return (
        <>
            <TouchableOpacity style={styles.container} onPress={onActionPress}>
                <LinearGradient
                    colors={[Colors.primary, Colors.primaryDark]}
                    style={[styles.wrapper, wrapperStyle]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                >
                    <Ionicons name="add" size={20} color="white" style={styles.icon} />
                </LinearGradient>
            </TouchableOpacity>

            {/* Custom Actions Modal */}
            <Modal
                visible={showCustomModal}
                transparent={true}
                animationType="fade"
                onRequestClose={() => setShowCustomModal(false)}
            >
                <TouchableOpacity
                    style={styles.modalOverlay}
                    activeOpacity={1}
                    onPress={() => setShowCustomModal(false)}
                >
                    <TouchableOpacity
                        style={styles.modalContent}
                        activeOpacity={1}
                        onPress={() => {}} // Prevent closing when tapping inside modal
                    >
                        <Text style={styles.modalTitle}>Send Media</Text>
                        <Text style={styles.modalSubtitle}>Choose what you'd like to send</Text>
                        
                        <View style={styles.actionsGrid}>
                            {/* Gallery */}
                            <TouchableOpacity
                                style={styles.actionButton}
                                onPress={() => handleActionSelect('gallery')}
                            >
                                <View style={[styles.actionIconContainer, { backgroundColor: Colors.primary + '20' }]}>
                                    <Ionicons name="images" size={24} color={Colors.primary} />
                                </View>
                                <Text style={styles.actionLabel}>Gallery</Text>
                            </TouchableOpacity>

                            {/* Camera */}
                            <TouchableOpacity
                                style={styles.actionButton}
                                onPress={() => handleActionSelect('camera')}
                            >
                                <View style={[styles.actionIconContainer, { backgroundColor: Colors.success + '20' }]}>
                                    <Ionicons name="camera" size={24} color={Colors.success} />
                                </View>
                                <Text style={styles.actionLabel}>Camera</Text>
                            </TouchableOpacity>

                            {/* Location */}
                            <TouchableOpacity
                                style={styles.actionButton}
                                onPress={() => handleActionSelect('location')}
                            >
                                <View style={[styles.actionIconContainer, { backgroundColor: Colors.warning + '20' }]}>
                                    <Ionicons name="location" size={24} color={Colors.warning} />
                                </View>
                                <Text style={styles.actionLabel}>Location</Text>
                            </TouchableOpacity>

                            {/* Emoji */}
                            <TouchableOpacity
                                style={styles.actionButton}
                                onPress={() => handleActionSelect('emoji')}
                            >
                                <View style={[styles.actionIconContainer, { backgroundColor: Colors.accent + '20' }]}>
                                    <Ionicons name="happy" size={24} color={Colors.accent} />
                                </View>
                                <Text style={styles.actionLabel}>Emoji</Text>
                            </TouchableOpacity>
                        </View>

                        {/* Cancel Button */}
                        <TouchableOpacity
                            style={styles.cancelButton}
                            onPress={() => setShowCustomModal(false)}
                        >
                            <Text style={styles.cancelText}>Cancel</Text>
                        </TouchableOpacity>
                    </TouchableOpacity>
                </TouchableOpacity>
            </Modal>
        </>
    );
};

const styles = StyleSheet.create({
    container: {
        width: 36,
        height: 36,
        marginLeft: 8,
        marginBottom: 8,
        marginRight: 4,
    },
    wrapper: {
        borderRadius: 18,
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: Colors.primary,
        shadowOffset: {
            width: 0,
            height: 4,
        },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 6,
    },
    icon: {
        backgroundColor: 'transparent',
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    modalContent: {
        backgroundColor: Colors.surfaceLight,
        borderRadius: 20,
        padding: 24,
        marginHorizontal: 20,
        maxWidth: 320,
        width: '100%',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 8,
        },
        shadowOpacity: 0.25,
        shadowRadius: 16,
        elevation: 12,
    },
    modalTitle: {
        fontSize: 22,
        fontWeight: '700',
        color: Colors.textLightPrimary,
        textAlign: 'center',
        marginBottom: 8,
    },
    modalSubtitle: {
        fontSize: 14,
        color: Colors.textLightSecondary,
        textAlign: 'center',
        marginBottom: 24,
    },
    actionsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        marginBottom: 20,
    },
    actionButton: {
        width: '48%',
        alignItems: 'center',
        paddingVertical: 16,
        paddingHorizontal: 12,
        backgroundColor: Colors.backgroundSecondaryLight,
        borderRadius: 16,
        marginBottom: 12,
    },
    actionIconContainer: {
        width: 48,
        height: 48,
        borderRadius: 24,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 8,
    },
    actionLabel: {
        fontSize: 14,
        fontWeight: '600',
        color: Colors.textLightPrimary,
        textAlign: 'center',
    },
    cancelButton: {
        backgroundColor: 'transparent',
        borderWidth: 1,
        borderColor: Colors.borderLight,
        borderRadius: 16,
        paddingVertical: 14,
        alignItems: 'center',
    },
    cancelText: {
        fontSize: 16,
        fontWeight: '600',
        color: Colors.textLightSecondary,
    },
});

export default CustomActions;