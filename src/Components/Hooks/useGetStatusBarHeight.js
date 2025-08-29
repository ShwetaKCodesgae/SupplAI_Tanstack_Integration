import { useEffect, useState } from 'react';
import { Platform, NativeModules, StatusBar } from 'react-native';

export const useGetStatusBarHeight = () => {
    const [statusBarHeight, setStatusBarHeight] = useState(0);

    useEffect(() => {
        getStatusBarHeight();
    }, []);

    const getStatusBarHeight = () => {
        const { StatusBarManager } = NativeModules;

        if (Platform.OS === 'android') {
            // Use StatusBar.currentHeight as fallback for Android
            setStatusBarHeight(StatusBar.currentHeight || 0);
        } else if (StatusBarManager && StatusBarManager.getHeight) {
            // Use callback for iOS
            StatusBarManager.getHeight(({ height }) => {
                setStatusBarHeight(height);
            });
        } else {
            console.warn('StatusBarManager module not available');
        }
    };

    return {
        getStatusBarHeight,
        statusBarHeight,
    };
};
