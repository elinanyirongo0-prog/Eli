import React from 'react';
import { motion } from 'motion/react';
import { Award, Download, Share2, ShieldCheck, Calendar, User, GraduationCap, ArrowLeft } from 'lucide-react';
import { Certificate } from '../types';

interface CertificateViewProps {
  certificate: Certificate;
  userName: string;
  onClose: () => void;
}

export const CertificateView: React.FC<CertificateViewProps> = ({ certificate, userName, onClose }) => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-[110] flex flex-col items-center p-4 bg-slate-900/80 backdrop-blur-md overflow-y-auto">
      <div className="min-h-full flex items-center justify-center w-full">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          className="relative w-full max-w-3xl bg-white rounded-[3rem] shadow-2xl overflow-hidden flex flex-col my-8"
        >
        {/* Header Actions */}
        <div className="p-6 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
          <button 
            onClick={onClose}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-slate-600 font-bold text-sm hover:bg-slate-100 transition-all"
          >
            <ArrowLeft className="w-4 h-4" /> Go Back
          </button>
          <div className="flex items-center gap-3">
            <button 
              onClick={handlePrint}
              className="px-6 py-2 bg-indigo-600 text-white rounded-xl font-bold text-sm flex items-center gap-2 hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100"
            >
              <Download className="w-4 h-4" /> Download Certificate
            </button>
          </div>
        </div>

        <div className="flex flex-col md:flex-row">
          {/* Certificate Content (Printable Area) */}
          <div id="certificate-print" className="flex-1 p-10 bg-[#fdfcf8] relative overflow-hidden border-8 border-double border-amber-200 m-4 rounded-[2rem]">
            {/* Decorative Elements */}
            <div className="absolute top-0 left-0 w-24 h-24 bg-amber-100/50 rounded-br-full -translate-x-12 -translate-y-12 border-8 border-amber-200" />
            <div className="absolute bottom-0 right-0 w-24 h-24 bg-amber-100/50 rounded-tl-full translate-x-12 translate-y-12 border-8 border-amber-200" />
            
            <div className="relative z-10 text-center space-y-6">
              <div className="space-y-4">
                <p className="text-[10px] font-black text-amber-600 uppercase tracking-[0.4em]">SilverCrete Institute of Technology</p>
                <div className="flex justify-center">
                  <div className="w-16 h-16 bg-amber-50 rounded-full flex items-center justify-center border-2 border-amber-200">
                    <GraduationCap className="w-8 h-8 text-amber-600" />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <h1 className="text-3xl font-serif font-bold text-slate-900 uppercase tracking-[0.2em]">Certificate of Achievement</h1>
                <div className="h-1 w-24 bg-amber-400 mx-auto" />
              </div>

              <p className="text-lg text-slate-600 font-serif italic">This is to certify that</p>

              <h2 className="text-4xl font-serif font-black text-indigo-900 underline decoration-amber-300 underline-offset-8">{userName}</h2>

              <p className="text-base text-slate-600 max-w-md mx-auto leading-relaxed">
                has successfully fulfilled the requirements and demonstrated exceptional proficiency in
              </p>

              <h3 className="text-2xl font-bold text-slate-800 uppercase tracking-wider">{certificate.title}</h3>

              <div className="pt-10 flex justify-between items-end px-8">
                <div className="text-center space-y-2">
                  <div className="w-32 h-px bg-slate-300" />
                  <p className="text-xs font-bold text-slate-900">Mr. A.A Nyirenda</p>
                  <p className="text-[8px] text-slate-400 uppercase tracking-widest">Lead ICT Lecturer</p>
                </div>

                <div className="relative">
                  <div className="w-20 h-20 border-4 border-amber-200 rounded-full flex items-center justify-center rotate-12 bg-white shadow-inner">
                    <div className="text-center">
                      <ShieldCheck className="w-6 h-6 text-amber-500 mx-auto" />
                      <p className="text-[6px] font-bold text-amber-600 uppercase">Verified</p>
                    </div>
                  </div>
                </div>

                <div className="text-center space-y-2">
                  <div className="w-32 h-px bg-slate-300" />
                  <p className="text-xs font-bold text-slate-900">{new Date(certificate.issuedAt).toLocaleDateString()}</p>
                  <p className="text-[8px] text-slate-400 uppercase tracking-widest">Date of Issue</p>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar Info (Hidden on Print) */}
          <div className="w-full md:w-64 bg-slate-50 p-8 flex flex-col gap-6 border-l border-slate-100 print:hidden">
            <div className="space-y-2">
              <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Certificate ID</h4>
              <p className="font-mono text-[10px] text-slate-600 bg-white p-3 rounded-xl border border-slate-200 break-all">{certificate.id}</p>
            </div>

            <div className="p-4 bg-indigo-50 rounded-2xl border border-indigo-100">
              <p className="text-xs text-indigo-700 leading-relaxed">
                This certificate is a permanent record of your achievement at SilverCrete Institute. You can download it as a PDF for your professional portfolio.
              </p>
            </div>

            <button 
              onClick={() => {
                const text = `I just earned my ${certificate.title} from SilverCrete Institute! 🎓`;
                const url = window.location.href;
                window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`);
              }}
              className="w-full py-3 bg-white text-slate-900 border border-slate-200 rounded-xl font-bold text-xs flex items-center justify-center gap-2 hover:bg-slate-50 transition-all"
            >
              <Share2 className="w-4 h-4" /> Share Achievement
            </button>
          </div>
        </div>
      </motion.div>
    </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @media print {
          body * { visibility: hidden; }
          #certificate-print, #certificate-print * { visibility: visible; }
          #certificate-print {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            height: 100%;
            margin: 0;
            padding: 2rem;
            border: 20px double #fde68a !important;
          }
        }
      `}} />
    </div>
  );
};
