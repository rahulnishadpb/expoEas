import ErrorBoundary from './src/errorBoundarys/ErrorBoundary';
import {View} from 'react-native';
import {createStackNavigator} from '@react-navigation/stack';
import routes from './routes';
import EventWrapper from './src/eventWrapper/EventWrapper';
import RouteKeys from './src/utilities/keys/RouteKeys';

const Screens = () => {
  const Stack = createStackNavigator();
  return (
    <ErrorBoundary>
      <View style={{flex: 1}}>
        <Stack.Navigator initialRouteName = {RouteKeys.SPLASH}>
          {routes.map((route, index) => (
            <Stack.Screen
              key={index}
              name={route.name}
              component={route.component}
              options={route.options}
              initialParams={route.initialParams}
            />
          ))}
        </Stack.Navigator>
        <EventWrapper/>
      </View>
    </ErrorBoundary>
  );
};

export default Screens;
