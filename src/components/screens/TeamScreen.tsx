import React, { useState } from 'react';
import { EXECOM_MEMBERS } from '../../data/mockData';
import { ChevronDown, Linkedin, Mail } from 'lucide-react';
import { useSiteImages } from '../../context/ImageContext';

const PREVIOUS_EXECOM_MEMBERS = [
  { name: 'Hayfaa Zeinab', role: 'CEO IEDC/IIC', avatar: '/Execom/prev/1.png' },
  { name: 'Mohammed Refaan M', role: 'COO IEDC/IIC', avatar: '/Execom/prev/2.png' },
  { name: 'Navaneeth Suresh', role: 'TBI Coordinator', avatar: '/Execom/prev/3.png' },
  { name: 'Aswin P', role: 'CTO IEDC', avatar: '/Execom/prev/4.png' },
  { name: 'Sayooj C', role: 'CTO IIC', avatar: '/Execom/prev/5.png' },
  { name: 'Sebin Varghese', role: 'CMO IEDC', avatar: '/Execom/prev/6.png' },
  { name: 'Jaseel V P', role: 'CMO IIC', avatar: '/Execom/prev/7.png' },
  { name: 'Fathima Fadwah', role: 'CCO IEDC/IIC · Media', avatar: '/Execom/prev/8.png' },
  { name: 'Binita S Udayan', role: 'Women Lead IEDC/IIC', avatar: '/Execom/prev/9.png' },
  { name: 'Aswin V Santhosh', role: 'IPR/Research', avatar: '/Execom/prev/10.png' },
  { name: 'Shanil Moidheen P K', role: 'Fin Club/YIP', avatar: '/Execom/prev/11.png' },
  { name: 'Ajay Krishna', role: 'Ed Club', avatar: '/Execom/prev/12.png' },
  { name: 'Ayisha Hafeeza V P', role: 'Documentation Head-IEDC', avatar: '/Execom/prev/13.png' },
  { name: 'Bhavya Rajeev', role: 'Documentation Head-IIC', avatar: '/Execom/prev/14.png' },
  { name: 'Vaishnav S L', role: 'Web Master', avatar: '/Execom/prev/15.png' },
];

export const TeamScreen: React.FC = () => {
  const [showPreviousExecom, setShowPreviousExecom] = useState(false);
  const { images } = useSiteImages();

  const membersList = EXECOM_MEMBERS.map((mbr) => {
    const ctxImage = images.execom.find(e => e.id === mbr.id)?.avatar;
    const avatar = (ctxImage && !ctxImage.includes('unsplash')) ? ctxImage : mbr.avatar;
    return {
      ...mbr,
      avatar
    };
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-12 space-y-12 animate-in fade-in duration-300">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs font-bold uppercase tracking-widest text-[#6750a4] bg-[#e1d4fd] px-3.5 py-1 rounded-full">
          LEADERSHIP COMMITTEE
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-[#1d1b20] tracking-tight">
          Executive Committee (Execom)
        </h1>
        <p className="text-base sm:text-lg text-[#494551]">
          The dedicated student leads driving VIBE's innovation programs, hackathons, and founder support at GEC Kozhikode.
        </p>
      </div>

      {/* Grid of Team Members */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {membersList.map((member) => (
          <div
            key={member.id}
            className="bg-white rounded-[32px] p-6 border border-[#cbc4d2]/35 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col items-center text-center space-y-4 group"
          >
            <div className="w-28 h-28 rounded-full p-1 bg-gradient-to-tr from-[#4f378a] to-[#7f52ff] group-hover:scale-105 transition-transform">
              <img
                src={member.avatar}
                alt={member.name}
                className="w-full h-full object-cover rounded-full border-2 border-white"
              />
            </div>

            <div>
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#6750a4] bg-[#e1d4fd] px-3 py-1 rounded-full">
                {member.role}
              </span>
              <h3 className="text-xl font-bold text-[#1d1b20] mt-2">{member.name}</h3>
              {member.department && <p className="text-xs text-[#7a7582] font-medium">{member.department}</p>}
              {(member.branch || member.year) && (
                <p className="text-[11px] text-[#7a7582]">
                  {member.branch} {member.year ? `(${member.year})` : ''}
                </p>
              )}
            </div>

            <p className="text-xs text-[#494551] leading-relaxed line-clamp-3 bg-[#f8f2fa] p-3 rounded-2xl w-full">
              "{member.bio}"
            </p>

            <div className="flex items-center gap-2 pt-2">
              {member.email && (
                <a
                  href={`mailto:${member.email}`}
                  className="p-2 bg-[#f8f2fa] hover:bg-[#e1d4fd] text-[#1d1b20] rounded-full transition-colors"
                  title="Send Email"
                >
                  <Mail className="w-4 h-4 text-[#4f378a]" />
                </a>
              )}
              {member.linkedin && (
                <a
                  href={member.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 bg-[#4f378a] text-white hover:bg-[#3d2a6c] rounded-full transition-colors"
                  title="LinkedIn Profile"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>
        ))}
      </div>

      <section className="space-y-8">
        <button
          type="button"
          onClick={() => setShowPreviousExecom((show) => !show)}
          aria-expanded={showPreviousExecom}
          aria-controls="previous-execom"
          className="mx-auto flex items-center gap-2 rounded-full border border-[#cbc4d2]/50 bg-white px-6 py-3 text-sm font-bold text-[#4f378a] shadow-sm transition-colors hover:bg-[#f8f2fa]"
        >
          Previous year Execom (2025–2026)
          <ChevronDown className={`h-4 w-4 transition-transform ${showPreviousExecom ? 'rotate-180' : ''}`} />
        </button>

        {showPreviousExecom && (
          <div id="previous-execom" className="space-y-6 animate-in fade-in duration-300">
            <div className="text-center">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1d1b20]">
                Previous Executive Committee
              </h2>
              <p className="mt-2 text-sm text-[#494551]">VIBE GEC Kozhikode · 2025–2026</p>
            </div>

            <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 sm:gap-8 lg:grid-cols-4">
              {PREVIOUS_EXECOM_MEMBERS.map((member) => (
                <article
                  key={member.avatar}
                  className="flex flex-col items-center space-y-4 rounded-[32px] border border-[#cbc4d2]/35 bg-white p-5 text-center shadow-sm transition-shadow hover:shadow-xl sm:p-6"
                >
                  <div className="h-28 w-28 overflow-hidden rounded-full bg-gradient-to-tr from-[#4f378a] to-[#7f52ff] p-1">
                    <div className="h-full w-full overflow-hidden rounded-full border-2 border-white">
                      <img
                        src={member.avatar}
                        alt={member.name}
                        className="h-full w-full origin-top scale-[1.5] object-cover object-top"
                      />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#1d1b20] sm:text-lg">{member.name}</h3>
                    <p className="mt-2 inline-block rounded-full bg-[#e1d4fd] px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#6750a4] sm:text-xs">
                      {member.role}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
