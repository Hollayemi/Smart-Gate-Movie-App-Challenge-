import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { ImageBackground, Text, TouchableOpacity, View } from 'react-native';
import { MovieCardLargeProps } from './types';

const MovieCardLarge: React.FC<MovieCardLargeProps> = ({
    movie,
    onPress,
    onWatchPress,
    className = '',
    hideOverlay = false
}) => {

    return (
        <TouchableOpacity
            onPress={onPress}
            className={`mx-3 mb-6 ${className}`}
            activeOpacity={!hideOverlay ? 0.9 : 1}
        >
            <ImageBackground
                source={{ uri: movie.backdrop_path || movie.poster_path }}
                className="h-48 min-w-full rounded-2xl overflow-hidden"
                resizeMode="cover"
            >
                <LinearGradient
                    colors={['transparent', 'rgba(0,0,0,0.8)']}
                    style={{ height: "100%", display: hideOverlay ? "none" : "flex" }}
                    className="flex-1 justify-end p-4 !h-48"
                >
                    <View className="bg-orange-500 self-start px-2 py-1 rounded-md mb-2">
                        <Text className="text-white text-xs font-medium">
                            Watch the popular movie
                        </Text>
                    </View>
                    <View className='p-4'>
                        <Text className="text-white font-bold text-xl mb-2" numberOfLines={2}>
                            {movie.title}
                        </Text>

                        <Text className="text-gray-200 text-m mb-4 leading-6 text-base" numberOfLines={2}>
                            {movie.overview}
                        </Text>

                        <TouchableOpacity
                            onPress={onWatchPress}
                            className="bg-orange-500 self-start px-4 py-2 rounded-lg flex-row items-center"
                            activeOpacity={0.8}
                        >
                            <Text className="text-white font-semibold mr-2">Watch Now</Text>
                            <Ionicons name="play" size={16} color="white" />
                        </TouchableOpacity>
                    </View>
                </LinearGradient>
            </ImageBackground>
        </TouchableOpacity>
    );
};

export default MovieCardLarge;