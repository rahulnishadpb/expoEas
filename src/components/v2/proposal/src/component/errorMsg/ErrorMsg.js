import { Text } from 'react-native'
import createStyles from './style'

function ErrorMsg( { msg } ) {
  const style = createStyles();
  return (
    <>
      <Text style={style.errorMsg}>{msg}</Text>
    </>
  )
}
export default ErrorMsg
