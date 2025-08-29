import { useEffect, useState } from 'react';
import { Keyboard } from 'react-native';

export const useKeyboardOpen = () => {
    const [isKeyboardVisible, setKeyboardVisible] = useState(false);

    useEffect(() => {
        checkKeyboardOpen()
    }, []);

    const checkKeyboardOpen = () => {
        const keyboardDidShowListener = Keyboard.addListener(
            'keyboardDidShow',
            () => {
                setKeyboardVisible(true);
            }
        );
        const keyboardDidHideListener = Keyboard.addListener(
            'keyboardDidHide',
            () => {
                setKeyboardVisible(false);
            }
        );

        return () => {
            keyboardDidHideListener.remove();
            keyboardDidShowListener.remove();
        };
    }

    return [
        checkKeyboardOpen,
        isKeyboardVisible
    ]
}
