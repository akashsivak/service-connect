import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import HeaderB from "./components/HeaderB"
import AuthForm1 from "./components/AuthForm1";
import FPverify from "./components/FPverify";
import OtpVerify from "./components/OtpVerify";
import Footer1 from "./components/Footer1";
import ForgotPass from "./components/ForgotPass";
import FPverify1 from "./components/FPverify1";
import AppHeader1 from "./components/AppHeader1";
import Banner from "./components/Banner";
import ServicesCategory from "./components/ServicesCategory";
import PopularServicesFilter from "./components/PopularServicesFilter"
import ServiceCard from "./components/ServiceCard";
import TopServiceProviders from "./components/TopServiceProviders"
import BottomNavBar from "./components/BottomNavBar";
import SideMenu from "./components/SideMenu";
import QuickStatus from "./components/QuickStatus";
import UserlistAdmin from "./components/UserlistAdmin";
import QuickStatus1 from "./components/QuickStatus1";
import UserdetailsBanner from "./components/UserdetailsBanner";
import PaymentHistory from "./components/PaymentHistory";
import RecentserviceList from "./components/RecentserviceList";
import AdminMain from "./components/AdminMain";
import StudentForm from "./components/StudentForm";
import BookingListAdmin from "./components/BookingListAdmin";
import AdminMain1 from "./components/AdminMain1";
import BookingDetails from "./components/BookingDetails";
import ProfileBlock from "./components/ProfileBlock";
import ProfileEditForm from "./components/ProfileEditForm";
import TotalWorkStatus from "./components/TotalWorkStatus";
import ServiceLeadDetails from "./components/ServiceLeadDetails";
import TransactionList from "./components/TransactionList";
import AccountDetails from "./components/AccountDetails";
import PaymentSelection from "./components/PaymentSelection29";
import CardPaymentForm from "./components/CardPaymentForm";
import TransactionItem from "./components/TransactionItem";
import ActiveComplaint from "./components/ActiveComplaint";
import ReviewList from "./components/ReviewList";
import FranchiseDetails from "./components/FranchiseDetails";
import AdsList from "./components/AdsList";
import AdItem from "./components/AdItem";
import CreateAdForm from "./components/CreateAdForm";
import EditAdForm from "./components/EditAdForm";
import HeaderDropdown from "./components/HeaderDropdown";
import EReceipt from "./components/EReceipt";
import ReviewForm from "./components/ReviewForm33";
import ComplaintForm from "./components/ComplaintForm";
import ServiceItem from "./components/ServiceItem";
import ServiceList from "./components/ServicesList";
import About from "./components/About";
import TermsAndConditions from "./components/TermsAndConditions";
import NotificationList from "./components/NotificationList";
import Header4 from "./components/Header4";
import CourseItem from "./components/CourseItem28";
import AlertModal from "./components/AlertModalB";
import Searchheader from "./components/Searchheader";
import Searchcompo from "./components/Searchcompo";
import Cakecompo from "./components/Cakecompo";
import MHeader from "./components/Mheader";
import Cakecompocard from "./components/Cakecompocard";
import Requestservice from "./components/Requestservice";
import Serviceprofile from "./components/Serviceprofile";
import Bookeditem from "./components/Bookeditem";
import Formcardcomponent2 from "./components/Formcardcomponent2";
import Sociallogincomponent from "./components/Sociallogincomponent";
import QuickStatus2 from "./components/QuickStatus2";
import ServicesHistory from "./components/ServicesHistory";
import ServiceType from "./components/ServiceType";
import DailyWorkForm from "./components/DailyWorkForm";
import {QueryClient,QueryClientProvider} from "@tanstack/react-query";
const queryClient = new QueryClient();
import Page1 from "./pages/Page1";
import Page2 from "./pages/Page2";
import Page3 from "./pages/Page3";
import Page4 from "./pages/Page4";
import Page5 from "./pages/Page5";
import Page6 from "./pages/Page6";
import Page7 from "./pages/Page7";
import Page8 from "./pages/Page8";
import Page9 from "./pages/Page9";
import Page10 from "./pages/Page10";
import Page11 from "./pages/Page11";
import Page12 from "./pages/Page12";
import Page13 from "./pages/Page13";
import Page14 from "./pages/Page14";
import Page15 from "./pages/Page15";
import Page16 from "./pages/Page16";
import Page17 from "./pages/Page17";
import Page21 from "./pages/Page21";
import Page22 from "./pages/page22";
import Page23 from "./pages/Page23";
import Page24 from "./pages/Page24";
import Page25 from "./pages/Page25";
import Page26 from "./pages/Page26";
import Page27 from "./pages/Page27";
import Page28 from "./pages/Page28";
import Page29 from "./pages/Page29";
import Page30 from "./pages/Page30";
import Page31 from "./pages/Page31";
import Page32 from "./pages/Page32";
import Page33 from "./pages/Page33";
import Page34 from "./pages/Page34";
import Page35 from "./pages/Page35";
import Page36 from "./pages/Page36";
import Page37 from "./pages/Page37";
import Page38 from "./pages/Page38";
import Page39 from "./pages/Page39";
import Page40 from "./pages/Page40";
import Page41 from "./pages/Page41";
import Page42 from "./pages/Page42";
import Page43 from "./pages/Page43";
import Page44 from "./pages/Page44";
import Page45 from "./pages/Page45";
import Page46 from "./pages/Page46";
import Page47 from "./pages/Page47";
import Page48 from "./pages/Page48";

import Page50 from "./pages/Page50";
import Page61 from "./pages/Page61";
import Page62 from "./pages/Page62";
import Page63 from "./pages/Page63";
import Page64 from "./pages/Page64";
import Page65 from "./pages/Page65";
import Page66 from "./pages/Page66";
import Page67 from "./pages/Page67";
import Page68 from "./pages/Page68";
import Page69 from "./pages/Page69";
import Page70 from "./pages/Page70";

import Page82 from "./pages/Page82";
import Page83 from "./pages/Page83";
import Page84 from "./pages/Page84";
import Page85 from "./pages/Page85";


import Page106 from "./pages/Page106";
import Page107 from "./pages/Page107";
import Page108 from "./pages/Page108";
import Page109 from "./pages/Page109";
import Page110 from "./pages/Page110";

import Page86 from "./pages/Page86";
import Page87 from "./pages/Page87";
import Page88 from "./pages/Page88";
import Page89 from "./pages/Page89";
import Page90 from "./pages/Page90";
import Page91 from "./pages/Page91";
import Page92 from "./pages/Page92";

import Page93 from "./pages/Page93";
import Page94 from "./pages/Page94";
import Page95 from "./pages/Page95";
import Page96 from "./pages/Page96";
import Page97 from "./pages/Page97";
import Page98 from "./pages/Page98";
import Page116 from "./pages/Page116";
import Page117 from "./pages/Page117";
import Pagef from "./pages/Pagef";
import Bookingdetails from "./components/Bookingdetail";
import Page118 from "./pages/Page118";
import Page119 from "./pages/Page119";
import Page120 from "./pages/Page120";
import Page121 from "./pages/Page121";
import Page122 from "./pages/Page122";
import Page123 from "./pages/Page123";
import Page124 from "./pages/Page124";





function App() {
  return (
     <QueryClientProvider client={queryClient}>
    <Routes>
      {/* AUTH ROUTES */}
      <Route path="/" element={<AuthForm1 />} />
      <Route path="/forgot-password" element={<FPverify />} />
      <Route path="/otp" element={<OtpVerify />} />

      {/* PAGES */}
      <Route path="/page1" element={<Page1 />} />
      <Route path="/page2" element={<Page2 />} />
      <Route path="/page3" element={<Page3 />} />
      <Route path="/page4" element={<Page4 />} />
      <Route path="/page5" element={<Page5 />} />
      <Route path="/page6" element={<Page6 />} />
      <Route path="/page7" element={<Page7 />} />
      <Route path="/page8" element={<Page8 />} />
      <Route path="/page9" element={<Page9 />} />
      <Route path="/page10" element={<Page10 />} />
      <Route path="/page11" element={<Page11 />} />
        <Route path="/page12" element={<Page12 />} />
          <Route path="/page13" element={<Page13 />} />
           <Route path="/page14" element={<Page14 />} />
             <Route path="/page15" element={<Page15 />} />
               <Route path="/page16" element={<Page16 />} />
                <Route path="/page17" element={<Page17 />} />
      <Route path="/page21/:id" element={<Page21 />} />
      <Route path="/page22" element={<Page22 />} />
      <Route path="/page23/:id" element={<Page23 />} />
        <Route path="/page24/:id" element={<Page24 />} />
         <Route path="/page25" element={<Page25 />} />
          <Route path="/page26" element={<Page26 />} />
        <Route path="/page27/:serviceId" element={<Page27 />} />
        <Route path="/page28" element={<Page28 />} />
       <Route path="/service-details/:id" element={<Page29 />} />
        <Route path="/page30" element={<Page30 />} />
         <Route path="/page31" element={<Page31 />} />
            <Route path="/page32" element={<Page32 />} />
             <Route path="/page33" element={<Page33 />} />
                <Route path="/page34" element={<Page34 />} />
                       <Route path="/page35" element={<Page35 />} />
 <Route path="/page36" element={<Page36 />} />
  <Route path="/page37" element={<Page37 />} />
    <Route path="/page38" element={<Page38 />} />
    <Route path="/page38" element={<Page38 />} />
    <Route path="/page39" element={<Page39 />} />
     <Route path="/page40" element={<Page40 />} />
        <Route path="/page41" element={<Page41 />} />
        <Route path="/page42" element={<Page42 />} />
        <Route path="/page43" element={<Page43 />} />
         <Route path="/page44" element={<Page44 />} />
           <Route path="/page45" element={<Page45 />} />
             <Route path="/page46" element={<Page46 />} />
                  <Route path="/page47" element={<Page47 />} />
                       <Route path="/page48" element={<Page48 />} />      
                                 <Route path="/page50" element={<Page50 />} />
      <Route path="/page61" element={<Page61 />} />
        <Route path="/page62" element={<Page62 />} />
        <Route path="/page63" element={<Page63 />} />
         <Route path="/page64" element={<Page64 />} />
            <Route path="/page65" element={<Page65 />} />
              <Route path="/page66" element={<Page66 />} />
                    <Route path="/page67" element={<Page67 />} />
                       <Route path="/page68" element={<Page68 />} />
                          <Route path="/page69" element={<Page69 />} />
 <Route path="/page70" element={<Page70 />} />
      <Route path="/page82" element={<Page82 />} />
       <Route path="/page83" element={<Page83 />} />
       <Route path="/page84" element={<Page84 />} />
        <Route path="/page85" element={<Page85 />} />
         <Route path="/page86" element={<Page86 />} />
         <Route path="/page87" element={<Page87 />} />
           <Route path="/page88" element={<Page88 />} />
            <Route path="/page89" element={<Page89 />} />
             <Route path="/page90" element={<Page90 />} />
                  <Route path="/page91" element={<Page91 />} />
                   <Route path="/page92" element={<Page92 />} />
                       <Route path="/page93" element={<Page93 />} />
                         <Route path="/page94" element={<Page94 />} />
                           <Route path="/page95" element={<Page95 />} />
                            <Route path="/page96" element={<Page96 />} />
                                  <Route path="/page97" element={<Page97 />} />
                                  <Route path="/page98" element={<Page98 />} />
      <Route path="/page106" element={<Page106 />} />
      <Route path="/page107" element={<Page107 />} />
      <Route path="/page108" element={<Page108 />} />
       <Route path="/page109" element={<Page109 />} />
        <Route path="/page110" element={<Page110 />} />
        <Route path="/page116" element={<Page116 />} />
            <Route path="/page117" element={<Page117 />} />
                <Route path="/page118" element={<Page118 />} />
                <Route path="/page119" element={<Page119 />} />
                <Route path="/page120" element={<Page120 />} />
                    <Route path="/page121" element={<Page121 />} />
                     <Route path="/page122" element={<Page122 />} />
                           <Route path="/page123" element={<Page123 />} />
                               <Route path="/page124" element={<Page124 />} />
          <Route path="/pagef" element={<Pagef />} />
      {/* FALLBACK */}
      <Route path="*" element={<Page9 />} />
    </Routes>
     </QueryClientProvider>
  );
}

export default App;
