import { createContext, useContext, useState } from 'react';

const LanguageContext = createContext();

const translations = {
  en: {
    workspace: 'Workspace',
    home: 'Home',
    myNotes: 'My Notes',
    archive: 'Archive',
    search: 'Search your notes...',
    personalSpace: 'YOUR PERSONAL SPACE',
    goodAfternoon: 'Good afternoon!',
    whatsOnMind: "What's on your mind today?",
    newNote: 'New note',
    totalNotes: 'Total notes',
    archived: 'Archived',
    recentNotes: 'Recent notes',
    myNotesTitle: 'My notes',
    myNotesDescription: 'Your thoughts, ideas, and little reminders.',
    viewAll: 'View all',
    collection: 'YOUR COLLECTION',
    allThoughts: "All the thoughts and ideas you've saved.",
    noNotes: 'No notes yet',
    loadingNotes: "We're bringing your notes back.",
    noNotesFound: 'No notes found',
    createNote: 'Create a note',
    quietCorner: 'QUIET CORNER',
    archivedNotes: 'Archived notes',
    archivedDescription: "Notes you've tucked away for later.",
    noArchived: 'No archived notes',
    backToNotes: 'Back to notes',
    searchNotFound: "We couldn't find anything matching",
    somethingWrong: 'Something went wrong',
  },

  id: {
    workspace: 'Ruang Kerja',
    home: 'Beranda',
    myNotes: 'Catatan Saya',
    archive: 'Arsip',
    search: 'Cari catatanmu...',
    personalSpace: 'RUANG PRIBADIMU',
    goodAfternoon: 'Selamat siang!',
    whatsOnMind: 'Apa yang sedang kamu pikirkan?',
    newNote: 'Catatan baru',
    totalNotes: 'Total catatan',
    archived: 'Diarsipkan',
    recentNotes: 'Catatan terbaru',
    myNotesTitle: 'Catatan saya',
    myNotesDescription: 'Semua pikiran, ide, dan pengingat yang kamu simpan.',
    viewAll: 'Lihat semua',
    collection: 'KOLEKSIMU',
    allThoughts: 'Semua pikiran dan ide yang telah kamu simpan.',
    noNotes: 'Belum ada catatan',
    loadingNotes: 'Sedang mengambil kembali catatanmu.',
    noNotesFound: 'Catatan tidak ditemukan',
    createNote: 'Buat catatan',
    quietCorner: 'SUDUT TENANG',
    archivedNotes: 'Catatan yang diarsipkan',
    archivedDescription: 'Catatan yang kamu simpan untuk nanti.',
    noArchived: 'Belum ada catatan yang diarsipkan',
    backToNotes: 'Kembali ke catatan',
    searchNotFound: 'Kami tidak menemukan hasil untuk',
    somethingWrong: 'Terjadi kesalahan',
  },
};

function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(
    localStorage.getItem('language') || 'en'
  );

  const toggleLanguage = () => {
    const newLanguage = language === 'en' ? 'id' : 'en';

    setLanguage(newLanguage);
    localStorage.setItem('language', newLanguage);
  };

  const t = (key) => translations[language][key] || key;

  return (
    <LanguageContext.Provider
      value={{
        language,
        toggleLanguage,
        t,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

function useLanguage() {
  return useContext(LanguageContext);
}

export { LanguageProvider, useLanguage };