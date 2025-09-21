import { router, usePathname } from 'expo-router';
import {
    Bookmark,
    Home,
    Package,
    Search,
    ShoppingBag,
    User,
    WalletCards
} from 'lucide-react-native';
import { useColorScheme } from '@/hooks/use-color-scheme';
import React from 'react';
import { Platform, Text, TouchableOpacity, View } from 'react-native';
import type { Route } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface NavItem {
    name: string;
    icon: React.ComponentType<any>;
    path: Route;
    badge?: number;
}

export type activeTabType =
    | "Home"
    | "Products"
    | "Sales"
    | "Statistics"
    | "Settings";

const navItems: NavItem[] = [
    { name: 'Home', icon: Home, path: '/' },
    { name: 'Search', icon: Search, path: '/home/search' },
    { name: 'Bookmark', icon: Bookmark, path: '/favorites' },
    { name: 'Profile', icon: User, path: '/profile' },
];

export default function BottomNavigation({ active }: { active: string }) {
    const pathname = usePathname();
    const handleNavPress = (path: Route) => {
        router.push(path);
    };
    const insets = useSafeAreaInsets();
    const isDark = useColorScheme() === "dark"
    return (
        <View className={`bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-slate-800 px-4 ${Platform.OS === "android" ? `pb-[20px]` : "pb-0"
            }`}>
            <View className="flex-row justify-between items-center">
                {navItems.map((item, i) => {
                    const isActive = pathname === item.path || item.name.toLowerCase() === active?.toLowerCase();
                    const IconComponent = item.icon;

                    return (
                        <TouchableOpacity
                            key={item.name}
                            onPress={() => handleNavPress(item.path)}
                            className="flex-1 items-center px-2 "
                        >
                            <View className={`relative border-t-2 ${isActive ? '!border-[#2A347E] dark:!border-[#FDB415]' : '!border-white dark:!border-gray-900'}  pt-2  w-full flex justify-center items-center`}>
                                <IconComponent
                                    size={24}
                                    color={isActive ? isDark ? "#FDB415" : '#2A347E' : '#9CA3AF'}
                                    strokeWidth={isActive ? 2 : 1.5}
                                />

                                {/* Badge for notifications */}
                                {item.badge && (
                                    <View className="absolute top-2 right-0 bg-red-500 rounded-full min-w-5 h-5 items-center justify-center">
                                        <Text className="text-white text-xs font-medium">
                                            {item.badge}
                                        </Text>
                                    </View>
                                )}
                            </View>

                            {/* Label and dot - only show when active */}
                            <View className="items-center mt-1">
                                <Text numberOfLines={1} className={`${isActive ? "text-[#2A347E] dark:text-[#FDB415]" : "text-gray-500 dark:text-gray-200"} text-sm font-bold`}>
                                    {item.name}
                                </Text>
                            </View>

                            {/* <View className={`w-1.5 h-1.5 ${isActive && "bg-[#2A347E] dark:bg-[#FDB415]"} rounded-full mt-1`} /> */}

                        </TouchableOpacity>
                    );
                })}
            </View>
            <View style={{ height: insets.bottom }} className="bg-white dark:bg-gray-900" />
        </View>
    );
}