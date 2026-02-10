import {useState} from 'react';

export const useShowMore = (initialState = false) => {
  const [isShowMore, setIsShowMore] = useState(initialState);

  const toggleShowMore = () => setIsShowMore(prev => !prev);
  const showMore = () => setIsShowMore(true);
  const showLess = () => setIsShowMore(false);

  return {
    isShowMore,
    toggleShowMore,
    showMore,
    showLess,
  };
};

