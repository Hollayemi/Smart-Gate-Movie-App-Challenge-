import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useColorScheme } from 'nativewind';
import React from 'react';
import { Image, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import MovieCardLarge from '../MovieCard/MovieCardLarge';
import { SearchHeaderProps } from './types';

const SearchHeader: React.FC<SearchHeaderProps> = ({
    onBackPress,
    placeholder = 'Search movies...',
    searchValue = '',
    onSearchChange,
    onFilterPress,
    headerTitle,
    showFilter = true,
    className = '',
}) => {
    const { colorScheme } = useColorScheme();
    const insets = useSafeAreaInsets();
    const iconColor = colorScheme === 'dark' ? '#ffffff' : '#000000';
    const placeholderColor = colorScheme === 'dark' ? '#9CA3AF' : '#6B7280';

    return (
        <>
            <View className={`px4 py-3 relative bg-white dark:bg-slate-900 ${className}`}>

                <View style={{ height: insets.top }} className=" overflow-hidden" />
                <View className="flex-row px-4 items-center justify-between mb-4 z-50">
                    <TouchableOpacity
                        onPress={() => router.back()}
                        className="mr-4 p-2"
                        activeOpacity={0.7}
                    >
                        <Ionicons name="arrow-back" size={24} color={iconColor} />
                    </TouchableOpacity>

                    <Text className="flex-1 text-center text-gray-900 dark:text-white font-bold text-2xl">
                        {headerTitle}
                    </Text>

                    <View className="w-10" />
                </View>
                
                <View className="flex-row items-center px-4 mb-5">
                    <View className="flex-1 bg-gray-100 dark:bg-slate-800 rounded-full px-4 py-3 flex-row items-center">
                        <Ionicons name="search" size={20} color={placeholderColor} />
                        <TextInput
                            className="flex-1 ml-2 text-gray-900 dark:text-white text-base "
                            placeholder={placeholder}
                            placeholderTextColor={placeholderColor}
                            value={searchValue}
                            onChangeText={onSearchChange}
                            autoFocus
                        />
                    </View>

                    {showFilter && (
                        <TouchableOpacity
                            onPress={onFilterPress}
                            className="ml-3 p-2"
                            activeOpacity={0.7}
                        >
                            <Ionicons name="options-outline" size={24} color={iconColor} />
                        </TouchableOpacity>
                    )}
                </View>
                <MovieCardLarge
                    movie={{
                        id: 1,
                        title: 'Peaky Blinders',
                        poster_path: 'https://image.tmdb.org/t/p/w500/vUUqzWa2LnHIVqkaKVlVGkVcZIW.jpg',
                        backdrop_path: 'https://image.tmdb.org/t/p/w500/vUUqzWa2LnHIVqkaKVlVGkVcZIW.jpg',
                        overview: 'Lorem Ipsum simply dummy text of the printing and typesetting industry.'
                    }}
                    hideOverlay
                    onPress={() => console.log('Featured movie pressed')}
                    className='mx-0 overflow-hidden w-full h-28 absolute top-0 opacity-20 z-0'
                    onWatchPress={() => console.log('Watch now pressed')}
                />
            </View>
        </>
    );
};

export default SearchHeader;

export function Pattern() {
    return (
        <View className="relative opacity-40">
            <Image
                source={require("@/assets/images/gradient/auth1.png")}
                className="!absolute -top-40 left-0 opa"
            />
            <Image
                source={require("@/assets/images/gradient/auth2.png")}
                className="!absolute -top-40 left-0"
            />
        </View>
    );
}
