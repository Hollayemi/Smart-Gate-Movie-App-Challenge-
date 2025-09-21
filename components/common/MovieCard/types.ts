import { Movie } from "@/store/types";

export interface MovieCardProps {
    movie: Movie;
    onPress?: () => void;
    onFavoritePress?: () => void;
    isFavorite?: boolean;
    showFavorite?: boolean;
    screenWidth?: boolean;
    size?: 'small' | 'medium' | 'large';
    className?: string;
}

export interface MovieCardLargeProps {
    movie: Movie;
    onPress?: () => void;
    onWatchPress?: () => void;
    className?: string;
    hideOverlay?: boolean
}