import AboutUs from './src/components/v2/aboutUs/AboutUs';
import AdvisorDetails from './src/components/v2/card/advisorCard/AdvisorDetails';
import AdvisorPage from './src/components/v2/advisorSection/AdvisorPage';
import AppSplashScreen from './src/components/v2/splashScreen/SplashScreen';
import CaptureScreen from './src/components/v2/checkout/captureScreen/CaptureScreen';
import Checkout from './src/components/v2/checkout/Checkout';
import ClaimDetailsPage from './src/components/v2/claimsDetails/ClaimsDetails';
import Claims from './src/components/v2/claims/Claims';
import ComparsionDetails from './src/components/v2/comparsion/ComparsionDetails';
import Login from './src/components/v2/login/Login';
import ProfileV2 from './src/components/v2/profilev2/ProfileV2';
import Onboarding from './src/components/v2/onboarding/Onboarding';
import Otp from './src/components/v2/otpScreen/Otp';
import PaymentHistoryPage from './src/components/v2/paymentHistory/PaymentHistoryPage';
import PolicyDetails from './src/components/v2/policyDetails/PolicyDetails';
import QueryDetailsv2 from './src/components/v2/queryDetails/QueryDetailsv2';
import RaiseQuery from './src/components/v2/raiseQuery/RaiseQuery';
import RecentSearch from './src/components/v2/recentSearch/RecentSearch';
import Rewards from './src/components/v2/rewards/Rewards';
import SignUp from './src/components/v2/signUp/SignUpv2';
import StaticThankyouPage from './src/components/v2/thankyouType2/StaticThankyouPage';
import TalkToExpertPage from './src/components/v2/talkToExpert/TalkToExpertPage';
import ThankYouPage from './src/components/v2/thankyou/ThankYouPage';
import WebviewWithHeader from './src/components/v2/webview/WebviewWithHeader';
import Proposal from './src/components/v2/proposal/Proposal';
import EditInfoPage from './src/components/v2/quotesV2/EditInfoPage';
import StepTracking from './src/components/v2/stepsTracking/StepTracking';
import RouteKeys, { TabKeys } from './src/utilities/keys/RouteKeys';
import PreQuote_V2 from './src/components/v2/quetionContainer/PreQuote_V2';
import PbTabs from './PbTabs';
import QuotesInitPage from './src/components/quotes/QuotesInitPage';
import QuotePlanDetail from './src/components/quotes/planDetail/QuotePlanDetail';
import RaiseQueryDetail from './src/components/v2/raiseQuery/components/RaiseQueryDetail';

const routes = [
  {
    name: RouteKeys.SPLASH,
    component: AppSplashScreen,
    options: { headerShown: false, gestureEnabled: false },
    initialParams: { isBottomTabVisible: false },
  },
  {
    name: RouteKeys.CAPTURE,
    component: CaptureScreen,
    options: { headerShown: false, gestureEnabled: false },
    initialParams: { isBottomTabVisible: false },
  },
  {
    name: RouteKeys.CHECKOUT,
    component: Checkout,
    options: { headerShown: false, gestureEnabled: false },
  },
  {
    name: RouteKeys.THANK_YOU,
    component: ThankYouPage,
    options: { headerShown: false, gestureEnabled: false },
  },
  {
    name: RouteKeys.STATIC_THANK_YOU,
    component: StaticThankyouPage,
    options: { headerShown: false, gestureEnabled: false },
  },
  {
    name: RouteKeys.LOGIN,
    component: Login,
    options: { headerShown: false, gestureEnabled: false },
    initialParams: { isBottomTabVisible: false },
  },
  {
    name: RouteKeys.ADVISOR_PAGE,
    component: AdvisorPage,
    options: { headerShown: false, gestureEnabled: false },
    initialParams: { isBottomTabVisible: false },
  },
  {
    name: RouteKeys.ADVISOR_DETAILS,
    component: AdvisorDetails,
    options: { headerShown: false, gestureEnabled: false },
    initialParams: { isBottomTabVisible: false },
  },
  {
    name: RouteKeys.SIGN_UP,
    component: SignUp,
    options: { headerShown: false, gestureEnabled: false },
    initialParams: { isBottomTabVisible: false },
  },
  {
    name: RouteKeys.RAISE_QUERY,
    component: RaiseQuery,
    options: { headerShown: false, gestureEnabled: true },
    initialParams: { isBottomTabVisible: false },
  },
  {
    name: RouteKeys.RAISE_QUERY_DETAIL,
    component: RaiseQueryDetail,
    options: { headerShown: false, gestureEnabled: false },
    initialParams: { isBottomTabVisible: false },
  },
  {
    name: RouteKeys.OTP,
    component: Otp,
    options: { headerShown: false, gestureEnabled: false },
    initialParams: { isBottomTabVisible: false },
  },
  {
    name: RouteKeys.PAYMENT_HISTORY,
    component: PaymentHistoryPage,
    options: { headerShown: false, gestureEnabled: false },
    initialParams: { isBottomTabVisible: true },
  },
  {
    name: RouteKeys.TALK_TO_EXPERT,
    component: TalkToExpertPage,
    options: { headerShown: false, gestureEnabled: true },
    initialParams: { isBottomTabVisible: false },
  },
  {
    name: RouteKeys.QUESTION_CONTAINER,
    component: PreQuote_V2,
    options: { headerShown: false, gestureEnabled: false },
    initialParams: { isBottomTabVisible: false },
  },
  {
    name: RouteKeys.ABOUT_US,
    component: AboutUs,
    options: { headerShown: false, gestureEnabled: true },
    initialParams: { isBottomTabVisible: false },
  },
  {
    name: RouteKeys.POLICY_DETAILS,
    component: PolicyDetails,
    options: { headerShown: false, gestureEnabled: true },
  },
  {
    name: RouteKeys.REWARDS,
    component: Rewards,
    options: { headerShown: false, gestureEnabled: true },
  },
  {
    name: RouteKeys.QUERY_DETAILS_V2,
    component: QueryDetailsv2,
    options: { headerShown: false, gestureEnabled: true },
    initialParams: { isBottomTabVisible: false },
  },
  {
    name: RouteKeys.QUOTES_V2,
    component: QuotesInitPage,
    options: { headerShown: false, gestureEnabled: false },
    initialParams: { isBottomTabVisible: false },
  },
  {
    name: RouteKeys.COMPARISON_DETAILS,
    component: ComparsionDetails,
    options: { headerShown: false, gestureEnabled: false },
    initialParams: { isBottomTabVisible: false },
  },
  {
    name: RouteKeys.WEBVIEW,
    component: WebviewWithHeader,
    options: { headerShown: false, gestureEnabled: false },
    initialParams: { isBottomTabVisible: false },
  },
  {
    name: RouteKeys.MY_PROFILE,
    component: ProfileV2,
    options: { headerShown: false },
  },
  {
    name: RouteKeys.RECENT_SEARCH,
    component: RecentSearch,
    options: { headerShown: false },
  },
  {
    name: RouteKeys.CLAIMS,
    component: Claims,
    options: { headerShown: false },
  },
  {
    name: RouteKeys.CLAIM_DETAILS,
    component: ClaimDetailsPage,
    options: { headerShown: false },
  },
  {
    name: RouteKeys.ONBOARDING,
    component: Onboarding,
    options: { headerShown: false },
  },
  {
    name: RouteKeys.PROPOSAL,
    component: Proposal,
    options: {headerShown: false},
  },
  {
    name: RouteKeys.EDIT_INFO,
    component: EditInfoPage,
    options: { headerShown: false },
  },
  {
    name: RouteKeys.STEP_TRACKING,
    component: StepTracking,
    options: { headerShown: false, gestureEnabled: true },
    initialParams: { isBottomTabVisible: true },
  },
  {
    name: RouteKeys.PB_TABS,
    component: PbTabs,
    options: { headerShown: false },
    initialParams: { activeTab: TabKeys.HOME },
  },
  {
    name: RouteKeys.PLAN_DETAILS,
    component: QuotePlanDetail,
    options: { headerShown: false },
  },
];

export default routes;
