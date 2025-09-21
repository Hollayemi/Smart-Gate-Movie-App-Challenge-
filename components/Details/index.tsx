import { Ionicons } from "@expo/vector-icons";
import { Image, Text, TouchableOpacity, View } from "react-native";

const RenderEpisodeItem = ({ item }: { item: any }) => (
    <View className="flex-row mb-4 bg-gray-50 dark:bg-slate-800 rounded-xl p-3">
        <View className="w-20 h-full bg-gray-300 dark:bg-slate-700 rounded-lg mr-3">
            <Image
                source={{ uri: item.thumbnail }}
                className="w-20 h-20 object-cover"
            />
        </View>

        <View className="flex-1">
            <Text className="text-gray-900 dark:text-white font-medium text-base mb-1" numberOfLines={1}>
                {item.title}
            </Text>
            <Text className="text-gray-500 dark:text-gray-400 text-sm mb-2">
                {item.duration}
            </Text>
            <Text className="text-gray-600 dark:text-gray-300 text-sm" numberOfLines={2}>
                {item.description}
            </Text>
        </View>

        <TouchableOpacity className="w-8 h-8 bg-white dark:bg-slate-700 rounded-full items-center justify-center self-center">
            <Ionicons name="download-outline" size={16} color="#f97316" />
        </TouchableOpacity>
    </View>
);

export default RenderEpisodeItem