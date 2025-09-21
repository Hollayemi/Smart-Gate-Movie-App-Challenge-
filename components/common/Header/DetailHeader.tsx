import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useColorScheme } from 'nativewind';
import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { DetailHeaderProps } from './types';

const DetailHeader: React.FC<DetailHeaderProps> = ({
    onBackPress,
    onFavoritePress,
    isFavorite = false,
    showFavorite = true,
    className = '',
}) => {
    const { colorScheme } = useColorScheme();
    const iconColor = colorScheme === 'dark' ? '#ffffff' : '#ffffff';

    return (
        <View className={`absolute top-0 left-0 right-0 z-10 flex-row items-center justify-between px-4 py-3 pt-12 ${className}`}>
            <TouchableOpacity
                onPress={() => router.back()}
                className="w-10 h-10 bg-black/30 rounded-full items-center justify-center"
                activeOpacity={0.7}
            >
                <Ionicons name="arrow-back" size={24} color="#ffffff" />
            </TouchableOpacity>

            {showFavorite && (
                <TouchableOpacity
                    onPress={onFavoritePress}
                    className="w-10 h-10 bg-black/30 rounded-full items-center justify-center"
                    activeOpacity={0.7}
                >
                    <Ionicons
                        name={isFavorite ? "heart" : "heart-outline"}
                        size={24}
                        color={isFavorite ? "#EF4444" : "#ffffff"}
                    />
                </TouchableOpacity>
            )}
        </View>
    );
};

export default DetailHeader;