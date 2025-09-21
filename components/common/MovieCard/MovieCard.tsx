import { useBookmarks } from '@/hooks/useBookmark';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useColorScheme } from 'nativewind';
import React from 'react';
import { Image, Text, TouchableOpacity, View } from 'react-native';
import { Toast } from 'toastify-react-native';
import { MovieCardProps } from './types';

const MovieCard: React.FC<MovieCardProps> = ({
    movie,
    onPress,
    showFavorite = true,
    size = 'medium',
    className = '',
}) => {
    const { colorScheme } = useColorScheme();
    const { isBookmarked, toggleBookmark } = useBookmarks();
    const bookmarked = isBookmarked(movie.id);

    const cardSizes = {
        small: 'w-24 h-36',
        medium: 'w-32 h-52',
        large: 'w-40 h-60',
    };

    const imageSizes = {
        small: 'w-24 h-32',
        medium: 'w-full h-36',
        large: 'w-40 h-44',
    };

    const handleBookmarkPress = () => {
        const success = toggleBookmark((movie), () => {
            Toast.show({
                type: 'success',
                text1: bookmarked ? 'Removed from Bookmarks' : 'Added to Bookmarks',
                text2: `${movie.title} ${bookmarked ? 'removed from' : 'added to'} your bookmarks`,
            });
        });

        if (!success) {
            Toast.show({
                type: 'error',
                text1: 'Error',
                text2: 'Failed to update bookmark',
            });
        }
    };

    return (
        <TouchableOpacity
            onPress={() => router.push({ pathname: "/home/details", params: { data: JSON.stringify(movie) } })}
            className={`${cardSizes[size]} pr-2  ${className}`}
            activeOpacity={0.8}
        >
            <View className="relative">
                <Image
                    source={{ uri: movie.poster_path }}
                    className={`${imageSizes[size]} rounded-xl bg-gray-300 dark:bg-slate-700`}
                    resizeMode="cover"
                />

                {showFavorite && (
                    <TouchableOpacity
                        onPress={handleBookmarkPress}
                        className="absolute top-2 right-2 w-8 h-8 bg-black/50 rounded-full items-center justify-center"
                        activeOpacity={0.7}
                    >
                        <Ionicons
                            name={bookmarked ? "heart" : "heart-outline"}
                            size={16}
                            color={bookmarked ? "#EF4444" : "#ffffff"}
                        />
                    </TouchableOpacity>
                )}

                {movie.vote_average && (
                    <View className="absolute bottom-2 left-2 bg-black/70 px-2 py-1 rounded-lg flex-row items-center">
                        <Ionicons name="star" size={12} color="#FCD34D" />
                        <Text className="text-white text-xs ml-1 font-medium">
                            {movie.vote_average.toFixed(1)}
                        </Text>
                    </View>
                )}
            </View>

            <Text
                className="text-gray-900 dark:text-white font-medium text-base mt-2"
                numberOfLines={2}
            >
                {movie.title}
            </Text>

            {movie.release_date && (
                <Text className="text-gray-500 dark:text-gray-400 text-xs mt-1">
                    {movie.release_date}
                </Text>
            )}
        </TouchableOpacity>
    );
};

export default MovieCard;