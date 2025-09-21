import AppWrapper from '@/components/common/AppWrapper';
import { MainHeaderProps } from '@/components/common/Header';
import MovieCard from '@/components/common/MovieCard/MovieCard';
import SearchCard from '@/components/common/MovieCard/SearchCard';
import Slider from '@/components/slider';
import { useMovies } from '@/hooks/useMovie';
import { router } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { FlatList, ScrollView, Text, useColorScheme, View } from 'react-native';
const HomeScreen: React.FC = () => {
    const [favorites, setFavorites] = useState<number[]>([]);
    const { movies, loading, fetchMovies } = useMovies();
    useEffect(() => {
        fetchMovies('popular');
    }, []);


    const headerProps: MainHeaderProps = {
        userName: 'Tom',
        showNotificationBadge: true,
        onNotificationPress: () => console.log('Notification pressed'),
        onProfilePress: () => console.log('Profile pressed'),
    };

    const toggleFavorite = (movieId: number) => {
        setFavorites(prev =>
            prev.includes(movieId)
                ? prev.filter(id => id !== movieId)
                : [...prev, movieId]
        );
    };

    const renderMovieCard = ({ item }: { item: any }) => (
        <MovieCard
            movie={item}
            isFavorite={favorites.includes(item.id)}
            onFavoritePress={() => toggleFavorite(item.id)}
        />
    );

    const RenderReccom = ({ item }: { item: any }) => (
        <SearchCard
            movie={item}
            isFavorite={favorites.includes(item.id)}
            onFavoritePress={() => toggleFavorite(item.id)}
            className='mx-3'
            screenWidth
            onPress={() => router.push({ pathname: "/home/details", params: item })}
        />
    );
    const isDark = useColorScheme() === "dark"
    return (
        <AppWrapper
            headerType="home"
            headerProps={headerProps}
        >
            <ScrollView
                className="flex-1 bg-white dark:bg-slate-900 pt-2 border-4"
                style={{ marginTop: -20, borderRadius: 30, borderWidth: 6, borderColor: isDark ? "#0f172a" : "#fff" }}
                showsVerticalScrollIndicator={false}
            >
                <View className="mt-6 pr-2" style={{ marginVertical: 10 }}>
                    <View className="flex-row justify-between items-center px-4 mb-4">
                        <Text className="text-gray-900 !mt-4 dark:text-white font-semibold text-lg">
                            Recommended for you
                        </Text>
                        <Text style={{ color: "#fb923c" }} className="font-medium">See All</Text>
                    </View>


                    <Slider interval={2000} itemsPerView={1.2} height={180} className="">
                        {movies.map((e) => <RenderReccom item={e} />)}
                        {/* <FlatList
                            data={movies}
                            renderItem={renderReccom}
                            horizontal
                            showsHorizontalScrollIndicator={false}
                            contentContainerStyle={{ paddingLeft: 16 }}
                        /> */}
                    </Slider>
                </View>

                <View className="mb-6">
                    <View className="flex-row justify-between items-center px-4 mb-4">
                        <Text className="text-gray-900 dark:text-white font-semibold text-lg">
                            Popular
                        </Text>
                        <Text style={{ color: "#fb923c" }} className="text-orange-500 font-medium">See All</Text>
                    </View>

                    <FlatList
                        data={movies}
                        numColumns={3}
                        renderItem={renderMovieCard}
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={{ paddingLeft: 16 }}
                    />
                </View>
            </ScrollView>
        </AppWrapper>
    );
};

export default HomeScreen;