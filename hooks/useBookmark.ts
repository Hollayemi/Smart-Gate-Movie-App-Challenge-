import { useCallback } from 'react';
import { useBookmarkStore } from '../store/bookmarkStore';
import { Movie } from '../store/types';

export const useBookmarks = () => {
    const { bookmarks, addBookmark, removeBookmark, toggleBookmark, isBookmarked, clearAllBookmarks } = useBookmarkStore();

    const toggleBookmarkWithFeedback = useCallback((movie: Movie, onSuccess?: () => void) => {
        try {
            const wasBookmarked = isBookmarked(movie.id);
            toggleBookmark(movie);

            if (onSuccess) {
                onSuccess();
            }

            return !wasBookmarked;
        } catch (error) {
            console.error('Failed to toggle bookmark:', error);
            return bookmarks; 
        }
    }, [toggleBookmark, isBookmarked]);

    const addBookmarkWithFeedback = useCallback((movie: Movie, onSuccess?: () => void) => {
        try {
            addBookmark(movie);

            if (onSuccess) {
                onSuccess();
            }

            return true;
        } catch (error) {
            console.error('Failed to add bookmark:', error);
            return false;
        }
    }, [addBookmark]);

    const removeBookmarkWithFeedback = useCallback((movieId: number, onSuccess?: () => void) => {
        try {
            removeBookmark(movieId);

            if (onSuccess) {
                onSuccess();
            }

            return true;
        } catch (error) {
            console.error('Failed to remove bookmark:', error);
            return false;
        }
    }, [removeBookmark]);

    return {
        bookmarks,

        // My Actions
        toggleBookmark: toggleBookmarkWithFeedback,
        addBookmark: addBookmarkWithFeedback,
        removeBookmark: removeBookmarkWithFeedback,
        isBookmarked,
        clearAllBookmarks,
    };
};