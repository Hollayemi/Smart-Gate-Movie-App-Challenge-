export interface Movie {
    id: number;
    title: string;
    overview?: string;
    poster_path?: string;
    backdrop_path?: string;
    release_date?: string;
    vote_average?: number;
    genre_ids?: number[];
    runtime?: number;
    genres?: Genre[];
    videos?: Video[];
    similar?: Movie[];
    recommendations?: Movie[];
}

export interface Video {
    id: string;
    key: string;
    name: string;
    site: string;
    type: string;
    official: boolean;
    published_at: string;
}

export interface Genre {
    id: number;
    name: string;
}

export interface SearchFilters {
    genre?: number;
    year?: number;
    sortBy?: 'popularity.desc' | 'release_date.desc' | 'vote_average.desc';
}

export interface PaginatedResponse<T> {
    page: number;
    results: T[];
    total_pages: number;
    total_results: number;
}


export interface BookmarkState {
    bookmarkedMovies: Movie[];
    bookmarkedMovieIds: Set<number>;

    bookmarksLoading: boolean;
    bookmarksError: string | null;

    lastSyncTime: number | null;

    addBookmark: (movie: Movie) => Promise<void>;
    removeBookmark: (movieId: number) => Promise<void>;
    toggleBookmark: (movie: Movie) => Promise<void>;
    isBookmarked: (movieId: number) => boolean;
    getBookmarkedMovies: () => Movie[];
    refreshBookmarks: () => Promise<void>;
    clearAllBookmarks: () => Promise<void>;
    syncBookmarksWithDetails: () => Promise<void>;

    addMultipleBookmarks: (movies: Movie[]) => Promise<void>;
    removeMultipleBookmarks: (movieIds: number[]) => Promise<void>;
}