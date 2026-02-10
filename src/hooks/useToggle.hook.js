import { useState, useCallback } from 'react';

function useToggle(initialValue = false) {
    const [currentValue, setCurrentValue] = useState(initialValue);

    const toggleValue = useCallback((status) => {
        setCurrentValue((prevValue) => {
            const newValue = typeof status === 'boolean' ? status : !prevValue;
            return newValue;
        });
    }, []);

    return [currentValue, toggleValue];
}

export default useToggle;
