import { create } from 'zustand';
import { Movie, SearchFilters, Video } from './types';
import tmdbApi from '@/service/useTMDAPI';

interface MovieState {
    movies: Movie[];
    currentMovie: Movie | null;
    movieVideos: Record<number, Video[]>;
    searchResults: Movie[];
    searchQuery: string;
    searchFilters: SearchFilters;

    loading: boolean;
    error: string | null;
    videosLoading: Record<number, boolean>;
    searchLoading: boolean;

    page: number;
    hasMore: boolean;

    fetchMovies: (type: 'popular' | 'trending' | 'top-rated' | 'upcoming', page?: number) => Promise<void>;
    fetchMovieDetails: (movieId: number) => Promise<void>;
    fetchMovieVideos: (movieId: number) => Promise<void>;
    searchMovies: (query: string, filters?: SearchFilters, page?: number) => Promise<void>;
    clearSearch: () => void;
    setSearchFilters: (filters: SearchFilters) => void;
    reset: () => void;
}

export const useMovieStore = create<MovieState>((set, get) => ({
    movies: [],
    currentMovie: null,
    movieVideos: {},
    searchResults: [],
    searchQuery: '',
    searchFilters: {},

    loading: false,
    error: null,
    videosLoading: {},
    searchLoading: false,

    page: 1,
    hasMore: true,

    fetchMovies: async (type, page = 1) => {
        set({ loading: true, error: null });

        try {
            let response;
            switch (type) {
                case 'popular':
                    response = await tmdbApi.getPopularMovies(page);
                    break;
                case 'trending':
                    response = await tmdbApi.getTrendingMovies();
                    break;
                case 'top-rated':
                    response = await tmdbApi.getTopRatedMovies(page);
                    break;
                case 'upcoming':
                    response = await tmdbApi.getUpcomingMovies(page);
                    break;
            }

            set(state => {
                const normalizeMovie = (movie: any): Movie => ({
                    ...movie,
                    poster_path: movie.poster_path ?? ''
                });
                const normalizedResults = response.results.map(normalizeMovie);
                return {
                    movies: page === 1 ? normalizedResults : [...state.movies, ...normalizedResults],
                    page,
                    hasMore: page < response.total_pages,
                    loading: false
                };
            });
        } catch (error) {
            set({
                error: error instanceof Error ? error.message : 'Failed to fetch movies',
                loading: false
            });
        }
    },

    fetchMovieDetails: async (movieId) => {
        set({ loading: true, error: null });

        try {
            const movie = await tmdbApi.getMovieDetails(movieId);
            const normalizedMovie = {
                ...movie,
                poster_path: movie.poster_path ?? ''
            };
            // set({ currentMovie: normalizedMovie, loading: false });
        } catch (error) {
            set({
                error: error instanceof Error ? error.message : 'Failed to fetch movie details',
                loading: false
            });
        }
    },

    fetchMovieVideos: async (movieId) => {
        set(state => ({
            videosLoading: { ...state.videosLoading, [movieId]: true }
        }));

        try {
            const apiVideos = await tmdbApi.getMovieVideos(movieId);
           
            const videos: Video[] = apiVideos.map((v: any) => ({
                id: v.id,
                key: v.key,
                name: v.name,
                site: v.site,
                type: v.type,
                official: v.official ?? false,
                published_at: v.published_at ?? '',
            }));
            set(state => ({
                movieVideos: { ...state.movieVideos, [movieId]: videos },
                videosLoading: { ...state.videosLoading, [movieId]: false }
            }));
        } catch (error) {
            console.error('Failed to fetch movie videos:', error);
            set(state => ({
                videosLoading: { ...state.videosLoading, [movieId]: false }
            }));
        }
    },

    searchMovies: async (query, filters = {}, page = 1) => {
        const isNewSearch = query !== get().searchQuery ||
            JSON.stringify(filters) !== JSON.stringify(get().searchFilters);

        set({ searchLoading: true });

        if (isNewSearch) {
            set({
                searchResults: [],
                searchQuery: query,
                searchFilters: filters,
                page: 1
            });
        }

        try {
            const response = await tmdbApi.searchMovies(query, page);

            set(state => {
                const normalizeMovie = (movie: any): Movie => ({
                    ...movie,
                    poster_path: movie.poster_path ?? ''
                });
                const normalizedResults = response.results.map(normalizeMovie);
                return {
                    searchResults: isNewSearch || page === 1
                        ? normalizedResults
                        : [...state.searchResults, ...normalizedResults],
                    page,
                    hasMore: page < response.total_pages,
                    searchLoading: false
                };
            });
        } catch (error) {
            set({
                error: error instanceof Error ? error.message : 'Search failed',
                searchLoading: false
            });
        }
    },

    clearSearch: () => {
        set({
            searchResults: [],
            searchQuery: '',
            searchFilters: {},
            page: 1,
            hasMore: true
        });
    },

    setSearchFilters: (filters) => {
        set({ searchFilters: filters });
    },

    reset: () => {
        set({
            currentMovie: null,
            error: null
        });
    }
}));