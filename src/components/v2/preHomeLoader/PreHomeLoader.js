import { View ,Image} from 'react-native';
import React, { Component } from 'react';
import Loader from '../../../common/v2/loader/Loader';
import style from './style';
export class PreHomeLoader extends Component {
  render() {
    return (
        <Loader overlay={true}/>
    )
  }
}

export default PreHomeLoader