import React, { useEffect, useRef, useState } from "react";
import {
    Animated,
    Dimensions,
    FlatList,
    StyleSheet,
    View
} from "react-native";

interface SliderProps {
    children: React.ReactNode; 
    autoSlide?: boolean; 
    interval?: number; 
    itemsPerView?: number;
    useFade?: boolean; 
    className?: string;
    height?: number
}

const { width: screenWidth } = Dimensions.get("window"); 

const Slider: React.FC<SliderProps> = ({
    children,
    autoSlide = true,
    interval = 5000, 
    itemsPerView = 3, 
    useFade = false, 
    className,
    height,
}) => {
    const flatListRef = useRef<FlatList>(null);
    const [currentIndex, setCurrentIndex] = useState(0); 
    const fadeAnim = useRef(new Animated.Value(1)).current; 
    const childrenArray = React.Children.toArray(children);
    const totalItems = childrenArray.length; 

    useEffect(() => {
        let autoSlideInterval: NodeJS.Timeout;
        if (autoSlide) {
            autoSlideInterval = setInterval(() => {
                setCurrentIndex((prevIndex) => {
                    const nextIndex = (prevIndex + 1) % totalItems;
                    if (useFade) {
                        fadeOutIn(nextIndex); 
                    } else {
                        flatListRef.current?.scrollToIndex({
                            index: nextIndex,
                            animated: true,
                        });
                    }

                    return nextIndex;
                });
            }, interval);
        }

       
        return () => {
            if (autoSlideInterval) clearInterval(autoSlideInterval);
        };
    }, [autoSlide, interval, totalItems, useFade]);

    const fadeOutIn = (nextIndex: number) => {
        Animated.sequence([
            Animated.timing(fadeAnim, {
                toValue: 0, 
                duration: 500,
                useNativeDriver: true,
            }),
            Animated.timing(fadeAnim, {
                toValue: 1, 
                duration: 500,
                useNativeDriver: true,
            }),
        ]).start(() => {
            setCurrentIndex(nextIndex); 
        });
    };

    const itemWidth = screenWidth / itemsPerView; 

    return (
        <View style={[{ height: height || 200 }]} className={className}>
            {useFade ? (
                <Animated.View
                    style={[styles.fadeContainer, { opacity: fadeAnim }]}
                >
                    {childrenArray[currentIndex]}
                </Animated.View>
            ) : (
                <FlatList
                    ref={flatListRef}
                    data={childrenArray}
                    renderItem={({ item }) => (
                        <View
                            style={[styles.itemContainer, { width: itemWidth }]}
                        >
                            {item}
                        </View>
                    )}
                    keyExtractor={(_, index) => index.toString()}
                    horizontal
                    pagingEnabled={itemsPerView === 1} 
                    showsHorizontalScrollIndicator={false}
                    snapToInterval={itemWidth} 
                    decelerationRate="fast"
                    onMomentumScrollEnd={(event) => {
                        const offsetX = event.nativeEvent.contentOffset.x;
                        const newIndex = Math.floor(offsetX / itemWidth);
                        setCurrentIndex(newIndex); 
                    }}
                    getItemLayout={(_, index) => ({
                        length: itemWidth,
                        offset: itemWidth * index,
                        index,
                    })}
                />
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    itemContainer: {
        justifyContent: "center",
        alignItems: "center",
    },
    fadeContainer: {
        width: screenWidth - 28, 
        height: "100%", 
        justifyContent: "center",
        alignItems: "center",
    },
});

export default Slider;
