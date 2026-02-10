import RouteKeys from "../utilities/keys/RouteKeys";

/**
 *  Application Navigation
 */
export default class AppNav {
  /**
   * Navigation to payment
   * @param {*} navigation
   * @param {*} paramters
   */

  static navigateToPayment(navigation, paramters) {
    if (navigation) {
      navigation.navigate('Payment', {
        ...paramters,
      });
    }
  }
  /**
   * Navigation to webview
   * @param {*} navigation
   * @param {*} paramters
   */

  static navigateToWebview(navigation, paramters) {
    if (navigation) {
      if (paramters?.isPaymentPageVisible) {
        navigation.push(RouteKeys.WEBVIEW, {
          ...paramters,
        });
      } else {
        navigation.navigate(RouteKeys.WEBVIEW, {
          ...paramters,
          key: new Date().getTime()
        });
      }
    }
  }

  static navigateToWebScreen(paramters) {
    if (!window.ReactNative) {
      window.location = paramters.url;
      return;
    }
  }

  static navigateWithDebounce(navigation, paramters, routeName) {
    let debounce;

    let func = () => {
      if (debounce) {
        return;
      }

      if (navigation) {
        navigation.push(routeName, {
          ...paramters,
        });
      }

      debounce = setTimeout(() => {
        debounce = 0;
      }, 1000);
    };
    return func();
  }

  /**
   * Navigation to quotes
   * @param {*} navigation
   * @param {*} paramters
   */

  static navigateToQuotes(navigation, paramters) {
    if (navigation) {
      navigation.navigate('Quotes', {
        ...paramters,
      });
    }
  }

  /**
   * Navigation to notification
   * @param {*} navigation
   * @param {*} paramters
   */

  static navigateToNotification(navigation, paramters) {
    if (navigation) {
      navigation.navigate('Notification', paramters);
    }
  }

  /**
   * Navigation to settings
   * @param {*} navigation
   * @param {*} paramters
   */

  static navigateToSettings(navigation, paramters) {
    if (navigation) {
      navigation.navigate('Settings', paramters);
    }
  }

  /**
   * Navigation to page
   * @param {*} navigation
   * @param {*} paramters
   */

  static navigateToPage(key, navigation, paramters) {
    if (navigation) {
      navigation.push(`${key}`, {
        ...paramters,
      });
    }
  }

  /**
   * Navigation to Slider View
   * @param {*} navigation
   * @param {*} paramters
   */

  static navigateToSliderView(navigation, paramters) {
    if (navigation) {
      navigation.push('SliderView', paramters);
    }
  }

  /**
   * Navigate to search view
   * @param {*} navigation
   * @param {*} paramters
   */
  static navigateToSearchView(navigation, paramters) {
    if (navigation) {
      navigation.navigate('SearchView', paramters);
    }
  }

  /**
   * Navigate to SortFilter
   * @param {*} navigation
   * @param {*} paramters
   */
  static navigateToSortFilter(navigation, paramters) {
    if (navigation) {
      navigation.navigate('SortFilter', paramters);
    }
  }

  /**
   * Navigate to plan detail
   * @param {*} navigation
   * @param {*} paramters
   */
  static navigateToPlanDetail(navigation, paramters) {
    if (navigation) {
      navigation.navigate('PlanDetail', paramters);
    }
  }

  /**
   * Navigate to pb advantage
   * @param {*} navigation
   * @param {*} paramters
   */
  static navigateToPBAdvantage(navigation, paramters) {
    if (navigation) {
      navigation.navigate('PBAdvantage', paramters);
    }
  }

  /**
   * Navigate to edit profile
   * @param {*} navigation
   * @param {*} paramters
   */
  static navigateToEditProfile(navigation, paramters) {
    if (navigation) {
      navigation.navigate('EditProfile', paramters);
    }
  }

  /**
   * Navigation to proposal
   * @param {*} navigation
   * @param {*} paramters
   */

  static navigateToProposal(navigation, paramters) {
    if (navigation) {
      navigation.push('Proposal', {
        ...paramters,
      });
    }
  }

  static backToProposal(navigation, paramters) {
    if (navigation) {
      navigation.navigate('Proposal', {
        ...paramters,
      });
    }
  }

  /**
   * Navigate to plan comparison
   * @param {*} navigation
   * @param {*} paramters
   */
  static navigateToPlanComparison(navigation, paramters) {
    if (navigation) {
      navigation.navigate('PlanComparison', paramters);
    }
  }
}
