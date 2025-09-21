
import Slider from "@/components/slider";
import { useMovies } from "@/hooks/useMovie";
import { router } from "expo-router";
import { BookMarkedIcon, ChevronDown, Store, Video } from "lucide-react-native";
import { useEffect } from "react";
import { Image, Text, TouchableOpacity, useColorScheme, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import MovieCardLarge from "../MovieCard/MovieCardLarge";

const HomeHeader: React.FC<any> = ({ noSlider }) => {
    const { staffInfo }: any = {}
    const { fullname, picture } = staffInfo || {};
    const isDark = useColorScheme() === 'dark'
    const insets = useSafeAreaInsets();
    const iconDarkColor = isDark ? "#eee" : "#333"
    const { movies, loading, fetchMovies } = useMovies();

    useEffect(() => {
        fetchMovies('trending');
    }, []);


    return (
        <View className=" ">
            <View className="relative bg-white dark:bg-gray-800" >
                <View style={{ height: insets.top }} className="bg-white dark:bg-gray-800 overflow-hidden" />
                <Image
                    source={require("@/assets/images/gradient/home-gradient.png")}
                    className="absolute w-full  !object-top-right "
                />
                <View className="flex-row items-center justify-between px-4 py-3 ">
                    <View className="flex-row items-center">
                        <Image
                            source={picture ? { uri: picture } : require("@/assets/images/user1.png")}
                            className="w-12 h-12 mr-4 rounded-full"
                        />
                        <View>
                            <Text className="text-gray-600 dark:text-gray-300 text-[16px]">Welcome Back, Stephen</Text>
                            <View className="flex-row items-center mt-2">
                                <Video size={15} color={iconDarkColor} />
                                <Text className="text-black dark:text-white text-[15px] font-medium ml-1 mr-2">Horror</Text>
                                <ChevronDown size={15} color={iconDarkColor} />
                            </View>
                        </View>
                    </View>
                    <TouchableOpacity onPress={() => router.push("/favorites")} className="w-12 h-12 border border-2-gray-900 dark:border-gray-100 rounded-full items-center justify-center">
                        {/* <Image
                        source={isDark ? require("@/assets/images/light-notification.png") : require("@/assets/images/dark-notification.png")}
                        className="w-7 h-7"
                    /> */}
                        <BookMarkedIcon size={25} color={iconDarkColor} />
                    </TouchableOpacity>
                </View>

                {!noSlider && <View className=" mb-8">
                    <Slider itemsPerView={1} height={215} className="-mb-6">
                        {movies.map(e => <MovieCardLarge
                            movie={e}
                            onPress={() => console.log('Featured movie pressed')}
                            onWatchPress={() => console.log('Watch now pressed')}
                        />)}

                    </Slider>
                </View>}
            </View>
        </View>
    );
}

export default HomeHeader