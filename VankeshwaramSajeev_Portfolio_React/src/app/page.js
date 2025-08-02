
'use client';
import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { UploadCloud, Mail, Github, Linkedin, ArrowUp, Moon, Sun } from 'lucide-react';

export default function Page() {
  const [darkMode, setDarkMode] = useState(true);
  const resumeRef = useRef(null);

  const handleResumeUpload = (e) => {
    const file = e.target.files[0];
    if (file && file.type === 'application/pdf') {
      const url = URL.createObjectURL(file);
      window.open(url, '_blank');
    } else {
      alert('Please upload a valid PDF file.');
    }
  };

  return (
    <div className={`${darkMode ? 'bg-black text-white' : 'bg-white text-black'} transition-all duration-700 min-h-screen p-4`}>
      <div className="flex justify-end mb-4">
        <button onClick={() => setDarkMode(!darkMode)}>{darkMode ? <Sun /> : <Moon />}</button>
      </div>

      <motion.section className="text-center py-20" initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
        <h1 className="text-5xl font-bold mb-4">Vankeshwaram Sajeev</h1>
        <p className="text-xl mb-6">Aspiring Database Administrator | Tech Learner</p>
        <div className="text-cyan-400 mb-6">
          <p>“Managing Data, Empowering Decisions”</p>
          <p>“Future DBA in the Making”</p>
          <p>“Transforming Learning into Real Projects”</p>
        </div>
        <div className="space-x-4">
          <button className="bg-cyan-500 px-4 py-2 rounded" onClick={() => resumeRef.current.click()}><UploadCloud className="inline-block mr-2" />Upload Resume</button>
          <input type="file" accept="application/pdf" ref={resumeRef} className="hidden" onChange={handleResumeUpload} />
        </div>
      </motion.section>

      <section className="text-center py-10">
        <h2 className="text-3xl font-bold mb-4">Contact Me</h2>
        <p className="flex justify-center gap-2"><Mail /> vankeshwaramsajeev@gmail.com</p>
        <p className="flex justify-center gap-2"><Github /> github.com/SajeevVankeshwaram</p>
        <p className="flex justify-center gap-2"><Linkedin /> linkedin.com/in/sajeev-vankeshwaram</p>
        <p>📱 +91-7569433542</p>
      </section>

      <footer className="text-center mt-10 text-gray-500">
        <hr className="my-4 border-gray-700" />
        <p>&copy; 2025 Vankeshwaram Sajeev</p>
        <button className="mt-2"><ArrowUp className="inline-block" /> Back to Top</button>
      </footer>
    </div>
  );
}
