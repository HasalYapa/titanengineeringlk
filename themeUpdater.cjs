const fs = require('fs');
const path = require('path');

const directoryPath = path.join(__dirname, 'src/components');

function replaceInFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');

  // Colors Replacement
  content = content.replace(/orange-/g, 'teal-');
  content = content.replace(/#0A1128/g, '#041212');
  content = content.replace(/#070D1D/g, '#020B0B');
  content = content.replace(/#020512/g, '#010606');
  content = content.replace(/blue-/g, 'cyan-');
  content = content.replace(/#f97316/g, '#14b8a6');
  
  // Custom Tailwind opacity parsing might be an issue but we didn't touch those.

  // Header Logo Replacement
  const origHeaderLogo = `<div className="relative w-8 h-8 bg-teal-500 rounded-none rotate-45 flex items-center justify-center transition-transform group-hover:rotate-90 duration-550 ease-out">
            <div className="w-4 h-4 border-2 border-white -rotate-45" />
          </div>
          <div>
            <h1 className="font-sans font-black text-lg tracking-tighter text-white uppercase leading-none">
              TITAN<span className="text-teal-500">.</span>
            </h1>
            <p className="font-mono text-[9px] text-slate-400 font-bold uppercase tracking-widest mt-0.5">
              Smart Infrastructure
            </p>
          </div>`;

  const headerNewLogo = `<div className="flex items-center space-x-3 mb-1">
            <div className="flex-shrink-0 text-teal-500 transition-transform group-hover:scale-105 duration-300">
              <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-10 h-10">
                <g fill="currentColor">
                  <rect x="35" y="10" width="30" height="30" rx="4" transform="rotate(45 50 25)" />
                  <rect x="13" y="32" width="30" height="30" rx="4" transform="rotate(45 28 47)" />
                  <rect x="57" y="32" width="30" height="30" rx="4" transform="rotate(45 72 47)" />
                </g>
              </svg>
            </div>
            <div className="flex flex-col text-left">
              <h1 className="font-sans font-black text-2xl tracking-tighter text-white uppercase leading-none mb-0.5">
                TITAN
              </h1>
              <h2 className="font-sans font-bold text-sm tracking-widest text-teal-400 uppercase leading-none">
                Engineering
              </h2>
            </div>
          </div>`;

  if (content.includes(origHeaderLogo)) {
    content = content.replace(origHeaderLogo, headerNewLogo);
  }

  // Footer Logo Replacement
  const origFooterLogo = `<div className="w-9 h-9 flex items-center justify-center bg-[#020B0B] border border-white/10 rounded-none overflow-hidden group-hover:border-teal-500 transition-colors">
                <span className="font-sans font-black tracking-tighter text-lg text-slate-100 italic">T</span>
              </div>
              <div>
                <h4 className="font-sans font-black text-sm tracking-wider text-slate-50 uppercase leading-none">
                  titan<span className="text-teal-500">engineering</span>
                </h4>
                <p className="font-mono text-[9px] text-slate-500 font-bold uppercase tracking-widest mt-1">
                  titanengineering.lk
                </p>
              </div>`;
              
  const footerNewLogo = `<div className="flex items-center space-x-3 mb-1">
                <div className="flex-shrink-0 text-teal-500 transition-transform group-hover:scale-105 duration-300">
                  <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-10 h-10">
                    <g fill="currentColor">
                      <rect x="35" y="10" width="30" height="30" rx="4" transform="rotate(45 50 25)" />
                      <rect x="13" y="32" width="30" height="30" rx="4" transform="rotate(45 28 47)" />
                      <rect x="57" y="32" width="30" height="30" rx="4" transform="rotate(45 72 47)" />
                    </g>
                  </svg>
                </div>
                <div className="flex flex-col text-left">
                  <h1 className="font-sans font-black text-2xl tracking-tighter text-white uppercase leading-none mb-0.5">
                    TITAN
                  </h1>
                  <h2 className="font-sans font-bold text-sm tracking-widest text-teal-400 uppercase leading-none">
                    Engineering
                  </h2>
                </div>
              </div>`;

  if (content.includes(origFooterLogo)) {
    content = content.replace(origFooterLogo, footerNewLogo);
  }

  fs.writeFileSync(filePath, content, 'utf8');
}

fs.readdirSync(directoryPath).forEach(file => {
  if (file.endsWith('.tsx') || file.endsWith('.ts')) {
    replaceInFile(path.join(directoryPath, file));
  }
});

console.log("Theme and Logo replaced globally.");
