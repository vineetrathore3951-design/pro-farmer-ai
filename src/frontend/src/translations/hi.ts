import type { TranslationKey } from "./en";

export const hi: Record<TranslationKey, string> = {
  // App
  appName: "प्रो फार्मर AI",
  tagline: "कृत्रिम बुद्धिमत्ता से स्मार्ट खेती",

  // Welcome
  welcomeTitle: "प्रो फार्मर AI में स्वागत है",
  welcomeSubtitle: "आपका AI-संचालित खेती सहायक",
  loginWithId: "इंटरनेट पहचान से लॉगिन करें",
  continueAsGuest: "अतिथि के रूप में जारी रखें",
  selectLanguage: "भाषा चुनें",

  // Navigation
  home: "होम",
  aiTools: "AI टूल्स",
  reports: "रिपोर्ट",
  profile: "प्रोफाइल",

  // Home
  greeting: "सुप्रभात",
  greetingAfternoon: "नमस्कार",
  greetingEvening: "शुभ संध्या",
  farmer: "किसान",
  todayWeather: "आज का मौसम",
  temperature: "तापमान",
  humidity: "आर्द्रता",
  featureDisease: "पौधे की बीमारी जांच",
  featureDiseaseDesc: "AI निदान के लिए पत्ती की फोटो अपलोड करें",
  featureCrop: "फसल सिफारिश",
  featureCropDesc: "अपनी जमीन के लिए AI फसल सुझाव पाएं",
  featureAnimal: "पशु स्वास्थ्य निगरानी",
  featureAnimalDesc: "AI से पशुधन स्वास्थ्य की निगरानी करें",
  featureWeather: "मौसम अलर्ट",
  featureWeatherDesc: "खेती के लिए स्मार्ट मौसम पूर्वानुमान",
  featureIrrigation: "स्मार्ट सिंचाई",
  featureIrrigationDesc: "AI सेंसर से सिंचाई स्वचालित करें",
  featureMarket: "बाजार मूल्य भविष्यवाणी",
  featureMarketDesc: "AI-संचालित फसल मूल्य पूर्वानुमान",
  comingSoon: "जल्द आ रहा है",
  active: "सक्रिय",

  // Disease Detection
  diseaseTitle: "पौधे की बीमारी जांच",
  diseaseSubtitle: "तत्काल AI निदान के लिए पत्ती की फोटो अपलोड करें",
  uploadLeaf: "पत्ती की फोटो अपलोड करें",
  capturePhoto: "फोटो खींचें",
  analyzeImage: "AI से विश्लेषण करें",
  analyzing: "AI विश्लेषण हो रहा है...",
  scanResult: "स्कैन परिणाम",
  diseaseDetected: "बीमारी मिली",
  healthyPlant: "स्वस्थ पौधा",
  confidence: "विश्वास स्तर",
  prevention: "बचाव के उपाय",
  treatment: "उपचार",
  severity: "गंभीरता",
  tapToUpload: "पत्ती की छवि अपलोड करने के लिए टैप करें",
  orCaptureBelow: "या नीचे फोटो खींचें",
  aiWorkflow: "AI विश्लेषण कैसे काम करता है",
  step1: "पत्ती की छवि अपलोड करें",
  step2: "AI पैटर्न विश्लेषण",
  step3: "ML पूर्वानुमान इंजन",
  step4: "बीमारी पहचानी गई",
  step5: "मार्गदर्शन तैयार किया गया",

  // Crop Recommendation
  cropTitle: "फसल सिफारिश",
  cropSubtitle: "व्यक्तिगत फसल सुझावों के लिए अपने खेत की जानकारी दर्ज करें",
  soilType: "मिट्टी का प्रकार",
  season: "मौसम",
  rainfall: "वर्षा स्तर",
  waterAvailability: "जल उपलब्धता",
  temperatureRange: "तापमान सीमा",
  region: "क्षेत्र",
  recommendCrop: "फसल सिफारिश पाएं",
  topRecommendations: "शीर्ष सिफारिशें",
  suitabilityScore: "उपयुक्तता स्कोर",
  whySuitable: "क्यों उपयुक्त है",
  farmingTips: "खेती के सुझाव",
  expectedYield: "अपेक्षित उपज",

  // Reports
  reportsTitle: "मेरी रिपोर्ट",
  diseaseHistory: "बीमारी स्कैन इतिहास",
  cropHistory: "फसल सिफारिश इतिहास",
  noScansYet: "अभी तक कोई स्कैन नहीं",
  noScansDesc: "अपने पौधों को स्कैन करने के लिए बीमारी जांच का उपयोग करें",
  noCropYet: "अभी तक कोई सिफारिश नहीं",
  noCropDesc: "शुरू करने के लिए फसल सिफारिश का उपयोग करें",
  totalScans: "कुल स्कैन",
  healthyCount: "स्वस्थ",
  diseaseCount: "बीमारियां मिलीं",

  // Profile
  profileTitle: "मेरी प्रोफाइल",
  farmerName: "किसान का नाम",
  village: "गांव / शहर",
  cropTypeField: "मुख्य फसल",
  phoneNumber: "फोन नंबर",
  notificationSettings: "सूचनाएं",
  saveProfile: "प्रोफाइल सहेजें",
  profileSaved: "प्रोफाइल सफलतापूर्वक सहेजी गई!",
  helpSupport: "सहायता",
  aboutApp: "प्रो फार्मर AI के बारे में",
  feedback: "फीडबैक भेजें",
  language: "ऐप भाषा",
  logout: "लॉगआउट",

  // About
  aboutTitle: "प्रो फार्मर AI के बारे में",
  aboutDesc:
    "प्रो फार्मर AI एक AI-संचालित स्मार्ट कृषि सहायता मंच है जो पौधे की बीमारी जांच, फसल सिफारिश और बुद्धिमान खेती सहायता के माध्यम से किसानों की मदद करता है।",
  visionTitle: "हमारा दृष्टिकोण",
  visionDesc:
    "हर किसान को बुद्धिमान तकनीक से सशक्त बनाना — भारत के ग्रामीण समुदायों तक विशेषज्ञ कृषि ज्ञान पहुंचाना।",
  impactTitle: "सामाजिक प्रभाव",
  impactDesc:
    "फसल नुकसान को 40% तक कम करना, उपज 25% बढ़ाना और 2027 तक 1 करोड़ किसानों को स्मार्ट AI टूल से जोड़ना।",
  futureTitle: "भविष्य की योजना",
  futureDesc:
    "स्थानीय भाषाओं में AI वॉयस असिस्टेंट, ड्रोन निगरानी, पशु स्वास्थ्य, सरकारी योजना नेविगेटर और रियल-टाइम बाजार इंटेलिजेंस।",

  // Common
  back: "वापस",
  close: "बंद करें",
  save: "सहेजें",
  cancel: "रद्द करें",
  loading: "लोड हो रहा है...",
  tryAgain: "पुनः प्रयास करें",
  viewAll: "सभी देखें",
  startNow: "अभी शुरू करें",
  goBack: "वापस जाएं",
};
