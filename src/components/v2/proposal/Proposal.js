import {SafeAreaView} from 'react-native-safe-area-context';
import ProposalHome from './src/ProposalHome'
import getColors from '../../../utilities/Color'
import { useMemo } from 'react'

const Proposal = () => {
    const Colors = useMemo(() => getColors(), []);
    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: Colors.WHITE }}>
            <ProposalHome />
        </SafeAreaView>
    )
}

export default Proposal