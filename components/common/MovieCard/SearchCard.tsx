import { useBookmarks } from '@/hooks/useBookmark';
import { Ionicons } from '@expo/vector-icons';
import { Star } from 'lucide-react-native';
import { useColorScheme } from 'nativewind';
import React from 'react';
import { Image, Text, TouchableOpacity, View } from 'react-native';
import { Toast } from 'toastify-react-native';
import { MovieCardProps } from './types';

const SearchCard: React.FC<MovieCardProps> = ({
    movie,
    onPress,
    showFavorite = true,
    screenWidth,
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
        medium: 'w-32 h-36',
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
            onPress={onPress}
            className={`relative ${className} mb-3 mt-5`}
            style={{ width: screenWidth ? 300 : "100%" }}
            activeOpacity={0.8}
        >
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
            <View className="flex-row bg-white dark:bg-slate-800 rounded-2xl shadow-md p-3 mb-4">
                {/* Poster */}
                <View className='w-28 h-24 '>
                    <Image
                        source={{ uri: movie.poster_path }}
                        className="w-28 h-40 absolute -top-10 rounded-xl ab"
                        resizeMode="cover"
                    />
                </View>

                {/* Info */}
                <View className="flex-1 ml-4 justify-between">
                    <View>
                        {/* Title */}
                        <Text numberOfLines={screenWidth ? 1 : 2} className="text-lg font-semibold text-black dark:text-white">{movie.title}</Text>
                        <Text numberOfLines={2} className="text-sm mb-2 text-black dark:text-white">{movie.overview}</Text>
                        {/* Rating + Duration */}
                        <View className="flex-row items-center mt-1 space-x-3">
                            <View className="flex-row items-center">
                                <Star size={16} color="#f87171" fill="#f87171" />
                                <Text className="ml-1 text-sm text-gray-700 dark:text-gray-300">
                                    {movie?.vote_average?.toFixed(1)}/10 IMDb
                                </Text>
                            </View>
                            <Text className="text-sm text-gray-700 dark:text-gray-300">{movie.runtime}</Text>
                        </View>
                        {movie.release_date && (
                            <Text className="text-gray-500 dark:text-gray-400 text-xs mt-1">
                                {movie.release_date}
                            </Text>
                        )}
                    </View>

                    {/* Genres */}
                    <View className="flex-row flex-wrap mt-2">
                        {movie.genre_ids?.map((genre, index) => (
                            <View
                                key={index}
                                className="bg-gray-100 dark:bg-slate-700 px-3 py-1 rounded-full mr-2 mt-2"
                            >
                                <Text className="text-xs text-gray-700 dark:text-gray-200">{genre}</Text>
                            </View>
                        ))}
                    </View>
                </View>
            </View>




        </TouchableOpacity>
    );
};

export default SearchCard;