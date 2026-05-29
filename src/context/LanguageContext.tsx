import { createContext, useContext, useState, ReactNode } from 'react';

export type LangId = 'en' | 'hi' | 'mr';

export interface Translations {
  // Common
  appName: string;
  appTagline: string;
  adminPanel: string;
  signIn: string;
  signOut: string;
  cancel: string;
  demoCredentials: string;
  authorizedOnly: string;
  backToForm: string;
  // Submission Page
  reportEmergency: string;
  fillForm: string;
  category: string;
  categoryRequired: string;
  location: string;
  locationPlaceholder: string;
  autoFilled: string;
  description: string;
  descriptionPlaceholder: string;
  descriptionRequired: string;
  phoneNumber: string;
  phoneOptional: string;
  phonePlaceholder: string;
  phoneDigits: string;
  phoneError: string;
  phoneHidden: string;
  phoneStartError: string;
  anonymous: string;
  anonymousDesc: string;
  submitBtn: string;
  successTitle: string;
  successDesc: string;
  emergencyHotlines: string;
  tapToCall: string;
  tapDesc: string;
  indiaNumbers: string;
  lifeThreaten: string;
  medicalEmergency: string;
  policeEmergency: string;
  ambulanceService: string;
  highPriorityWarning: string;
  characters: string;
  // Admin Login
  adminPortal: string;
  signInTitle: string;
  signInDesc: string;
  username: string;
  usernamePlaceholder: string;
  password: string;
  passwordPlaceholder: string;
  signingIn: string;
  invalidCreds: string;
  // Admin Dashboard
  dashboard: string;
  campusSystem: string;
  totalRequests: string;
  pending: string;
  inProgress: string;
  resolved: string;
  reportsByCategory: string;
  searchPlaceholder: string;
  allStatus: string;
  allCategories: string;
  id: string;
  cat: string;
  loc: string;
  desc: string;
  phone: string;
  priority: string;
  status: string;
  time: string;
  action: string;
  start: string;
  resolve: string;
  done: string;
  noReports: string;
  noReportsDesc: string;
  noReportsFilter: string;
  showingOf: string;
  autoRefresh: string;
  highPriority: string;
  normal: string;
  hidden: string;
  notProvided: string;
  anon: string;
  signOutConfirm: string;
  signOutDesc: string;
  overview: string;
  reports: string;
  analytics: string;
  settings: string;
  // Themes & Languages
  themes: string;
  language: string;
  themeLight: string;
  themeDark: string;
  themeOcean: string;
  themePurple: string;
  // Category names
  medical: string;
  labIssue: string;
  harassment: string;
  infrastructure: string;
  security: string;
  // Category descriptions
  medicalDesc: string;
  labIssueDesc: string;
  harassmentDesc: string;
  infrastructureDesc: string;
  securityDesc: string;
}

const translations: Record<LangId, Translations> = {
  // ─────────────────────────────────────────────
  // ENGLISH
  // ─────────────────────────────────────────────
  en: {
    appName: 'Campus Emergency',
    appTagline: 'Report an incident quickly',
    adminPanel: 'Admin Panel',
    signIn: 'Sign In to Dashboard',
    signOut: 'Sign Out',
    cancel: 'Cancel',
    demoCredentials: 'Demo Credentials',
    authorizedOnly: 'Authorized personnel only. All access is logged.',
    backToForm: '← Back to Emergency Form',
    reportEmergency: 'Report an Emergency',
    fillForm: 'Fill out the form below to submit a help request',
    category: 'Category',
    categoryRequired: '(Required)',
    location: 'Location',
    locationPlaceholder: 'e.g., Library, Block A, Room 204',
    autoFilled: 'Auto-filled from QR code scan',
    description: 'Description',
    descriptionPlaceholder: 'Describe the emergency or issue in detail...',
    descriptionRequired: '(Required)',
    phoneNumber: 'Phone Number',
    phoneOptional: 'Optional — so we can reach you',
    phonePlaceholder: '98765 43210',
    phoneDigits: 'digits',
    phoneError: 'Enter a valid 10-digit Indian mobile number',
    phoneHidden: 'Phone number hidden for anonymous submissions',
    phoneStartError: 'Indian mobile numbers start with 6, 7, 8 or 9',
    anonymous: 'Submit Anonymously',
    anonymousDesc: 'Your name and phone number will not be recorded',
    submitBtn: 'Submit Emergency Report',
    successTitle: 'Emergency Report Submitted Successfully',
    successDesc: 'Your report is being reviewed. Help is on the way.',
    emergencyHotlines: '⚡ Emergency Hotlines',
    tapToCall: 'TAP TO CALL',
    tapDesc: 'Tap a button below to call instantly — works even without internet',
    indiaNumbers: "India's national emergency numbers · Free to call · No internet needed",
    lifeThreaten: 'Life-Threatening',
    medicalEmergency: 'Medical Emergency',
    policeEmergency: 'Police Emergency',
    ambulanceService: 'Ambulance Service',
    highPriorityWarning:
      'This will be marked as HIGH PRIORITY — Response team will be alerted immediately',
    characters: 'characters',
    adminPortal: 'Admin Portal',
    signInTitle: 'Sign In',
    signInDesc: 'Enter your admin credentials to continue',
    username: 'Username',
    usernamePlaceholder: 'Enter username',
    password: 'Password',
    passwordPlaceholder: 'Enter password',
    signingIn: 'Authenticating...',
    invalidCreds: 'Invalid username or password. Please try again.',
    dashboard: 'Dashboard',
    campusSystem: 'Campus Emergency System',
    totalRequests: 'Total Requests',
    pending: 'Pending',
    inProgress: 'In Progress',
    resolved: 'Resolved',
    reportsByCategory: 'Reports by Category',
    searchPlaceholder: 'Search by ID, category, location, phone...',
    allStatus: 'All Status',
    allCategories: 'All Categories',
    id: 'ID',
    cat: 'Category',
    loc: 'Location',
    desc: 'Description',
    phone: 'Phone',
    priority: 'Priority',
    status: 'Status',
    time: 'Time',
    action: 'Action',
    start: 'Start →',
    resolve: 'Resolve ✓',
    done: 'Done ✓',
    noReports: 'No reports found',
    noReportsDesc: 'Submit an emergency report to see it here',
    noReportsFilter: 'Try adjusting your filters',
    showingOf: 'Showing',
    autoRefresh: 'reports • Auto-refreshes every 2s',
    highPriority: 'HIGH',
    normal: 'Normal',
    hidden: 'Hidden',
    notProvided: 'Not provided',
    anon: 'Anon',
    signOutConfirm: 'Sign Out?',
    signOutDesc: 'You will be redirected to the login page.',
    overview: 'Overview',
    reports: 'Reports',
    analytics: 'Analytics',
    settings: 'Settings',
    themes: 'Themes',
    language: 'Language',
    themeLight: 'Light',
    themeDark: 'Dark',
    themeOcean: 'Ocean',
    themePurple: 'Purple',
    medical: 'Medical',
    labIssue: 'Lab Issue',
    harassment: 'Harassment',
    infrastructure: 'Infrastructure',
    security: 'Security',
    medicalDesc: 'Injury or health emergency',
    labIssueDesc: 'Equipment or lab hazard',
    harassmentDesc: 'Bullying or misconduct',
    infrastructureDesc: 'Damage or facility issues',
    securityDesc: 'Threat or unauthorized access',
  },

  // ─────────────────────────────────────────────
  // HINDI — हिंदी
  // ─────────────────────────────────────────────
  hi: {
    appName: 'कैंपस आपातकाल',
    appTagline: 'घटना की त्वरित रिपोर्ट करें',
    adminPanel: 'एडमिन पैनल',
    signIn: 'डैशबोर्ड में साइन इन करें',
    signOut: 'साइन आउट',
    cancel: 'रद्द करें',
    demoCredentials: 'डेमो क्रेडेंशियल',
    authorizedOnly: 'केवल अधिकृत कर्मचारी। सभी पहुंच लॉग की जाती है।',
    backToForm: '← आपातकालीन फॉर्म पर वापस',
    reportEmergency: 'आपातकाल की रिपोर्ट करें',
    fillForm: 'सहायता अनुरोध सबमिट करने के लिए नीचे फॉर्म भरें',
    category: 'श्रेणी',
    categoryRequired: '(आवश्यक)',
    location: 'स्थान',
    locationPlaceholder: 'जैसे, पुस्तकालय, ब्लॉक A, कमरा 204',
    autoFilled: 'QR कोड स्कैन से स्वतः भरा गया',
    description: 'विवरण',
    descriptionPlaceholder: 'आपातकाल या समस्या का विस्तार से वर्णन करें...',
    descriptionRequired: '(आवश्यक)',
    phoneNumber: 'फ़ोन नंबर',
    phoneOptional: 'वैकल्पिक — ताकि हम आप तक पहुंच सकें',
    phonePlaceholder: '98765 43210',
    phoneDigits: 'अंक',
    phoneError: 'वैध 10-अंकीय भारतीय मोबाइल नंबर दर्ज करें',
    phoneHidden: 'गुमनाम सबमिशन के लिए फ़ोन नंबर छुपाया गया',
    phoneStartError: 'भारतीय मोबाइल नंबर 6, 7, 8 या 9 से शुरू होते हैं',
    anonymous: 'गुमनाम रूप से सबमिट करें',
    anonymousDesc: 'आपका नाम और फ़ोन नंबर दर्ज नहीं किया जाएगा',
    submitBtn: 'आपातकालीन रिपोर्ट सबमिट करें',
    successTitle: 'आपातकालीन रिपोर्ट सफलतापूर्वक सबमिट हुई',
    successDesc: 'आपकी रिपोर्ट की समीक्षा हो रही है। सहायता आ रही है।',
    emergencyHotlines: '⚡ आपातकालीन हेल्पलाइन',
    tapToCall: 'कॉल करने के लिए टैप करें',
    tapDesc: 'तुरंत कॉल करने के लिए नीचे टैप करें — बिना इंटरनेट के भी काम करता है',
    indiaNumbers: 'भारत के राष्ट्रीय आपातकालीन नंबर · निशुल्क कॉल · इंटरनेट की जरूरत नहीं',
    lifeThreaten: 'जीवन को खतरा',
    medicalEmergency: 'चिकित्सा आपातकाल',
    policeEmergency: 'पुलिस आपातकाल',
    ambulanceService: 'एम्बुलेंस सेवा',
    highPriorityWarning:
      'इसे उच्च प्राथमिकता के रूप में चिह्नित किया जाएगा — प्रतिक्रिया टीम को तुरंत सूचित किया जाएगा',
    characters: 'अक्षर',
    adminPortal: 'एडमिन पोर्टल',
    signInTitle: 'साइन इन',
    signInDesc: 'जारी रखने के लिए अपने एडमिन क्रेडेंशियल दर्ज करें',
    username: 'उपयोगकर्ता नाम',
    usernamePlaceholder: 'उपयोगकर्ता नाम दर्ज करें',
    password: 'पासवर्ड',
    passwordPlaceholder: 'पासवर्ड दर्ज करें',
    signingIn: 'प्रमाणीकरण हो रहा है...',
    invalidCreds: 'गलत उपयोगकर्ता नाम या पासवर्ड। कृपया पुनः प्रयास करें।',
    dashboard: 'डैशबोर्ड',
    campusSystem: 'कैंपस आपातकाल प्रणाली',
    totalRequests: 'कुल अनुरोध',
    pending: 'लंबित',
    inProgress: 'प्रगति में',
    resolved: 'हल हुआ',
    reportsByCategory: 'श्रेणी के अनुसार रिपोर्ट',
    searchPlaceholder: 'ID, श्रेणी, स्थान, फ़ोन से खोजें...',
    allStatus: 'सभी स्थिति',
    allCategories: 'सभी श्रेणियाँ',
    id: 'आईडी',
    cat: 'श्रेणी',
    loc: 'स्थान',
    desc: 'विवरण',
    phone: 'फ़ोन',
    priority: 'प्राथमिकता',
    status: 'स्थिति',
    time: 'समय',
    action: 'कार्रवाई',
    start: 'शुरू →',
    resolve: 'हल करें ✓',
    done: 'हो गया ✓',
    noReports: 'कोई रिपोर्ट नहीं मिली',
    noReportsDesc: 'यहाँ देखने के लिए एक आपातकालीन रिपोर्ट सबमिट करें',
    noReportsFilter: 'अपने फ़िल्टर समायोजित करें',
    showingOf: 'दिखाया जा रहा है',
    autoRefresh: 'रिपोर्ट • हर 2 सेकंड में ताज़ा होता है',
    highPriority: 'उच्च',
    normal: 'सामान्य',
    hidden: 'छुपा हुआ',
    notProvided: 'नहीं दिया',
    anon: 'गुमनाम',
    signOutConfirm: 'साइन आउट करें?',
    signOutDesc: 'आपको लॉगिन पेज पर भेजा जाएगा।',
    overview: 'अवलोकन',
    reports: 'रिपोर्ट',
    analytics: 'विश्लेषण',
    settings: 'सेटिंग्स',
    themes: 'थीम',
    language: 'भाषा',
    themeLight: 'हल्का',
    themeDark: 'गहरा',
    themeOcean: 'महासागर',
    themePurple: 'बैंगनी',
    medical: 'चिकित्सा',
    labIssue: 'लैब समस्या',
    harassment: 'उत्पीड़न',
    infrastructure: 'बुनियादी ढांचा',
    security: 'सुरक्षा',
    medicalDesc: 'चोट या स्वास्थ्य आपातकाल',
    labIssueDesc: 'उपकरण या लैब खतरा',
    harassmentDesc: 'धमकी या दुर्व्यवहार',
    infrastructureDesc: 'क्षति या सुविधा समस्याएँ',
    securityDesc: 'खतरा या अनधिकृत पहुंच',
  },

  // ─────────────────────────────────────────────
  // MARATHI — मराठी
  // ─────────────────────────────────────────────
  mr: {
    appName: 'कॅम्पस आणीबाणी',
    appTagline: 'घटनेची त्वरित तक्रार करा',
    adminPanel: 'प्रशासक पॅनेल',
    signIn: 'डॅशबोर्डमध्ये साइन इन करा',
    signOut: 'साइन आउट',
    cancel: 'रद्द करा',
    demoCredentials: 'डेमो क्रेडेन्शियल',
    authorizedOnly: 'केवळ अधिकृत कर्मचारी. सर्व प्रवेश नोंदवले जातात.',
    backToForm: '← आणीबाणी फॉर्मवर परत',
    reportEmergency: 'आणीबाणीची तक्रार करा',
    fillForm: 'मदत विनंती सादर करण्यासाठी खालील फॉर्म भरा',
    category: 'श्रेणी',
    categoryRequired: '(आवश्यक)',
    location: 'ठिकाण',
    locationPlaceholder: 'उदा., ग्रंथालय, ब्लॉक A, खोली 204',
    autoFilled: 'QR कोड स्कॅनमधून स्वयंचलितपणे भरले',
    description: 'वर्णन',
    descriptionPlaceholder: 'आणीबाणी किंवा समस्येचे तपशीलवार वर्णन करा...',
    descriptionRequired: '(आवश्यक)',
    phoneNumber: 'फोन नंबर',
    phoneOptional: 'पर्यायी — जेणेकरून आम्ही तुमच्यापर्यंत पोहोचू शकतो',
    phonePlaceholder: '98765 43210',
    phoneDigits: 'अंक',
    phoneError: 'वैध 10-अंकी भारतीय मोबाइल नंबर प्रविष्ट करा',
    phoneHidden: 'अनामिक सबमिशनसाठी फोन नंबर लपविला',
    phoneStartError: 'भारतीय मोबाइल नंबर 6, 7, 8 किंवा 9 ने सुरू होतात',
    anonymous: 'अनामिकपणे सादर करा',
    anonymousDesc: 'तुमचे नाव आणि फोन नंबर नोंदवले जाणार नाही',
    submitBtn: 'आणीबाणी अहवाल सादर करा',
    successTitle: 'आणीबाणी अहवाल यशस्वीरित्या सादर झाला',
    successDesc: 'तुमच्या अहवालाचा आढावा घेतला जात आहे. मदत येत आहे.',
    emergencyHotlines: '⚡ आणीबाणी हेल्पलाइन',
    tapToCall: 'कॉल करण्यासाठी टॅप करा',
    tapDesc: 'त्वरित कॉल करण्यासाठी खाली टॅप करा — इंटरनेटशिवाय देखील काम करते',
    indiaNumbers: 'भारताचे राष्ट्रीय आणीबाणी नंबर · मोफत कॉल · इंटरनेट आवश्यक नाही',
    lifeThreaten: 'जीवावर धोका',
    medicalEmergency: 'वैद्यकीय आणीबाणी',
    policeEmergency: 'पोलीस आणीबाणी',
    ambulanceService: 'रुग्णवाहिका सेवा',
    highPriorityWarning:
      'हे उच्च प्राधान्य म्हणून चिन्हांकित केले जाईल — प्रतिसाद संघाला तत्काळ सतर्क केले जाईल',
    characters: 'अक्षरे',
    adminPortal: 'प्रशासक पोर्टल',
    signInTitle: 'साइन इन',
    signInDesc: 'सुरू ठेवण्यासाठी तुमचे प्रशासक क्रेडेन्शियल प्रविष्ट करा',
    username: 'वापरकर्तानाव',
    usernamePlaceholder: 'वापरकर्तानाव प्रविष्ट करा',
    password: 'पासवर्ड',
    passwordPlaceholder: 'पासवर्ड प्रविष्ट करा',
    signingIn: 'प्रमाणीकरण होत आहे...',
    invalidCreds: 'चुकीचे वापरकर्तानाव किंवा पासवर्ड. कृपया पुन्हा प्रयत्न करा.',
    dashboard: 'डॅशबोर्ड',
    campusSystem: 'कॅम्पस आणीबाणी प्रणाली',
    totalRequests: 'एकूण विनंत्या',
    pending: 'प्रलंबित',
    inProgress: 'प्रगतीत',
    resolved: 'निराकरण झाले',
    reportsByCategory: 'श्रेणीनुसार अहवाल',
    searchPlaceholder: 'ID, श्रेणी, ठिकाण, फोन द्वारे शोधा...',
    allStatus: 'सर्व स्थिती',
    allCategories: 'सर्व श्रेणी',
    id: 'आयडी',
    cat: 'श्रेणी',
    loc: 'ठिकाण',
    desc: 'वर्णन',
    phone: 'फोन',
    priority: 'प्राधान्य',
    status: 'स्थिती',
    time: 'वेळ',
    action: 'कृती',
    start: 'सुरू करा →',
    resolve: 'निराकरण करा ✓',
    done: 'झाले ✓',
    noReports: 'कोणतेही अहवाल सापडले नाहीत',
    noReportsDesc: 'येथे पाहण्यासाठी आणीबाणी अहवाल सादर करा',
    noReportsFilter: 'तुमचे फिल्टर समायोजित करण्याचा प्रयत्न करा',
    showingOf: 'दाखवत आहे',
    autoRefresh: 'अहवाल • दर 2 सेकंदांनी ताजेतवाने होते',
    highPriority: 'उच्च',
    normal: 'सामान्य',
    hidden: 'लपविले',
    notProvided: 'दिले नाही',
    anon: 'अनामिक',
    signOutConfirm: 'साइन आउट करायचे?',
    signOutDesc: 'तुम्हाला लॉगिन पेजवर पुनर्निर्देशित केले जाईल.',
    overview: 'आढावा',
    reports: 'अहवाल',
    analytics: 'विश्लेषण',
    settings: 'सेटिंग्ज',
    themes: 'थीम',
    language: 'भाषा',
    themeLight: 'हलकी',
    themeDark: 'गडद',
    themeOcean: 'महासागर',
    themePurple: 'जांभळा',
    medical: 'वैद्यकीय',
    labIssue: 'लॅब समस्या',
    harassment: 'छळवणूक',
    infrastructure: 'पायाभूत सुविधा',
    security: 'सुरक्षा',
    medicalDesc: 'दुखापत किंवा आरोग्य आणीबाणी',
    labIssueDesc: 'उपकरणे किंवा लॅब धोका',
    harassmentDesc: 'गुंडगिरी किंवा गैरवर्तन',
    infrastructureDesc: 'नुकसान किंवा सुविधा समस्या',
    securityDesc: 'धोका किंवा अनधिकृत प्रवेश',
  },
};

export const allLanguages: { id: LangId; name: string; flag: string; native: string }[] = [
  { id: 'en', name: 'English',  flag: '🇬🇧', native: 'English' },
  { id: 'hi', name: 'Hindi',    flag: '🇮🇳', native: 'हिंदी'   },
  { id: 'mr', name: 'Marathi',  flag: '🇮🇳', native: 'मराठी'   },
];

interface LanguageContextValue {
  lang: LangId;
  t: Translations;
  setLang: (id: LangId) => void;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'en',
  t: translations.en,
  setLang: () => {},
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<LangId>(() => {
    const stored = localStorage.getItem('campus_lang') as LangId;
    // Guard: if stored value was 'es' or 'fr' from previous version, fall back to 'en'
    return stored && ['en', 'hi', 'mr'].includes(stored) ? stored : 'en';
  });

  const setLang = (id: LangId) => {
    setLangState(id);
    localStorage.setItem('campus_lang', id);
  };

  return (
    <LanguageContext.Provider value={{ lang, t: translations[lang], setLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
