import { useCallback } from 'react';
import { useMovieStore } from '../store/movieStore';
import { SearchFilters } from '../store/types';

export const useMovies = () => {
    const {
        movies,
        currentMovie,
        searchResults,
        searchQuery,
        loading,
        error,
        page,
        hasMore,
        fetchMovies,
        fetchMovieDetails,
        searchMovies: storeSearchMovies,
        clearSearch,
    } = useMovieStore();

    const fetchMoviesWithErrorHandling = useCallback(async (
        type: 'popular' | 'trending' | 'top-rated' | 'upcoming',
        pageNum?: number
    ) => {
        try {
            await fetchMovies(type, pageNum);
        } catch (error) {
            console.error(`Failed to fetch ${type} movies:`, error);

        }
    }, [fetchMovies]);


    const fetchMovieDetailsWithErrorHandling = useCallback(async (movieId: number) => {
        try {
            await fetchMovieDetails(movieId);
        } catch (error) {
            console.error('Failed to fetch movie details:', error);

        }
    }, [fetchMovieDetails]);

    const searchMoviesWithErrorHandling = useCallback(async (
        query: string,
        filters?: SearchFilters,
        pageNum?: number
    ) => {
        try {
            await storeSearchMovies(query, filters, pageNum);
        } catch (error) {
            console.error('Search failed:', error);
        }
    }, [storeSearchMovies]);

    return {
        movies,
        currentMovie,
        searchResults,
        searchQuery,
        loading,
        error,
        page,
        hasMore,

        fetchMovies: fetchMoviesWithErrorHandling,
        fetchMovieDetails: fetchMovieDetailsWithErrorHandling,
        searchMovies: searchMoviesWithErrorHandling,
        clearSearch,
    };
};