import { ReactNode } from 'react';

export type HeaderType = 'home' | 'main' | 'search' | 'detail' | 'none';

export interface BaseHeaderProps {
    className?: string;
}

export interface MainHeaderProps extends BaseHeaderProps {
    userName?: string;
    noSlider?: boolean,
    userAvatar?: string;
    onNotificationPress?: () => void;
    onProfilePress?: () => void;
    showNotificationBadge?: boolean;
}

export interface SearchHeaderProps extends BaseHeaderProps {
    onBackPress?: () => void;
    placeholder?: string;
    searchValue?: string;
    onSearchChange?: (text: string) => void;
    onFilterPress?: () => void;
    showFilter?: boolean;
    headerTitle: string;
}

export interface DetailHeaderProps extends BaseHeaderProps {
    onBackPress?: () => void;
    title?: string;
    onFavoritePress?: () => void;
    isFavorite?: boolean;
    showFavorite?: boolean;
}

export interface AppWrapperProps {
    children: ReactNode;
    headerType?: HeaderType;
    headerProps?: MainHeaderProps | SearchHeaderProps | DetailHeaderProps;
    showStatusBar?: boolean;
    backgroundColor?: string;
}