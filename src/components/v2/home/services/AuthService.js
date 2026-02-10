import StorageUtils from '../../../../utilities/StorageUtils';
import StorageKeys from '../../../../utilities/keys/StorageKeys';
import moment from 'moment';
import Configs from '../../../../api/Configs';
import { jwtDecode } from 'jwt-decode';

/**
 * Service class for handling authentication and session management
 */
export class AuthService {
  /**
   * Handle logout functionality
   */
  static async onLogoutHandler(dispatch, navigation, store) {
    try {
      const data = StorageUtils.validateLogoutRedirection(
        dispatch,
        navigation,
        store,
      );
      return data;
    } catch (error) {
      console.error('Error onLogoutHandler:', error);
      return null;
    }
  }

  /**
   * Handle different environment logout scenarios
   */
  static async diffEnviromentLogoutHandler() {
    try {
      const storedUserCredential = StorageUtils.getDataFromStorage(
        StorageKeys.USER_CREDENTIAL,
      );
      if (storedUserCredential) {
        // Assuming you have two timestamps in milliseconds
        const timestamp1 = storedUserCredential.exp * 1000; // Convert to milliseconds
        const timestamp2 = new Date().getTime(); // Current timestamp in milliseconds

        // Calculate the difference
        const duration = moment.duration(timestamp1 - timestamp2);
        const isBeforeDuration = moment(timestamp1).isBefore(
          timestamp2,
          'milliseconds',
        );
        const decryptToken = {...jwtDecode(storedUserCredential.token)};
        const TOKEN_ENV =
          decryptToken?.iss === 'uaeqa.policybazaar.ae' ? 'qa' : 'prod';
        const isDifferentConfig = Configs.ENV !== TOKEN_ENV;
        
        // Get the difference in hours, minutes, and seconds
        const days = duration.days();
        const hours = duration.hours();
        const minutes = duration.minutes();
        const seconds = duration.seconds();

        if (isBeforeDuration || isDifferentConfig) {
          return true; // Indicates logout is needed
        }

        // Output the result
        console.log(
          `Time difference: ${days} days, ${hours} hours, ${minutes} minutes, ${seconds} seconds.`,
        );
        
        return false; // No logout needed
      }
      return false;
    } catch (error) {
      console.log(error);
      return false;
    }
  }

  /**
   * Check if user should be logged out and handle it
   */
  static async checkAndHandleLogout(dispatch, navigation, store) {
    const shouldLogout = await this.diffEnviromentLogoutHandler();
    if (shouldLogout) {
      await this.onLogoutHandler(dispatch, navigation, store);
    }
    return shouldLogout;
  }
}
