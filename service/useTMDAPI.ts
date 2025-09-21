import axios from 'axios';

export interface Movie {
    id: number;
    title: string;
    poster_path: string | null;
    backdrop_path: string | null;
    overview: string;
    release_date: string;
    vote_average: number;
    vote_count: number;
    genre_ids?: number[];
}

export interface Video {
    id: string;
    key: string;
    name: string;
    site: string;
    type: string;
    size: number;
}

export interface Genre {
    id: number;
    name: string;
}

export interface PaginatedResponse<T> {
    page: number;
    results: T[];
    total_pages: number;
    total_results: number;
}

export interface SearchFilters {
    genre?: number;
    year?: number;
    sortBy?: string;
}

class TMDBApi {
    private readonly apiKey: string;
    private readonly baseURL = 'https://api.themoviedb.org/3';
    private readonly imageBaseURL = 'https://image.tmdb.org/t/p';

    constructor(apiKey: string) {
        this.apiKey = apiKey;
    }

    private async request<T>(endpoint: string, params: any = {}): Promise<T> {
        try {
            const response = await axios.get(`${this.baseURL}${endpoint}`, {
                params: {
                    api_key: this.apiKey,
                    ...params
                }
            });
            return response.data;
        } catch (error: any) {
            console.error('API Error:', error.message);
            throw new Error(error.response?.data?.status_message || 'API request failed');
        }
    }

    getImageUrl(path: string | null, size: string = 'w500'): string {
        if (!path) return 'https://via.placeholder.com/500x750?text=No+Image';
        return `${this.imageBaseURL}/${size}${path}`;
    }

    getPosterUrl(path: string | null, size: string = 'w500'): string {
        return this.getImageUrl(path, size);
    }

    getBackdropUrl(path: string | null, size: string = 'w1280'): string {
        return this.getImageUrl(path, size);
    }

    async getPopularMovies(page: number = 1): Promise<PaginatedResponse<Movie>> {
        const data = await this.request<PaginatedResponse<Movie>>('/movie/popular', { page });
        return this.enhanceMovies(data);
    }

    async getTrendingMovies(timeWindow: 'day' | 'week' = 'day'): Promise<PaginatedResponse<Movie>> {
        const data = await this.request<PaginatedResponse<Movie>>(`/trending/movie/${timeWindow}`);
        return this.enhanceMovies(data);
    }

    async getTopRatedMovies(page: number = 1): Promise<PaginatedResponse<Movie>> {
        const data = await this.request<PaginatedResponse<Movie>>('/movie/top_rated', { page });
        return this.enhanceMovies(data);
    }

    async getUpcomingMovies(page: number = 1): Promise<PaginatedResponse<Movie>> {
        const data = await this.request<PaginatedResponse<Movie>>('/movie/upcoming', { page });
        return this.enhanceMovies(data);
    }

    async getMovieDetails(movieId: number): Promise<Movie> {
        const data = await this.request<Movie>(`/movie/${movieId}`, {
            append_to_response: 'videos,similar,recommendations,credits'
        });
        return {
            ...data,
            poster_path: this.getPosterUrl(data.poster_path),
            backdrop_path: this.getBackdropUrl(data.backdrop_path),
        };
    }

    async getMovieVideos(movieId: number): Promise<Video[]> {
        const data = await this.request<{ results: Video[] }>(`/movie/${movieId}/videos`);
        return data.results
            .filter(video => video.site === 'YouTube')
            .sort((a, b) => {
                const typeOrder: Record<string, number> = { 'Trailer': 1, 'Teaser': 2, 'Clip': 3, 'Featurette': 4 };
                return (typeOrder[a.type] || 5) - (typeOrder[b.type] || 5);
            });
    }

    async getSimilarMovies(movieId: number, page: number = 1): Promise<PaginatedResponse<Movie>> {
        const data = await this.request<PaginatedResponse<Movie>>(`/movie/${movieId}/similar`, { page });
        return this.enhanceMovies(data);
    }

    async searchMovies(query: string, page: number = 1): Promise<PaginatedResponse<Movie>> {
        const data = await this.request<PaginatedResponse<Movie>>('/search/movie', { query, page });
        return this.enhanceMovies(data);
    }

    async discoverMovies(filters: SearchFilters & { page?: number } = {}): Promise<PaginatedResponse<Movie>> {
        const { page = 1, genre, year, sortBy } = filters;
        const params: any = {
            page,
            sort_by: sortBy || 'popularity.desc',
            ...(genre && { with_genres: genre }),
            ...(year && { primary_release_year: year }),
        };

        const data = await this.request<PaginatedResponse<Movie>>('/discover/movie', params);
        return this.enhanceMovies(data);
    }

    async getGenres(): Promise<Genre[]> {
        const data = await this.request<{ genres: Genre[] }>('/genre/movie/list');
        return data.genres;
    }

    private enhanceMovies(data: PaginatedResponse<Movie>): PaginatedResponse<Movie> {
        return {
            ...data,
            results: data.results.map(movie => ({
                ...movie,
                poster_path: this.getPosterUrl(movie.poster_path),
                backdrop_path: this.getBackdropUrl(movie.backdrop_path),
            }))
        };
    }
}

export const tmdbApi = new TMDBApi('00954942670c69685ed5795cf0569e17');
export default tmdbApi;