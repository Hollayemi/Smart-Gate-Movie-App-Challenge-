import { useColorScheme } from 'nativewind';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect } from 'react';

const THEME_STORAGE_KEY = 'movie_app_theme';

export const useTheme = () => {
    const { colorScheme, setColorScheme } = useColorScheme();

    useEffect(() => {
        loadTheme();
    }, []);

    const loadTheme = async () => {
        try {
            const savedTheme = await AsyncStorage.getItem(THEME_STORAGE_KEY);
            if (savedTheme && (savedTheme === 'light' || savedTheme === 'dark')) {
                setColorScheme(savedTheme);
            }
        } catch (error) {
            console.error('Error loading theme:', error);
        }
    };

    const toggleTheme = async () => {
        const newTheme = colorScheme === 'dark' ? 'light' : 'dark';
        setColorScheme(newTheme);

        try {
            await AsyncStorage.setItem(THEME_STORAGE_KEY, newTheme);
        } catch (error) {
            console.error('Error saving theme:', error);
        }
    };

    const setTheme = async (theme: 'light' | 'dark') => {
        setColorScheme(theme);

        try {
            await AsyncStorage.setItem(THEME_STORAGE_KEY, theme);
        } catch (error) {
            console.error('Error saving theme:', error);
        }
    };

    return {
        colorScheme,
        toggleTheme,
        setTheme,
        isDark: colorScheme === 'dark',
    };
};