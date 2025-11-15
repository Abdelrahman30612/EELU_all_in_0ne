import React from 'react';

interface LevelSelectorProps {
  levels: string[];
  onSelectLevel: (level: string) => void;
}

const LevelSelector: React.FC<LevelSelectorProps> = ({ levels, onSelectLevel }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-200 transition-colors duration-300">
      <div className="text-center max-w-2xl mx-auto w-full">
        <h1 className="text-6xl sm:text-8xl font-bold text-cyan-600 dark:text-cyan-400 mb-2 tracking-wider">EELU</h1>
        <p className="text-2xl sm:text-3xl text-gray-700 dark:text-gray-300 mb-4">All in one</p>
        <p className="text-lg text-gray-500 dark:text-gray-400 mb-8">الرجاء اختيار المستوى الدراسي للبدء</p>
        
        <div className="mb-12 flex flex-col sm:flex-row justify-center gap-4 w-full max-w-md mx-auto">
          <a
            href="https://sis.eelu.edu.eg/static/index.html"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center gap-2 bg-cyan-600 hover:bg-cyan-500 text-white font-semibold py-3 px-4 rounded-lg transition-all duration-300 text-lg transform hover:scale-105 shadow-md"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            <span>بوابة الطالب (SIS)</span>
          </a>
          <a
            href="https://www.eelu.edu.eg/"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center gap-2 bg-gray-600 hover:bg-gray-700 dark:bg-gray-700 dark:hover:bg-gray-600 text-white font-semibold py-3 px-4 rounded-lg transition-all duration-300 text-lg transform hover:scale-105 shadow-md"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0v-4m0 4h5m0 0v-4m0 4H3m3-4h5m0 0V7h4v10m-4-2h4m-4-2V7" />
            </svg>
            <span>موقع الجامعة (EELU)</span>
          </a>
        </div>
        
        {levels.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {levels.map((level, index) => (
              <button
                key={level}
                onClick={() => onSelectLevel(level)}
                className="bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200 text-2xl font-bold py-10 px-6 rounded-lg shadow-lg border-2 border-gray-200 dark:border-gray-700 hover:border-cyan-500 dark:hover:border-cyan-500 hover:bg-gray-50 dark:hover:bg-gray-700 hover:scale-105 transform transition-all duration-300 ease-in-out focus:outline-none focus:ring-4 focus:ring-cyan-500/50 card-fade-in"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                {level}
              </button>
            ))}
          </div>
        ) : (
          <p className="text-lg text-yellow-500 dark:text-yellow-400">لا توجد مستويات متاحة. يرجى التأكد من إعداد ملف Google Sheet بشكل صحيح.</p>
        )}
      </div>
    </div>
  );
};

export default LevelSelector;