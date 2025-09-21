import { useColorScheme } from 'nativewind';
import React from 'react';
import { StatusBar, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppWrapperProps, DetailHeader, HomeHeader, SearchHeader } from './Header';
import BottomNavigation from './BottomBar';

const AppWrapper: React.FC<AppWrapperProps> = ({
    children,
    headerType = 'none',
    headerProps,
    showStatusBar = true,
    backgroundColor = 'bg-white dark:bg-slate-900',
}) => {
    const { colorScheme } = useColorScheme();

    const renderHeader = () => {
        switch (headerType) {
            case 'home':
                return <HomeHeader />;
            case 'search':
                return <SearchHeader {...(headerProps as any)} />;
            case 'detail':
                return <DetailHeader {...(headerProps as any)} />;
            default:
                return null;
        }
    };

    return (
        <SafeAreaView edges={[]} className={`flex-1 ${backgroundColor}`}>
            {showStatusBar && (
                <StatusBar
                    barStyle={colorScheme === 'dark' ? 'light-content' : 'dark-content'}
                    backgroundColor="transparent"
                    translucent
                />
            )}

            {renderHeader()}

            <View className="flex-1">
                {children}
            </View>
            <BottomNavigation active="" />
        </SafeAreaView>
    );
};

export default AppWrapper;