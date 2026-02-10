import {
  filteredRecentSearchReducer,
  fullScreenModalReducer,
} from '../Reducer';

/**
 * Service class for Home screen utility functions
 */
export class HomeUtilityService {
  /**
   * Handle back press for the home screen
   */
  static onBackPressHandler() {
    return false;
  }

  /**
   * Hide recent search screen modal
   */
  static hideRecentSearchScreen(dispatch, route, navigation) {
    dispatch(fullScreenModalReducer(false));
    route?.params?.fromScreen && navigation.navigate(route?.params?.fromScreen);
  }

  /**
   * Handle filtered recent search
   */
  static filteredHandleRecentSearch(countryProductId, setFilteredCountryProductId) {
    setFilteredCountryProductId(countryProductId);
  }

  /**
   * Navigation handler with filtered search reset
   */
  static navigateHandler(path, options = {}, navigation, setFilteredCountryProductId) {
    navigation.navigate(path, options);
    this.filteredHandleRecentSearch(null, setFilteredCountryProductId);
  }

  /**
   * Determine if final loader should be visible
   */
  static isFinalLoaderVisible(isLoading, refreshing) {
    return isLoading && !refreshing;
  }
}
