import { createContext, useContext, useState, ReactNode, useEffect } from "react";

type Lang = "en" | "ar";

const translations = {
  en: {
    // Sidebar
    healthcarePortal: "Healthcare Portal",
    mainMenu: "Main Menu",
    dashboard: "Dashboard",
    appointments: "Appointments",
    medicalRecords: "Records",
    doctorProfile: "Profile",
    searchPatientNav: "Search",
    surgeriesNav: "Surgeries",

    // Header
    language: "English",
    searchPatients: "Search patients…",

    // Dashboard
    drName: "Dr. John Doe",
    cardiologist: "Cardiologist",
    todaysAppointments: "Today's Appointments",
    patient: "Patient",
    status: "Status",

    // Appointments
    manageAppointments: "Manage and view all patient appointments",
    upcoming: "Upcoming",
    past: "Past",
    upcomingAppointments: "Upcoming Appointments",
    pastAppointments: "Past Appointments",
    searchPatient: "Search patient...",
    date: "Date",
    type: "Type",
    id: "ID",

    // Statuses
    waiting: "Waiting",
    completed: "Completed",
    cancelled: "Cancelled",
    scheduled: "Scheduled",

    // Medical Records
    generalDocuments: "General Documents / Medical Records",
    patientRecords: "Patient Records",
    searchPatientRecord: "Search patient…",
    diagnosis: "Diagnosis",
    treatment: "Treatment",
    action: "Action",
    view: "View",
    addRecord: "Add Record",

    // New Medical Record
    newMedicalRecord: "New Medical Record",
    fillDetails: "Fill in the details to create a new medical record",
    backToMedicalRecords: "Back to Medical Records",
    referenceIds: "Reference IDs",
    patientId: "Patient ID",
    doctorId: "Doctor ID",
    appointmentId: "Appointment ID",
    searchPatientId: "Search patient ID…",
    searchDoctorId: "Search doctor ID…",
    searchAppointmentId: "Search appointment ID…",
    medicalInformation: "Medical Information",
    chiefComplaint: "Chief Complaint",
    clinicalNotes: "Clinical Notes",
    describeComplaint: "Describe the patient's chief complaint…",
    enterDiagnosis: "Enter diagnosis…",
    addClinicalNotes: "Add clinical notes and observations…",
    describeTreatment: "Describe treatment plan…",
    attachments: "Attachments",
    prescription: "Prescription",
    radiology: "Radiology",
    noFileChosen: "No file chosen",
    chooseFile: "Choose File",
    cancel: "Cancel",

    // Doctor Profile
    editProfile: "Edit Profile",
    saveProfile: "Save Profile",
    medicalLicense: "Medical License",
    contact: "Contact",
    affiliatedHospital: "Affiliated Hospital",
    about: "About",
    cardiology: "Cardiology",

    // Not Found
    notFound: "404",
    pageNotFound: "Oops! Page not found",
    returnHome: "Return to Home",

    // Search Patient Page
    searchPatientPage: "Search Patient",
    medicalHistoryTab: "Medical History",
    surgeryTab: "Surgery",
    enterPatientId: "Enter National ID",
    searchBtn: "Search",
    patientNotFound: "Patient not found. Please check the ID.",
    idTooShort: "The National ID must be exactly 14 digits. You entered fewer digits.",
    idTooLong: "The National ID must be exactly 14 digits. You entered more digits.",
    idInvalid: "The National ID must contain only numbers.",
    bloodType: "Blood Type",
    age: "Age",
    weight: "Weight",
    height: "Height",
    bmi: "BMI",
    years: "years",
    kg: "kg",
    cm: "cm",
    chronicDiseases: "Chronic Diseases",
    allergiesLabel: "Allergies",
    doctor: "Doctor",
    surgicalHistory: "Surgical History",
    operationName: "Operation Name",

    // Surgeries Page
    surgeriesPage: "Surgeries",
    patientName: "Patient Name",
    surgeriesLabel: "Surgeries",
    edit: "Edit",
    surgeryData: "Surgery Date:",
    surgeryNotes: "Surgery Notes",
    addSurgery: "+ Add Surgery",
    editSurgery: "Edit Surgery",
    surgeryType: "Surgery Type",
    surgeryTypePlaceholder: "Type of surgery",
    surgeryDate: "Surgery Date",
    notes: "Notes",
    notesPlaceholder: "Enter any relevant notes",
    add: "Add",
  },
  ar: {
    // Sidebar
    healthcarePortal: "بوابة الرعاية الصحية",
    mainMenu: "القائمة الرئيسية",
    dashboard: "لوحة التحكم",
    appointments: "المواعيد",
    medicalRecords: "السجلات",
    doctorProfile: "الملف الشخصي",
    searchPatientNav: "بحث",
    surgeriesNav: "العمليات",

    // Header
    language: "العربية",
    searchPatients: "بحث عن مريض…",

    // Dashboard
    drName: "د. جون دو",
    cardiologist: "طبيب قلب",
    todaysAppointments: "مواعيد اليوم",
    patient: "المريض",
    status: "الحالة",

    // Appointments
    manageAppointments: "إدارة وعرض جميع مواعيد المرضى",
    upcoming: "القادمة",
    past: "السابقة",
    upcomingAppointments: "المواعيد القادمة",
    pastAppointments: "المواعيد السابقة",
    searchPatient: "بحث عن مريض...",
    date: "التاريخ",
    type: "النوع",
    id: "المعرف",

    // Statuses
    waiting: "في الانتظار",
    completed: "مكتمل",
    cancelled: "ملغي",
    scheduled: "مجدول",

    // Medical Records
    generalDocuments: "المستندات العامة / السجلات الطبية",
    patientRecords: "سجلات المرضى",
    searchPatientRecord: "بحث عن مريض…",
    diagnosis: "التشخيص",
    treatment: "العلاج",
    action: "إجراء",
    view: "عرض",
    addRecord: "إضافة سجل",

    // New Medical Record
    newMedicalRecord: "سجل طبي جديد",
    fillDetails: "املأ التفاصيل لإنشاء سجل طبي جديد",
    backToMedicalRecords: "العودة للسجلات الطبية",
    referenceIds: "المعرفات المرجعية",
    patientId: "معرف المريض",
    doctorId: "معرف الطبيب",
    appointmentId: "معرف الموعد",
    searchPatientId: "بحث عن معرف المريض…",
    searchDoctorId: "بحث عن معرف الطبيب…",
    searchAppointmentId: "بحث عن معرف الموعد…",
    medicalInformation: "المعلومات الطبية",
    chiefComplaint: "الشكوى الرئيسية",
    clinicalNotes: "الملاحظات السريرية",
    describeComplaint: "وصف الشكوى الرئيسية للمريض…",
    enterDiagnosis: "أدخل التشخيص…",
    addClinicalNotes: "أضف الملاحظات والملاحظات السريرية…",
    describeTreatment: "وصف خطة العلاج…",
    attachments: "المرفقات",
    prescription: "الوصفة الطبية",
    radiology: "الأشعة",
    noFileChosen: "لم يتم اختيار ملف",
    chooseFile: "اختر ملف",
    cancel: "إلغاء",

    // Doctor Profile
    editProfile: "تعديل الملف",
    saveProfile: "حفظ الملف",
    medicalLicense: "الترخيص الطبي",
    contact: "التواصل",
    affiliatedHospital: "المستشفى التابع",
    about: "نبذة",
    cardiology: "أمراض القلب",

    // Not Found
    notFound: "404",
    pageNotFound: "عذراً! الصفحة غير موجودة",
    returnHome: "العودة للرئيسية",

    // Search Patient Page
    searchPatientPage: "بحث عن مريض",
    medicalHistoryTab: "التاريخ الطبي",
    surgeryTab: "الجراحة",
    enterPatientId: "أدخل الرقم القومي",
    searchBtn: "بحث",
    patientNotFound: "المريض غير موجود. يرجى التحقق من المعرف.",
    idTooShort: "الرقم القومي يجب أن يكون 14 رقماً بالضبط. أدخلت أرقاماً أقل.",
    idTooLong: "الرقم القومي يجب أن يكون 14 رقماً بالضبط. أدخلت أرقاماً أكثر.",
    idInvalid: "الرقم القومي يجب أن يحتوي على أرقام فقط.",
    bloodType: "فصيلة الدم",
    age: "العمر",
    weight: "الوزن",
    height: "الطول",
    bmi: "مؤشر كتلة الجسم",
    years: "سنة",
    kg: "كجم",
    cm: "سم",
    chronicDiseases: "الأمراض المزمنة",
    allergiesLabel: "الحساسية",
    doctor: "الطبيب",
    surgicalHistory: "التاريخ الجراحي",
    operationName: "اسم العملية",

    // Surgeries Page
    surgeriesPage: "العمليات الجراحية",
    patientName: "اسم المريض",
    surgeriesLabel: "العمليات",
    edit: "تعديل",
    surgeryData: "تاريخ العملية:",
    surgeryNotes: "ملاحظات العملية",
    addSurgery: "+ إضافة عملية",
    editSurgery: "تعديل العملية",
    surgeryType: "نوع العملية",
    surgeryTypePlaceholder: "نوع العملية الجراحية",
    surgeryDate: "تاريخ العملية",
    notes: "ملاحظات",
    notesPlaceholder: "أدخل أي ملاحظات ذات صلة",
    add: "إضافة",
  },
};

type Translations = typeof translations.en;

interface LanguageContextType {
  lang: Lang;
  t: Translations;
  toggleLang: () => void;
}

const LanguageContext = createContext<LanguageContextType>({
  lang: "en",
  t: translations.en,
  toggleLang: () => {},
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");

  const toggleLang = () => {
    setLang((prev) => (prev === "en" ? "ar" : "en"));
  };

  useEffect(() => {
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, t: translations[lang], toggleLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => useContext(LanguageContext);
