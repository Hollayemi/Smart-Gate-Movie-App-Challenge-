import AppWrapper from '@/components/common/AppWrapper';
import { DetailHeaderProps } from '@/components/common/Header';
import RenderEpisodeItem from '@/components/Details';
import { Dropdown } from '@/components/Dropdown';
import Slider from '@/components/slider';
import { useBookmarks } from '@/hooks/useBookmark';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams } from 'expo-router';
import { Calendar, Clock1, Star } from 'lucide-react-native';
import React, { useRef, useState } from 'react';
import { Animated, Dimensions, ImageBackground, Pressable, ScrollView, Share, Text, TouchableOpacity, View } from 'react-native';


const MovieDetailScreen = () => {
    const { data }: any = useLocalSearchParams()
    const details = JSON.parse(data)
    const { isBookmarked, toggleBookmark } = useBookmarks();
    const bookmarked = isBookmarked(details.id);
    console.log({ details })
    const [isFavorite, setIsFavorite] = useState(false);
    const [selectedTab, setSelectedTab] = useState('Episodes');
    const [season, selectedSeason] = useState("")
    const tabOffsetValue = useRef(new Animated.Value(0)).current;
    const initialLayout = Dimensions.get("window").width - 35;

    const handleTabPress = (tabName: any, index: any) => {
        setSelectedTab(tabName);
        Animated.spring(tabOffsetValue, {
            toValue: index,
            useNativeDriver: true,
        }).start();
    };

    const movie = {
        id: 1,
        title: 'Peaky Blinders',
        poster: ['https://image.tmdb.org/t/p/w1280/vUUqzWa2LnHIVqkaKVlVGkVcZIW.jpg', "https://image.tmdb.org/t/p/w500/vUUqzWa2LnHIVqkaKVlVGkVcZIW.jpg", 'https://image.tmdb.org/t/p/w1280/vUUqzWa2LnHIVqkaKVlVGkVcZIW.jpg', "https://image.tmdb.org/t/p/w500/vUUqzWa2LnHIVqkaKVlVGkVcZIW.jpg"],
        description: 'Peaky Blinders is a gangster family epic set in 1900s England, centering on a gang who sew razor blades in the peaks of their caps, and their fierce boss Tommy Shelby.',
        year: 2013,
        rating: 8.8,
        duration: '1h 30m',
        genre: ['Crime', 'Drama'],
    };

    const episodes = [
        {
            id: 1,
            title: 'Thomas Shelby plans to fix a horse race',
            thumbnail: 'https://image.tmdb.org/t/p/w500/vUUqzWa2LnHIVqkaKVlVGkVcZIW.jpg',
            duration: '59 minutes',
            description: 'Thomas Shelby starts to fix a horse race and aims to establish trust with a group of people',
        },
        {
            id: 2,
            title: 'Thomas Shelby starts a feud',
            thumbnail: 'https://image.tmdb.org/t/p/w500/vUUqzWa2LnHIVqkaKVlVGkVcZIW.jpg',
            duration: '1h 2 minutes',
            description: 'Thomas Shelby starts a feud with a gypsy family and has fists events.',
        },
    ];


    const headerProps: DetailHeaderProps = {
        isFavorite,
        onFavoritePress: () => setIsFavorite(!isFavorite),
        onBackPress: () => console.log('Back pressed'),
    };

    const shareToWhatsApp = async () => {
        const message = `
        Hey 👋,  
        \n ${details.title} is interesting, i would love you to watch it \n about: ${details.overview} \n released date: ${details.release_date} `;

        await Share.share({
            message: message.trim(),
        });
    };


    return (
        <AppWrapper
            headerType="detail"
            headerProps={headerProps}
            showStatusBar={false}
        >
            <ScrollView className="flex-1 bg-white dark:bg-slate-900" showsVerticalScrollIndicator={false}>
                <View className="min-h-64 shadow-lg shadow-black/15 dark:shadow-black/40 elevation-10">
                    <Slider itemsPerView={1} height={380} className="-mb-6">
                        {movie.poster.length > 0
                            ? movie.poster.map((item: any, i: any) => (
                                // <Image
                                //     source={{ uri: item }}
                                //     className="w-40 h-40 objectcover"
                                // />
                                <ImageBackground
                                    source={{ uri: item }}
                                    className="h-full"
                                    style={{ height: "100%" }}
                                    resizeMode="cover"
                                >
                                    <LinearGradient
                                        colors={['transparent', 'rgba(0,0,0,0.9)']}
                                        style={{ height: "100%", justifyContent: "flex-end", alignItems: "center", padding: 20 }}
                                        className="flex justify-end !items-center pb-8"
                                    >
                                        <Text style={{ fontSize: 30 }} className="text-white text-center font-bold text-2xl mb-2">
                                            {details.title}
                                        </Text>

                                        <View className="flex-row justify-center mb-4">
                                            <View className="flex-row items-center mr-3">
                                                <Calendar size={14} color="#FCD34D" />
                                                <Text className="text-white text-sm ml-1">{details?.release_date}</Text>
                                            </View>
                                            <View className="w-1 h-1 bg-gray-400 rounded-full mx-2" />
                                            <View className="flex-row items-center mr-3">
                                                <Star size={14} color="#FCD34D" />
                                                <Text className="text-white text-sm ml-1">{movie.rating}</Text>
                                            </View>
                                            <View className="flex-row items-center">
                                                <Clock1 size={14} color="#FCD34D" />
                                                <Text className="text-white text-sm ml-1">{movie.duration}</Text>
                                            </View>
                                        </View>

                                        <Text className="text-gray-200 text-center text-base mb-8" style={{ marginBottom: 60 }} numberOfLines={3}>
                                            {details.overview}
                                        </Text>
                                    </LinearGradient>
                                </ImageBackground>

                            ))
                            : <View></View>}

                    </Slider>
                </View>


                <View className="flex-row px-6 py-4 space-x-3" style={{ gap: 5, paddingHorizontal: 10, marginTop: -50 }}>
                    <TouchableOpacity className="flex-1 max-w-20 bg-orange-500 rounded-full py-3 flex-row items-center justify-center">
                        <Ionicons name="play" size={20} color="white" />
                        <Text className="text-white font-semibold ml-2">Play</Text>
                    </TouchableOpacity>

                    <TouchableOpacity className="w-12 h-12 bg-gray-100 dark:bg-slate-800 shrink-0 rounded-full items-center justify-center">
                        <Ionicons name={bookmarked ? "bookmark" : "bookmark-outline"} size={20} color={bookmarked ? "#f97316" : "#6B7280"} />
                    </TouchableOpacity>

                    <TouchableOpacity onPress={shareToWhatsApp} className="w-12 h-12 bg-gray-100 dark:bg-slate-800 shrink-0 rounded-full items-center justify-center">
                        <Ionicons name="share-outline" size={20} color="#6B7280" />
                    </TouchableOpacity>

                    <TouchableOpacity className="w-12 h-12 bg-gray-100 dark:bg-slate-800 shrink-0 rounded-full items-center justify-center">
                        <Ionicons name="download-outline" size={20} color="#6B7280" />
                    </TouchableOpacity>
                </View>
                <View className='bg-white dark:bg-slate-900 rounded-2xl p-2' style={{ marginTop: 20, paddingVertical: 20 }}>
                    <View className="flex-1 px-3">
                        <View className="flex-row mt-0 mx-3 mb-4 bg-gray-100 dark:bg-slate-700 relative  rounded-full">
                            <Pressable
                                onPress={() =>
                                    handleTabPress("Episodes", 0)
                                }
                                className={`flex-1  z-50 rounded-full overflow-hidden`}
                            >
                                <Text
                                    className={`text-center p-3 py-4 font-semibold ${selectedTab === "Episodes"
                                        ? "text-white dark:text-black"
                                        : "text-gray-500 dark:text-gray-200"
                                        }`}
                                >
                                    Episodes
                                </Text>
                            </Pressable>
                            <Pressable
                                onPress={() => handleTabPress("About", 1)}
                                className={`flex-1 z-50 rounded-full overflow-hidden`}
                            >
                                <Text
                                    className={`text-center p-3 py-4 z-50 font-semibold ${selectedTab === "About"
                                        ? "text-white dark:text-black"
                                        : "text-gray-500 dark:text-gray-200"
                                        }`}
                                >
                                    About
                                </Text>
                            </Pressable>
                            <Animated.View
                                className="absolute  text-white dark:text-black bg-[#2A347E] dark:bg-[#f97316] h-full w-1/2 ml-1 rounded-full z-10"
                                style={{
                                    transform: [
                                        {
                                            translateX: tabOffsetValue.interpolate({
                                                inputRange: [0, 1],
                                                outputRange: [
                                                    -3,
                                                    initialLayout / 2,
                                                ],
                                            }),
                                        },
                                    ],
                                    backgroundColor: "#f97316"
                                }}
                            />
                        </View>


                        <View className="flex-1 justify-center items-center w-full">
                            {selectedTab === "Episodes" && (
                                <View className='w-full px-3' style={{ paddingHorizontal: 10 }}>
                                    <View className="flex-row items-center justify-between mb-4">
                                        <Dropdown
                                            options={Array.from({ length: 5 }, (_, index) => ({
                                                label: `Season ${index + 1}`,
                                                value: `${index + 3 * 1} Episodes`
                                            }))}
                                            selected={[season]}
                                            onSelect={(selectedValues) => selectedSeason(selectedValues[0])}
                                            className="mt-4 py-0 h-2 w-32"
                                            textClass="!font-bold"
                                            placeholder="Month"
                                            multiple={false}
                                        />
                                        <Text style={{ marginBottom: 20 }} className="text-gray-900 dark:text-white font-semibold capital">{season}</Text>

                                    </View>
                                    {episodes.map((e, i) =>
                                        <RenderEpisodeItem key={i} item={e} />
                                    )}
                                </View>
                            )}
                            {selectedTab === "Completed Registration" &&
                                <></>
                            }
                        </View>
                    </View>
                </View>
            </ScrollView>
        </AppWrapper>
    );
};

export default MovieDetailScreen;