import { createBrowserRouter } from "react-router-dom";
import App from "../App"; // 👈 use App as the layout

import ValexityHome from "../pages/ValexityHome";
import ValexityContact from "../pages/ValexityContact";
import ValexityServices from "../pages/ValexityServices";
import ValexityAbout from "../pages/ValexityAbout";
import ValexityPrivacyPolicy from "../pages/ValexityPrivacyPolicy";
import ValexityTermsConditions from "../pages/ValexityTermsConditions";
import ValexityCyberSecurity from "../pages/ValexityCyberSecurity";
import ValexityManagedIT from "../pages/ValexityManagedIT";
import ValexityCloudServices from "../pages/ValexityCloudServices";
import ValexityITServices from "../pages/ValexityITServices";
import ValexityPrintServices from "../pages/ValexityPrintServices";
import ValexityITProcurement from "../pages/ValexityITProcurement";
import ValexityCoManagedIT from "../pages/ValexityCoManagedIT";
import ValexityDigitalServices from "../pages/ValexityDigitalServices";
import ValexityWebsiteDesign from "../pages/ValexityWebsiteDesign";
import ValexityApiIntegration from "../pages/ValexityApiIntegration";
import ValexityWebsiteDevelopment from "../pages/ValexityWebsiteDevelopment";
import ValexityTelecomServices from "../pages/ValexityTelecomServices";
import ValexityVoipServices from "../pages/ValexityVoipServices";
import ValexityBroadbandServices from "../pages/ValexityBroadbandServices";
import ValexityCellularServices from "../pages/ValexityCellularServices";
import ValexityLocations from "../pages/ValexityLocations";
import ValexityCareers from "../pages/ValexityCareers";
import ValexityReferral from "../pages/ValexityReferral";
import ValexityMSA from "../pages/ValexityMSA";
import ValexitySmsPrivacyPolicy from "../pages/ValexitySmsPrivacyPolicy";
import ValexitySmsTermsConditions from "../pages/ValexitySmsTermsConditions";
import ValexityAccessibility from "../pages/ValexityAccessibility";
import ValexityBlogs from "../pages/ValexityBlogs";
import ValexityBlogPost from "../pages/ValexityBlogPost";

const browserRoutes = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <ValexityHome /> },
      { path: "about", element: <ValexityAbout /> },
      { path: "about-us", element: <ValexityAbout /> },
      { path: "locations", element: <ValexityLocations /> },
      { path: "location", element: <ValexityLocations /> },
      { path: "careers", element: <ValexityCareers /> },
      { path: "career", element: <ValexityCareers /> },
      { path: "blogs", element: <ValexityBlogs /> },
      { path: "blogs/:slug", element: <ValexityBlogPost /> },
      { path: "referral", element: <ValexityReferral /> },
      { path: "referrals", element: <ValexityReferral /> },
      { path: "services", element: <ValexityServices /> },
      { path: "it-services", element: <ValexityITServices /> },
      { path: "cyber-security", element: <ValexityCyberSecurity /> },
      { path: "managed-it-services", element: <ValexityManagedIT /> },
      { path: "managed-services", element: <ValexityManagedIT /> },
      { path: "cloud-services", element: <ValexityCloudServices /> },
      { path: "print-services", element: <ValexityPrintServices /> },
      { path: "it-procurement", element: <ValexityITProcurement /> },
      { path: "co-managed-it-services", element: <ValexityCoManagedIT /> },
      { path: "co-managed-services", element: <ValexityCoManagedIT /> },
      { path: "digital-services", element: <ValexityDigitalServices /> },
      { path: "website-design-services", element: <ValexityWebsiteDesign /> },
      { path: "website-design", element: <ValexityWebsiteDesign /> },
      { path: "api-integration-services", element: <ValexityApiIntegration /> },
      { path: "api-integration", element: <ValexityApiIntegration /> },
      { path: "website-development-services", element: <ValexityWebsiteDevelopment /> },
      { path: "website-development", element: <ValexityWebsiteDevelopment /> },
      { path: "telecom-services", element: <ValexityTelecomServices /> },
      { path: "voip-services", element: <ValexityVoipServices /> },
      { path: "voip", element: <ValexityVoipServices /> },
      { path: "broadband-services", element: <ValexityBroadbandServices /> },
      { path: "broadband", element: <ValexityBroadbandServices /> },
      { path: "cellular-services", element: <ValexityCellularServices /> },
      { path: "cellular", element: <ValexityCellularServices /> },
      { path: "privacy-policy", element: <ValexityPrivacyPolicy /> },
      { path: "terms-and-conditions", element: <ValexityTermsConditions /> },
      { path: "terms-conditions", element: <ValexityTermsConditions /> },
      { path: "master-service-agreement", element: <ValexityMSA /> },
      { path: "msa", element: <ValexityMSA /> },
      { path: "sms-privacy-policy", element: <ValexitySmsPrivacyPolicy /> },
      { path: "sms-terms-and-conditions", element: <ValexitySmsTermsConditions /> },
      { path: "sms-tc", element: <ValexitySmsTermsConditions /> },
      { path: "accessibility", element: <ValexityAccessibility /> },
      { path: "accessibility-statement", element: <ValexityAccessibility /> },
      { path: "contact", element: <ValexityContact /> },
      { path: "valexity-contact", element: <ValexityContact /> },

    ],
  },

]);

export default browserRoutes;
