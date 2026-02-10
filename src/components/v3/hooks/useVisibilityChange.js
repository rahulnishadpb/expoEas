import { useEffect } from 'react';

const useVisibilityChange = (onVisible, onHidden) => {
    useEffect(() => {
        const handleVisibilityChange = () => {
            if (document.visibilityState === 'visible') {
                onVisible();
            } else {
                onHidden();
            }
        };

        document.addEventListener('visibilitychange', handleVisibilityChange);

        // Cleanup function to remove the event listener
        return () => {
            document.removeEventListener('visibilitychange', handleVisibilityChange);
        };
    }, [onVisible, onHidden]); // Dependency array includes handlers to re-bind if they change
};

export default useVisibilityChange;