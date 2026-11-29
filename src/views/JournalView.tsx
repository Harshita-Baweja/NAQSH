import React from 'react';
import { useAtelier } from '../context/AtelierContext';

export const JournalView: React.FC = () => {
  const { setActiveTab } = useAtelier();

  const articles = [
    {
      issue: 'Dispatch 04',
      date: 'September 2025',
      title: 'The 14-Day Riverbed Cycle of Desert Block Printing',
      readTime: '6 min read',
      cluster: 'Dhamadka, Kutch',
      snippet: 'In Dhamadka, raw cotton is immersed in flowing riverbeds, treated with harda seeds, and stamped with carved teak blocks before baking under the open sky of the Thar desert.',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA279oTlFCoYh2KKbn4kL-ifzfdWDxQzuhw9CO1kpqoiqCBfQHsRF1QLOaE7qCI0eyMcHlMeEN8sZtXD0pFTShZnEZjHdkN-Stqk8CbEL7o9x_4hfDrDQN3S2qToYElZkpyGPFtF7hiVCdwveLXm6n724gZUAZvw5_FeCnmnu7lYjwWreOGSddS9DfQWP01sBnsuejqR0ealX9qmG3pX6WrHQmbHHsu-RBxIbqimaQTTzdl2KRrd18f1g'
    },
    {
      issue: 'Dispatch 03',
      date: 'August 2025',
      title: 'Preserving the Translucent Warp: Inside the Chanderi Guild',
      readTime: '8 min read',
      cluster: 'Chanderi, MP',
      snippet: 'How three hereditary families are rescuing the endangered 300-count cotton gossamer weave by training young master apprentices in traditional pit-loom choreography.',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA-LTkx_zCSJEGHEHJOw8dzkwJkwEUDZ7_yyHhBFLLjwM55vshow8duSPlIhpI5MOpVwoz277mDRT5N5GqJfc9jdLF7jVfVY8UBPsrt6Kqp7X7ig6AxOa6jOaTED37Fqq1HEGnw6mCQ4VLGv5Zr5IdXmc-CPvgKpp4aQ3HyCKRdOooJWR86sqMsQVxEK02Huml0GFc3TazMQ1wPX3YSudMwPrTDjNEBYRiDYDeRXcMmi3TD5X8y-nLmCw'
    }
  ];

  return (
    <div className="flex flex-col w-full pb-24 max-w-4xl mx-auto px-4 md:px-8 pt-6">
      <div className="text-left mb-8 pb-4 border-b border-[#e5e2dd]">
        <span className="font-sans text-[11px] uppercase tracking-[0.24em] text-[#944924] font-semibold">
          The Atelier Continuum
        </span>
        <h1 className="font-display text-[32px] md:text-[44px] text-[#1c1c19] mt-1 mb-2">
          Archival Craft Journal
        </h1>
        <p className="font-sans text-[14px] text-[#4b4640] max-w-xl leading-relaxed">
          Essays, oral histories, and technical studies documenting our ancestral weaving clusters across India.
        </p>
      </div>

      <div className="flex flex-col gap-10">
        {articles.map((art, idx) => (
          <article key={idx} className="flex flex-col md:flex-row gap-6 bg-white p-6 border border-[#e5e2dd] shadow-sm">
            <div className="w-full md:w-2/5 aspect-[4/3] overflow-hidden bg-[#e5e2dd]">
              <img src={art.image} alt={art.title} className="w-full h-full object-cover" />
            </div>
            <div className="w-full md:w-3/5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-[11px] font-sans text-[#7c766f] uppercase tracking-wider mb-2">
                  <span>{art.issue} • {art.cluster}</span>
                  <span>{art.readTime}</span>
                </div>
                <h2 className="font-display text-[22px] text-[#1c1c19] mb-3 leading-snug">
                  {art.title}
                </h2>
                <p className="font-sans text-[13px] text-[#4b4640] leading-relaxed mb-4">
                  {art.snippet}
                </p>
              </div>
              <div className="flex justify-between items-center pt-3 border-t border-[#ebe8e3]">
                <span className="font-sans text-[11px] text-[#7c766f]">{art.date}</span>
                <button 
                  onClick={() => setActiveTab('collections')}
                  className="font-sans text-[11px] text-[#944924] uppercase tracking-widest font-semibold hover:text-[#1c1c19] flex items-center gap-1"
                >
                  <span>Explore Cluster Silhouettes</span>
                  <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
