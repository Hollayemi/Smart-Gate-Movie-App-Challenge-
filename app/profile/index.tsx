import AppWrapper from '@/components/common/AppWrapper';
import { MainHeaderProps } from '@/components/common/Header';
import React, { useState } from 'react';
import { View } from 'react-native';

const FavoritesScreen: React.FC = () => {
    const [favorites, setFavorites] = useState<number[]>([1, 2, 3]);


    const headerProps: MainHeaderProps = {
        noSlider: true,
        userName: 'Stephen',
    };




    return (
        <AppWrapper
            headerType="home"
            headerProps={headerProps}
        >
            <View></View>
        </AppWrapper>
    );
};

export default FavoritesScreen;