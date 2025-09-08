import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      // Navigation
      "nav.home": "Home",
      "nav.about": "About",
      "nav.internships": "Internships",
      "nav.contact": "Contact",
      "nav.login": "Login",
      "nav.signup": "Sign Up",
      "nav.dashboard": "Dashboard",
      "nav.profile": "Profile",
      "nav.logout": "Logout",

      // Home Page
      "home.hero.title": "Find Your Perfect",
      "home.hero.subtitle": "Internship",
      "home.hero.description": "AI-powered recommendations that match your skills, interests, and career goals. Get personalized guidance and discover opportunities that matter.",
      "home.hero.getStarted": "Get Started Free",
      "home.hero.learnMore": "Learn More",

      // Features
      "features.title": "Why Choose InternMatch?",
      "features.subtitle": "Our platform combines cutting-edge AI with comprehensive career guidance to help you succeed.",
      "features.ai.title": "AI-Powered Matching",
      "features.ai.description": "Our advanced algorithm analyzes your profile, skills, and preferences to recommend the most suitable internships.",
      "features.guidance.title": "AI Career Guidance",
      "features.guidance.description": "Get instant answers to your career questions with our ChatGPT-powered guidance system.",
      "features.dashboard.title": "Smart Dashboard",
      "features.dashboard.description": "Track your applications, save favorites, and get notifications about new opportunities in one place.",

      // How It Works
      "howItWorks.title": "How It Works",
      "howItWorks.subtitle": "Get started in just three simple steps",
      "howItWorks.step1.title": "Create Your Profile",
      "howItWorks.step1.description": "Tell us about your skills, interests, education, and career goals to get personalized recommendations.",
      "howItWorks.step2.title": "Get AI Recommendations",
      "howItWorks.step2.description": "Our AI analyzes thousands of internships to find the perfect matches for your profile and preferences.",
      "howItWorks.step3.title": "Apply & Track",
      "howItWorks.step3.description": "Apply directly through our platform and track all your applications in one convenient dashboard.",

      // Auth
      "auth.login.title": "Welcome Back",
      "auth.signup.title": "Create Account",
      "auth.email": "Email",
      "auth.password": "Password",
      "auth.firstName": "First Name",
      "auth.lastName": "Last Name",
      "auth.rememberMe": "Remember me",
      "auth.forgotPassword": "Forgot password?",
      "auth.signIn": "Sign In",
      "auth.createAccount": "Create Account",
      "auth.agreeTerms": "I agree to the Terms of Service",

      // Profile
      "profile.title": "Complete Your Profile",
      "profile.subtitle": "Help us understand you better to provide personalized internship recommendations",
      "profile.personal": "Personal Information",
      "profile.education": "Education",
      "profile.preferences": "Internship Preferences",
      "profile.fullName": "Full Name",
      "profile.phone": "Phone Number",
      "profile.location": "Location",
      "profile.university": "University/College",
      "profile.degree": "Degree",
      "profile.major": "Major/Field of Study",
      "profile.graduation": "Expected Graduation",
      "profile.workMode": "Preferred Work Mode",
      "profile.interests": "Areas of Interest",
      "profile.skills": "Skills",
      "profile.complete": "Complete Profile",

      // Dashboard
      "dashboard.title": "Dashboard Overview",
      "dashboard.welcome": "Welcome back,",
      "dashboard.stats.applied": "Applied",
      "dashboard.stats.saved": "Saved",
      "dashboard.stats.interviews": "Interviews",
      "dashboard.stats.offers": "Offers",
      "dashboard.recentApplications": "Recent Applications",
      "dashboard.recommendations": "AI Recommendations",
      "dashboard.viewAll": "View All",

      // Common
      "common.save": "Save",
      "common.apply": "Apply",
      "common.cancel": "Cancel",
      "common.close": "Close",
      "common.submit": "Submit",
      "common.loading": "Loading...",
      "common.error": "Error",
      "common.success": "Success",
    }
  },
  hi: {
    translation: {
      // Navigation
      "nav.home": "होम",
      "nav.about": "हमारे बारे में",
      "nav.internships": "इंटर्नशिप",
      "nav.contact": "संपर्क",
      "nav.login": "लॉगिन",
      "nav.signup": "साइन अप",
      "nav.dashboard": "डैशबोर्ड",
      "nav.profile": "प्रोफाइल",
      "nav.logout": "लॉगआउट",

      // Home Page
      "home.hero.title": "अपनी परफेक्ट",
      "home.hero.subtitle": "इंटर्नशिप खोजें",
      "home.hero.description": "AI-संचालित सिफारिशें जो आपके कौशल, रुचियों और करियर लक्ष्यों से मेल खाती हैं। व्यक्तिगत मार्गदर्शन प्राप्त करें और महत्वपूर्ण अवसरों की खोज करें।",
      "home.hero.getStarted": "मुफ्त में शुरू करें",
      "home.hero.learnMore": "और जानें",

      // Features
      "features.title": "InternMatch क्यों चुनें?",
      "features.subtitle": "हमारा प्लेटफॉर्म अत्याधुनिक AI को व्यापक करियर मार्गदर्शन के साथ जोड़ता है।",
      "features.ai.title": "AI-संचालित मैचिंग",
      "features.ai.description": "हमारा उन्नत एल्गोरिदम आपकी प्रोफाइल, कौशल और प्राथमिकताओं का विश्लेषण करके सबसे उपयुक्त इंटर्नशिप की सिफारिश करता है।",
      "features.guidance.title": "AI करियर मार्गदर्शन",
      "features.guidance.description": "हमारे ChatGPT-संचालित मार्गदर्शन सिस्टम के साथ अपने करियर प्रश्नों के तुरंत उत्तर पाएं।",
      "features.dashboard.title": "स्मार्ट डैशबोर्ड",
      "features.dashboard.description": "अपने आवेदनों को ट्रैक करें, पसंदीदा सहेजें, और नए अवसरों के बारे में एक स्थान पर सूचनाएं प्राप्त करें।",

      // How It Works
      "howItWorks.title": "यह कैसे काम करता है",
      "howItWorks.subtitle": "केवल तीन सरल चरणों में शुरू करें",
      "howItWorks.step1.title": "अपनी प्रोफाइल बनाएं",
      "howItWorks.step1.description": "व्यक्तिगत सिफारिशें प्राप्त करने के लिए अपने कौशल, रुचियों, शिक्षा और करियर लक्ष्यों के बारे में बताएं।",
      "howItWorks.step2.title": "AI सिफारिशें प्राप्त करें",
      "howItWorks.step2.description": "हमारा AI आपकी प्रोफाइल और प्राथमिकताओं के लिए हजारों इंटर्नशिप का विश्लेषण करके परफेक्ट मैच खोजता है।",
      "howItWorks.step3.title": "आवेदन करें और ट्रैक करें",
      "howItWorks.step3.description": "हमारे प्लेटफॉर्म के माध्यम से सीधे आवेदन करें और एक सुविधाजनक डैशबोर्ड में अपने सभी आवेदनों को ट्रैक करें।",

      // Auth
      "auth.login.title": "वापस स्वागत है",
      "auth.signup.title": "खाता बनाएं",
      "auth.email": "ईमेल",
      "auth.password": "पासवर्ड",
      "auth.firstName": "पहला नाम",
      "auth.lastName": "अंतिम नाम",
      "auth.rememberMe": "मुझे याद रखें",
      "auth.forgotPassword": "पासवर्ड भूल गए?",
      "auth.signIn": "साइन इन",
      "auth.createAccount": "खाता बनाएं",
      "auth.agreeTerms": "मैं सेवा की शर्तों से सहमत हूं",

      // Profile
      "profile.title": "अपनी प्रोफाइल पूरी करें",
      "profile.subtitle": "व्यक्तिगत इंटर्नशिप सिफारिशें प्रदान करने के लिए हमें आपको बेहतर तरीके से समझने में मदद करें",
      "profile.personal": "व्यक्तिगत जानकारी",
      "profile.education": "शिक्षा",
      "profile.preferences": "इंटर्नशिप प्राथमिकताएं",
      "profile.fullName": "पूरा नाम",
      "profile.phone": "फोन नंबर",
      "profile.location": "स्थान",
      "profile.university": "विश्वविद्यालय/कॉलेज",
      "profile.degree": "डिग्री",
      "profile.major": "मुख्य/अध्ययन क्षेत्र",
      "profile.graduation": "अपेक्षित स्नातक",
      "profile.workMode": "पसंदीदा कार्य मोड",
      "profile.interests": "रुचि के क्षेत्र",
      "profile.skills": "कौशल",
      "profile.complete": "प्रोफाइल पूरी करें",

      // Dashboard
      "dashboard.title": "डैशबोर्ड अवलोकन",
      "dashboard.welcome": "वापस स्वागत है,",
      "dashboard.stats.applied": "आवेदन किए गए",
      "dashboard.stats.saved": "सहेजे गए",
      "dashboard.stats.interviews": "इंटरव्यू",
      "dashboard.stats.offers": "ऑफर",
      "dashboard.recentApplications": "हाल की आवेदन",
      "dashboard.recommendations": "AI सिफारिशें",
      "dashboard.viewAll": "सभी देखें",

      // Common
      "common.save": "सहेजें",
      "common.apply": "आवेदन करें",
      "common.cancel": "रद्द करें",
      "common.close": "बंद करें",
      "common.submit": "जमा करें",
      "common.loading": "लोड हो रहा है...",
      "common.error": "त्रुटि",
      "common.success": "सफलता",
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;
