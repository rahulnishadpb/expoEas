import React from 'react';
import {Text} from 'react-native';
import {NativeBaseProvider} from 'native-base';
import {SafeAreaView} from 'react-native-safe-area-context';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = {hasError: false};
  }

  static getDerivedStateFromError(error) {
    // Update state so the next render will show the fallback UI.
    return {hasError: true};
  }

  componentDidCatch(error, errorInfo) {
    // You can also log the error to an error reporting service
    alert(error, errorInfo)
    console.warn(error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      // You can render any custom fallback UI
      return (
        <NativeBaseProvider>
          <SafeAreaView>
            <Text style={{justifyContent:'center',
          alignContent:'center',alignSelf:'center'}}>Something went wrong.</Text>
          </SafeAreaView>
        </NativeBaseProvider>
      );
    }

    return this.props.children;
  }
}
export default ErrorBoundary;
