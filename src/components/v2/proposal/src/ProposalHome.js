
import { QueryClient, QueryClientProvider } from 'react-query';
import DashBoard from './component/dashBoard/Dashboard';

const queryClient = new QueryClient();

const ProposalHome = () => {
  return (
      <QueryClientProvider client={queryClient}>
        <DashBoard/>
      </QueryClientProvider>
  )
}

export default ProposalHome;

