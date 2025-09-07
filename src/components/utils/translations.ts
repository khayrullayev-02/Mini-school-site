export interface Translations {
  // Navigation
  dashboard: string;
  schedule: string;
  attendance: string;
  students: string;
  messages: string;
  reports: string;
  settings: string;
  profile: string;
  logout: string;

  // Auth
  login: string;
  register: string;
  email: string;
  password: string;
  name: string;
  phone: string;
  role: string;
  teacher: string;
  student: string;
  director: string;
  uploadPhoto: string;
  dragDropPhoto: string;

  // Dashboard
  welcome: string;
  todaySchedule: string;
  attendanceStats: string;
  totalStudents: string;
  presentToday: string;
  absentToday: string;
  totalClasses: string;

  // Schedule
  weeklyView: string;
  dailyView: string;
  date: string;
  subject: string;
  startTime: string;
  endTime: string;
  status: string;
  confirmed: string;
  pending: string;
  rejected: string;
  confirm: string;
  cancel: string;
  addClass: string;

  // Attendance
  selectClass: string;
  selectSubject: string;
  present: string;
  absent: string;
  attendanceRate: string;
  weeklyAttendance: string;

  // Messages
  sendMessage: string;
  quickActions: string;
  checkKundalik: string;

  // Reports
  exportPDF: string;
  exportExcel: string;
  attendanceReport: string;
  overallAttendance: string;
  missedClasses: string;

  // Settings
  darkMode: string;
  lightMode: string;
  language: string;
  changePassword: string;
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
  save: string;

  // General
  loading: string;
  error: string;
  success: string;
  close: string;
  submit: string;
  update: string;
  delete: string;
  edit: string;
  view: string;
  search: string;
  filter: string;
  all: string;
  yes: string;
  no: string;
}

export const translations: Record<'uz' | 'ru' | 'en', Translations> = {
  uz: {
    // Navigation
    dashboard: "Bosh sahifa",
    schedule: "Dars jadvali",
    attendance: "Davomat",
    students: "O'quvchilar",
    messages: "Xabarlar",
    reports: "Hisobotlar",
    settings: "Sozlamalar",
    profile: "Profil",
    logout: "Chiqish",

    // Auth
    login: "Kirish",
    register: "Ro'yxatdan o'tish",
    email: "Email",
    password: "Parol",
    name: "Ism familiya",
    phone: "Telefon",
    role: "Rol",
    teacher: "O'qituvchi",
    student: "O'quvchi",
    director: "Direktor",
    uploadPhoto: "Rasm yuklash",
    dragDropPhoto: "Rasmni shu yerga tashlang",

    // Dashboard
    welcome: "Xush kelibsiz",
    todaySchedule: "Bugungi darslar",
    attendanceStats: "Davomat statistikasi",
    totalStudents: "Jami o'quvchilar",
    presentToday: "Bugun kelganlar",
    absentToday: "Bugun kelmaganlar",
    totalClasses: "Jami darslar",

    // Schedule
    weeklyView: "Haftalik ko'rinish",
    dailyView: "Kunlik ko'rinish",
    date: "Sana",
    subject: "Fan",
    startTime: "Boshlanish vaqti",
    endTime: "Tugash vaqti",
    status: "Holat",
    confirmed: "Tasdiqlangan",
    pending: "Kutilmoqda",
    rejected: "Rad etilgan",
    confirm: "Tasdiqlash",
    cancel: "Bekor qilish",
    addClass: "Dars qo'shish",

    // Attendance
    selectClass: "Sinf tanlang",
    selectSubject: "Fan tanlang",
    present: "Kelgan",
    absent: "Kelmagan",
    attendanceRate: "Qatnashuv foizi",
    weeklyAttendance: "Haftalik qatnashuv",

    // Messages
    sendMessage: "Xabar yuborish",
    quickActions: "Tezkor amallar",
    checkKundalik: "Kundalik.com ga kiring",

    // Reports
    exportPDF: "PDF yuklab olish",
    exportExcel: "Excel yuklab olish",
    attendanceReport: "Davomat hisoboti",
    overallAttendance: "Umumiy qatnashuv",
    missedClasses: "Qoldirilgan darslar",

    // Settings
    darkMode: "Tungi rejim",
    lightMode: "Kunduzgi rejim",
    language: "Til",
    changePassword: "Parolni o'zgartirish",
    currentPassword: "Joriy parol",
    newPassword: "Yangi parol",
    confirmPassword: "Parolni tasdiqlash",
    save: "Saqlash",

    // General
    loading: "Yuklanmoqda...",
    error: "Xatolik",
    success: "Muvaffaqiyat",
    close: "Yopish",
    submit: "Yuborish",
    update: "Yangilash",
    delete: "O'chirish",
    edit: "Tahrirlash",
    view: "Ko'rish",
    search: "Qidirish",
    filter: "Filtr",
    all: "Barchasi",
    yes: "Ha",
    no: "Yo'q"
  },
  ru: {
    // Navigation
    dashboard: "Главная",
    schedule: "Расписание",
    attendance: "Посещаемость",
    students: "Ученики",
    messages: "Сообщения",
    reports: "Отчеты",
    settings: "Настройки",
    profile: "Профиль",
    logout: "Выход",

    // Auth
    login: "Войти",
    register: "Регистрация",
    email: "Email",
    password: "Пароль",
    name: "Имя фамилия",
    phone: "Телефон",
    role: "Роль",
    teacher: "Учитель",
    student: "Ученик",
    director: "Директор",
    uploadPhoto: "Загрузить фото",
    dragDropPhoto: "Перетащите фото сюда",

    // Dashboard
    welcome: "Добро пожаловать",
    todaySchedule: "Сегодняшние уроки",
    attendanceStats: "Статистика посещаемости",
    totalStudents: "Всего учеников",
    presentToday: "Присутствуют сегодня",
    absentToday: "Отсутствуют сегодня",
    totalClasses: "Всего уроков",

    // Schedule
    weeklyView: "Недельный вид",
    dailyView: "Дневной вид",
    date: "Дата",
    subject: "Предмет",
    startTime: "Время начала",
    endTime: "Время окончания",
    status: "Статус",
    confirmed: "Подтверждено",
    pending: "Ожидание",
    rejected: "Отклонено",
    confirm: "Подтвердить",
    cancel: "Отменить",
    addClass: "Добавить урок",

    // Attendance
    selectClass: "Выберите класс",
    selectSubject: "Выберите предмет",
    present: "Присутствует",
    absent: "Отсутствует",
    attendanceRate: "Процент посещаемости",
    weeklyAttendance: "Недельная посещаемость",

    // Messages
    sendMessage: "Отправить сообщение",
    quickActions: "Быстрые действия",
    checkKundalik: "Войти в Kundalik.com",

    // Reports
    exportPDF: "Скачать PDF",
    exportExcel: "Скачать Excel",
    attendanceReport: "Отчет посещаемости",
    overallAttendance: "Общая посещаемость",
    missedClasses: "Пропущенные уроки",

    // Settings
    darkMode: "Темная тема",
    lightMode: "Светлая тема",
    language: "Язык",
    changePassword: "Сменить пароль",
    currentPassword: "Текущий пароль",
    newPassword: "Новый пароль",
    confirmPassword: "Подтвердить пароль",
    save: "Сохранить",

    // General
    loading: "Загрузка...",
    error: "Ошибка",
    success: "Успех",
    close: "Закрыть",
    submit: "Отправить",
    update: "Обновить",
    delete: "Удалить",
    edit: "Редактировать",
    view: "Просмотр",
    search: "Поиск",
    filter: "Фильтр",
    all: "Все",
    yes: "Да",
    no: "Нет"
  },
  en: {
    // Navigation
    dashboard: "Dashboard",
    schedule: "Schedule",
    attendance: "Attendance",
    students: "Students",
    messages: "Messages",
    reports: "Reports",
    settings: "Settings",
    profile: "Profile",
    logout: "Logout",

    // Auth
    login: "Login",
    register: "Register",
    email: "Email",
    password: "Password",
    name: "Full Name",
    phone: "Phone",
    role: "Role",
    teacher: "Teacher",
    student: "Student",
    director: "Director",
    uploadPhoto: "Upload Photo",
    dragDropPhoto: "Drag and drop photo here",

    // Dashboard
    welcome: "Welcome",
    todaySchedule: "Today's Classes",
    attendanceStats: "Attendance Statistics",
    totalStudents: "Total Students",
    presentToday: "Present Today",
    absentToday: "Absent Today",
    totalClasses: "Total Classes",

    // Schedule
    weeklyView: "Weekly View",
    dailyView: "Daily View",
    date: "Date",
    subject: "Subject",
    startTime: "Start Time",
    endTime: "End Time",
    status: "Status",
    confirmed: "Confirmed",
    pending: "Pending",
    rejected: "Rejected",
    confirm: "Confirm",
    cancel: "Cancel",
    addClass: "Add Class",

    // Attendance
    selectClass: "Select Class",
    selectSubject: "Select Subject",
    present: "Present",
    absent: "Absent",
    attendanceRate: "Attendance Rate",
    weeklyAttendance: "Weekly Attendance",

    // Messages
    sendMessage: "Send Message",
    quickActions: "Quick Actions",
    checkKundalik: "Login to Kundalik.com",

    // Reports
    exportPDF: "Export PDF",
    exportExcel: "Export Excel",
    attendanceReport: "Attendance Report",
    overallAttendance: "Overall Attendance",
    missedClasses: "Missed Classes",

    // Settings
    darkMode: "Dark Mode",
    lightMode: "Light Mode",
    language: "Language",
    changePassword: "Change Password",
    currentPassword: "Current Password",
    newPassword: "New Password",
    confirmPassword: "Confirm Password",
    save: "Save",

    // General
    loading: "Loading...",
    error: "Error",
    success: "Success",
    close: "Close",
    submit: "Submit",
    update: "Update",
    delete: "Delete",
    edit: "Edit",
    view: "View",
    search: "Search",
    filter: "Filter",
    all: "All",
    yes: "Yes",
    no: "No"
  }
};

export const useTranslation = (language: 'uz' | 'ru' | 'en') => {
  return translations[language];
};