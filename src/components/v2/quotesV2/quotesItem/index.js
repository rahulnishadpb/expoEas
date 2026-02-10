// Lazy load components based on countryProductId
import CarQuotesItem from './CarQuotesItem';
import TravelQuotesItem from './TravelQuotesItem';
import HealthQuotesItem from './HealthQuotesItem';
import InvestmentQuotesItem from './InvestmentQuotesItem';
import TermQuotesItem from './TermQuotesItem';
import HomeQuotesItem from './HomeQuotesItem';
import BikeQuotesItem from './BikeQuotesItem';
import DefaultQuotesItem from './DefaultQuotesItem';

// Main QuotesItem component with lazy loading
const QuotesItem = ({ countryProductId, ...props }) => {
  const renderComponent = () => {
    switch (+countryProductId) {
      case 1:
        return <CarQuotesItem {...props} />;
      case 2:
        return <TravelQuotesItem {...props} />;
      case 3:
        return <HealthQuotesItem {...props} />;
      case 4:
        return <InvestmentQuotesItem {...props} />;
      case 5:
        return <TermQuotesItem {...props} />;
      case 6:
        return <BikeQuotesItem {...props} />;
      case 14:
        return <HomeQuotesItem {...props} />;
      default:
        return <DefaultQuotesItem {...props} />;
    }
  };

  return renderComponent();
};

export default QuotesItem;
