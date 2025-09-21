import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Movie } from './types';

interface BookmarkState {
    bookmarks: Movie[];

    addBookmark: (movie: Movie) => void;
    removeBookmark: (movieId: number) => void;
    toggleBookmark: (movie: Movie) => void;
    isBookmarked: (movieId: number) => boolean;
    clearAllBookmarks: () => void;
}

export const useBookmarkStore = create<BookmarkState>()(
    persist(
        (set, get) => ({
            bookmarks: [],
            addBookmark: (movie) => {
                const { bookmarks, isBookmarked } = get();

                if (!isBookmarked(movie.id)) {
                    set({ bookmarks: [movie, ...bookmarks] });
                }
            },

            removeBookmark: (movieId) => {
                const { bookmarks } = get();
                set({ bookmarks: bookmarks.filter(movie => movie.id !== movieId) });
            },

            toggleBookmark: (movie) => {
                const { isBookmarked, addBookmark, removeBookmark } = get();

                if (isBookmarked(movie.id)) {
                    removeBookmark(movie.id);
                } else {
                    addBookmark(movie);
                }
            },

            isBookmarked: (movieId) => {
                return get().bookmarks.some(movie => movie.id === movieId);
            },

            clearAllBookmarks: () => {
                set({ bookmarks: [] });
            }
        }),
        {
            name: 'bookmark-store',
            storage: {
                getItem: async (name) => {
                    const data = await AsyncStorage.getItem(name);
                    return data ? JSON.parse(data) : null;
                },
                setItem: async (name, value) => {
                    await AsyncStorage.setItem(name, JSON.stringify(value));
                },
                removeItem: async (name) => {
                    await AsyncStorage.removeItem(name);
                },
            },
        }
    )
);