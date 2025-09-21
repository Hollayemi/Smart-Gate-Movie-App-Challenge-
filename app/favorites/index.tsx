import AppWrapper from '@/components/common/AppWrapper';
import { SearchHeaderProps } from '@/components/common/Header';
import SearchCard from '@/components/common/MovieCard/SearchCard';
import { useBookmarks } from '@/hooks/useBookmark';
import { useMovies } from '@/hooks/useMovie';
import React, { useEffect, useState } from 'react';
import { FlatList, Text, TouchableOpacity, View } from 'react-native';

const FavouriteScreen: React.FC = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedGenre, setSelectedGenre] = useState('All');
    const [favorites, setFavorites] = useState<number[]>([]);
    const { bookmarks, toggleBookmark } = useBookmarks();


    const genres = ['All', 'Comedy', 'Animation', 'Documentary'];


    const headerProps: SearchHeaderProps = {
        searchValue: searchQuery,
        headerTitle: "Favourite",
        onSearchChange: setSearchQuery,
        onBackPress: () => console.log('Back pressed'),
        onFilterPress: () => console.log('Filter pressed'),
        placeholder: 'Search Favourite',
    };

    const toggleFavorite = (movieId: number) => {
        setFavorites(prev =>
            prev.includes(movieId)
                ? prev.filter(id => id !== movieId)
                : [...prev, movieId]
        );
    };

    const renderGenreButton = (genre: string) => (
        <TouchableOpacity
            key={genre}
            onPress={() => setSelectedGenre(genre)}
            className={`px-4 py-2 rounded-full mr-3 ${selectedGenre === genre
                ? 'bg-orange-500'
                : 'bg-gray-100 dark:bg-slate-800'
                }`}
            activeOpacity={0.7}
        >
            <Text
                className={`font-medium ${selectedGenre === genre
                    ? 'text-white'
                    : 'text-gray-700 dark:text-gray-300'
                    }`}
            >
                {genre}
            </Text>
        </TouchableOpacity>
    );

    const renderMovieItem = ({ item, index }: { item: any; index: number }) => (
        <View className={`${index % 2 === 0 ? 'pr-2' : 'pl-2'} mb-4`}>
            <SearchCard
                movie={item}
                isFavorite={favorites.includes(item.id)}
                onFavoritePress={() => toggleFavorite(item.id)}
                onPress={() => console.log('Movie pressed:', item.title)}
                size="large"
            />
        </View>
    );

    return (
        <AppWrapper
            headerType="search"
            headerProps={headerProps}
        >
            <View className="flex-1 -mt-" style={{ marginTop: -20 }}>
                {/* Genre Filter */}
                <View className="px-4 py-4 mb-4">
                    <FlatList
                        data={genres}
                        renderItem={({ item }) => renderGenreButton(item)}
                        horizontal
                        showsHorizontalScrollIndicator={false}
                    />
                </View>

                <FlatList
                    data={bookmarks}
                    renderItem={renderMovieItem}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={{ padding: 16 }}
                />
            </View>
        </AppWrapper>
    );
};

export default FavouriteScreen;