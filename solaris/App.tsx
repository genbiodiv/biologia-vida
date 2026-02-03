
import { Phase, Definition, SemanticGroup, Classification, Theme, PlanetScenario, PlanetObject } from './types';
import { ALL_DEFINITIONS, TRIFONOV_GROUPS, PLANETS } from './constants';
import { state, updateState } from './index';

const GROUND_TRUTH: Record<string, Classification> = {
  'MATERIA': 'requisito',
  'ENERGÍA': 'requisito',
  'ENTORNO': 'requisito',
  'QUÍMICA': 'requisito',
  'SISTEMA': 'consecuencia',
  'COMPLEJIDAD': 'consecuencia',
  'CAPACIDAD': 'consecuencia',
  'REPRODUCCIÓN': 'suficiente',
  'EVOLUCIÓN': 'suficiente'
};

export function renderApp() {
  const root = document.getElementById('root');
  if (!root) return;

  const isDark = state.theme === 'dark';
  const bgMain = isDark ? 'bg-[#020617]' : 'bg-slate-50';
  const textMain = isDark ? 'text-slate-300' : 'text-slate-800';
  const borderMain = isDark ? 'border-amber-900/30' : 'border-slate-300';
  const cardBorder = isDark ? 'border-slate-800' : 'border-slate-200';
  const accentText = isDark ? 'text-amber-500' : 'text-amber-600';

  if (state.definitionsPool.length === 0) {
    const shuffled = [...ALL_DEFINITIONS].sort(() => 0.5 - Math.random());
    state.definitionsPool = shuffled.slice(0, 10);
  }

  root.innerHTML = `
    <div class="min-h-screen ${bgMain} ${textMain} font-mono flex flex-col items-center p-4 md:p-8 transition-colors duration-500 overflow-x-hidden">
      <header class="w-full max-w-5xl mb-12 border-b ${borderMain} pb-6 flex flex-col md:flex-row justify-between items-center gap-4">
        <div class="flex items-center gap-4 cursor-pointer" onclick="goToPhase(0)">
          <div class="w-14 h-14 ${isDark ? 'bg-amber-500/5' : 'bg-amber-500/5'} border ${isDark ? 'border-amber-500/20' : 'border-amber-500/20'} rounded-lg flex items-center justify-center shadow-lg">
            <span class="${accentText} text-2xl font-black">☀</span>
          </div>
          <div>
            <h1 class="text-2xl font-black ${accentText} tracking-tighter uppercase italic">SOLARIS v4.1</h1>
            <p class="text-[10px] ${isDark ? 'text-amber-900' : 'text-slate-400'} uppercase tracking-[0.3em] font-bold">Sociedad Académica de Definición de lo Vivo</p>
          </div>
        </div>

        <div class="flex items-center gap-6">
          <button id="theme-toggle" class="p-2 rounded-full border ${cardBorder} hover:border-amber-500 transition-all">
            ${isDark ? '🌙' : '☀️'}
          </button>
          ${state.phase !== Phase.HOME ? `
          <button id="btn-toggle-db" class="px-3 py-1 border ${cardBorder} text-[9px] font-black uppercase tracking-widest hover:border-amber-500 hover:text-amber-500 transition-all rounded ${isDark ? 'text-slate-500' : 'text-slate-400'}">
            [BIBLIOTECA]
          </button>
          <nav class="flex gap-3">
            ${[1, 2, 3].map(i => `
              <button onclick="goToPhase(${i})" class="flex items-center gap-2 group ${state.phase < i ? 'opacity-30 cursor-not-allowed' : 'cursor-pointer'}">
                <div class="w-2 h-2 rounded-full ${state.phase >= i ? (isDark ? 'bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.5)]' : 'bg-amber-600') : (isDark ? 'bg-slate-800' : 'bg-slate-300')} transition-all group-hover:scale-125"></div>
                <span class="text-[9px] uppercase font-bold ${state.phase === i ? accentText : (isDark ? 'text-slate-600' : 'text-slate-400')}">Paso 0${i}</span>
              </button>
            `).join(`<div class="w-4 h-[1px] ${isDark ? 'bg-slate-800' : 'bg-slate-200'} self-center mx-1"></div>`)}
          </nav>
          ` : ''}
        </div>
      </header>

      <main class="w-full max-w-6xl flex flex-col items-center">
        ${state.phase === Phase.HOME ? renderHome(isDark) : `
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 w-full">
            <section class="lg:col-span-9">
              ${renderPhaseContent(isDark)}
            </section>
            <aside class="lg:col-span-3 space-y-6">
              ${renderSidebar(isDark)}
            </aside>
          </div>
        `}
      </main>

      ${renderDatabaseExplorer(isDark)}
      <div id="toast-container" class="fixed bottom-8 right-8 pointer-events-none flex flex-col gap-2 z-50"></div>
    </div>
  `;

  attachEventListeners();
}

function renderHome(isDark: boolean) {
  const accentText = isDark ? 'text-amber-500' : 'text-amber-600';
  const cardBg = isDark ? 'bg-slate-900/40 border-slate-800' : 'bg-white border-slate-200 shadow-xl';

  return `
    <div class="max-w-4xl w-full animate-in fade-in zoom-in-95 duration-1000">
      <div class="text-center mb-16">
        <h2 class="text-5xl font-black ${accentText} tracking-tighter uppercase mb-4 italic">¿Qué es la Vida?</h2>
        <p class="text-lg ${isDark ? 'text-slate-400' : 'text-slate-600'} max-w-2xl mx-auto leading-relaxed">
          Bienvenido a <span class="${accentText} font-bold italic">Solaris</span>. Tu misión es simple pero profunda: 
          encontrar las reglas básicas que separan a un ser vivo de una roca o una máquina.
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
        <div class="${cardBg} p-8 border rounded-3xl hover:scale-[1.02] transition-transform">
          <div class="text-3xl mb-4">📖</div>
          <h3 class="text-sm font-black ${accentText} uppercase tracking-widest mb-2">01. Primeras Pistas</h3>
          <p class="text-[12px] leading-relaxed opacity-70">Mira lo que han dicho grandes científicos a lo largo de la historia. ¿Qué palabras usan más para describir la vida?</p>
        </div>

        <div class="${cardBg} p-8 border rounded-3xl hover:scale-[1.02] transition-transform">
          <div class="text-3xl mb-4">⚖️</div>
          <h3 class="text-sm font-black ${accentText} uppercase tracking-widest mb-2">02. Lo Fundamental</h3>
          <p class="text-[12px] leading-relaxed opacity-70">No todo es igual de importante. Aprende a separar lo que es un "detalle" de lo que es "esencial" para existir.</p>
        </div>

        <div class="${cardBg} p-8 border rounded-3xl hover:scale-[1.02] transition-transform">
          <div class="text-3xl mb-4">☀️</div>
          <h3 class="text-sm font-black ${accentText} uppercase tracking-widest mb-2">03. Tu Definición</h3>
          <p class="text-[12px] leading-relaxed opacity-70">Une las piezas clave y crea tu propio "Manual de Vida". Esta será tu herramienta para explorar el universo.</p>
        </div>

        <div class="${cardBg} p-8 border rounded-3xl hover:scale-[1.02] transition-transform">
          <div class="text-3xl mb-4">🛸</div>
          <h3 class="text-sm font-black ${accentText} uppercase tracking-widest mb-2">04. Prueba de Fuego</h3>
          <p class="text-[12px] leading-relaxed opacity-70">Visita 3 planetas desconocidos. Investiga objetos en el paisaje y decide: ¿Hemos encontrado vida?</p>
        </div>
      </div>

      <div class="flex justify-center">
        <button onclick="goToPhase(1)" class="group relative px-12 py-5 bg-amber-600 text-black font-black uppercase tracking-[0.3em] text-sm rounded-full hover:bg-amber-400 transition-all shadow-[0_20px_50px_rgba(245,158,11,0.2)]">
          COMENZAR EL VIAJE
          <span class="absolute -right-8 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 group-hover:-right-10 transition-all">→</span>
        </button>
      </div>
      
      <p class="text-center mt-12 text-[10px] uppercase font-bold tracking-widest opacity-30">Solaris | Ciencias Básicas v4.1.0</p>
    </div>
  `;
}

function renderSidebar(isDark: boolean) {
  const accentText = isDark ? 'text-amber-500' : 'text-amber-600';
  return `
    <div class="${isDark ? 'bg-slate-900/40 border-slate-800' : 'bg-white border-slate-200 shadow-sm'} border rounded-2xl p-6 backdrop-blur-sm">
      <h3 class="text-[10px] ${accentText} font-black uppercase mb-6 tracking-widest border-b ${isDark ? 'border-slate-800' : 'border-slate-100'} pb-2">Tu Progreso</h3>
      <div class="space-y-4">
        <div class="flex justify-between text-[10px]">
          <span class="${isDark ? 'text-slate-500' : 'text-slate-400'} uppercase font-bold">LECTURAS:</span>
          <span class="${accentText} font-bold">${state.selectedDefIds.size}</span>
        </div>
        <div class="flex justify-between text-[10px]">
          <span class="${isDark ? 'text-slate-500' : 'text-slate-400'} uppercase font-bold">REGLAS CLAVE:</span>
          <span class="${accentText} font-bold">${state.essentialsReached.size}/2</span>
        </div>
        <div class="mt-6">
          <div class="w-full h-1 ${isDark ? 'bg-slate-800' : 'bg-slate-200'} rounded-full overflow-hidden">
            <div class="h-full ${isDark ? 'bg-amber-500' : 'bg-amber-600'} transition-all duration-1000" style="width: ${state.essentialsReached.size * 50}%"></div>
          </div>
        </div>
      </div>
    </div>
    
    <div class="${isDark ? 'bg-slate-900/40 border-slate-800' : 'bg-white border-slate-200 shadow-sm'} border rounded-2xl p-6">
      <h4 class="text-[9px] ${isDark ? 'text-slate-500' : 'text-slate-400'} font-black uppercase tracking-tighter italic mb-4">Conceptos Encontrados</h4>
      <div class="space-y-3">
        ${TRIFONOV_GROUPS.map(g => {
          const isFound = state.semanticSpace.has(g.name);
          return `
          <div class="flex items-center justify-between gap-2 py-1">
            <div class="flex items-center gap-2">
              <div class="w-2 h-2 rounded-sm transform rotate-45 ${isFound ? (isDark ? 'bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.4)]' : 'bg-amber-600') : (isDark ? 'bg-slate-800' : 'bg-slate-300')}"></div>
              <span class="text-[9px] uppercase font-bold ${isFound ? (isDark ? 'text-slate-200' : 'text-slate-800') : (isDark ? 'text-slate-600' : 'text-slate-300')}">${g.name}</span>
            </div>
            ${!isFound ? `<span class="text-[7px] ${isDark ? 'text-red-900/60' : 'text-red-400'} font-black uppercase tracking-widest">?</span>` : ''}
          </div>
        `;}).join('')}
      </div>
    </div>
  `;
}

function renderDatabaseExplorer(isDark: boolean) {
  if (!state.showDatabase) return '';

  return `
    <div class="fixed inset-0 ${isDark ? 'bg-[#020617]/95' : 'bg-slate-200/80'} backdrop-blur-md z-[100] flex items-center justify-center p-4 animate-in fade-in duration-300">
      <div class="${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-300'} border w-full max-w-4xl max-h-[85vh] rounded-3xl overflow-hidden flex flex-col shadow-2xl">
        <div class="p-6 border-b ${isDark ? 'border-slate-800 bg-slate-950/50' : 'border-slate-100 bg-slate-50'} flex justify-between items-center">
          <div>
            <h2 class="${isDark ? 'text-amber-500' : 'text-amber-600'} font-black uppercase tracking-widest text-sm">Biblioteca Científica</h2>
            <p class="text-[10px] text-slate-500">¿Qué dijeron otros sobre la vida?</p>
          </div>
          <button id="btn-close-db" class="text-slate-500 hover:text-red-500 text-xl p-2 transition-colors">×</button>
        </div>
        <div class="flex-1 overflow-y-auto p-6 custom-scrollbar space-y-4">
          ${ALL_DEFINITIONS.map(def => `
            <div class="p-4 ${isDark ? 'bg-slate-950/50 border-slate-800 hover:border-amber-900/50' : 'bg-slate-50 border-slate-200 hover:border-amber-200'} border rounded-xl transition-all group">
              <div class="flex justify-between items-center mb-2">
                <span class="text-[10px] font-black ${isDark ? 'text-amber-700' : 'text-amber-700'} uppercase tracking-widest">[Nº ${def.id}]</span>
                <span class="text-[11px] font-bold text-slate-500">${def.author}</span>
              </div>
              <p class="text-xs ${isDark ? 'text-slate-400' : 'text-slate-600'} italic mb-3 leading-relaxed">"${def.text}"</p>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

function renderPhaseContent(isDark: boolean) {
  const cardBg = isDark ? 'bg-slate-900/40 border-slate-800 shadow-2xl' : 'bg-white border-slate-200 shadow-xl';
  const accentText = isDark ? 'text-amber-500' : 'text-amber-600';
  const subText = isDark ? 'text-slate-500' : 'text-slate-400';
  const textMain = isDark ? 'text-slate-300' : 'text-slate-800';

  if (state.phase === Phase.DISTILLATION) {
    return `
      <div class="${cardBg} border rounded-2xl p-8 animate-in fade-in duration-500">
        <h2 class="${accentText} font-black uppercase tracking-[0.2em] text-sm mb-2">Paso 01: Primeras Pistas</h2>
        <p class="text-[11px] ${subText} mb-8 italic">Elige las frases que te parezcan más interesantes o completas.</p>
        <div id="definitions-pool" class="grid grid-cols-1 md:grid-cols-2 gap-4 h-[400px] overflow-y-auto pr-4 custom-scrollbar mb-8">
          ${state.definitionsPool.map(def => `
            <div data-def-id="${def.id}" class="def-card cursor-pointer p-5 border rounded-xl transition-all duration-300 
              ${state.selectedDefIds.has(def.id) 
                ? (isDark ? 'bg-amber-500/5 border-amber-500 shadow-lg' : 'bg-amber-50 border-amber-500 shadow-sm') 
                : (isDark ? 'bg-slate-950/50 border-slate-800 hover:border-slate-600' : 'bg-white border-slate-200 hover:border-slate-300')}">
              <div class="flex justify-between items-center mb-3">
                <span class="text-[10px] font-black ${isDark ? 'text-amber-700' : 'text-amber-700'} uppercase tracking-widest">${def.author}</span>
                ${state.selectedDefIds.has(def.id) ? `<span class="${accentText} animate-pulse">✓</span>` : ''}
              </div>
              <p class="text-xs ${isDark ? 'text-slate-400' : 'text-slate-600'} leading-relaxed italic">"${def.text}"</p>
            </div>
          `).join('')}
        </div>
        <div class="flex flex-col sm:flex-row gap-4 justify-center pt-6 border-t ${isDark ? 'border-slate-800/50' : 'border-slate-100'}">
          <button id="btn-resample" class="px-8 py-3 border ${isDark ? 'border-slate-700 text-slate-500 hover:text-white' : 'border-slate-200 text-slate-400 hover:text-slate-800'} text-[10px] font-black uppercase tracking-widest transition-all rounded-lg">Ver otras definiciones</button>
          <button id="btn-extract" ${state.selectedDefIds.size === 0 ? 'disabled' : ''} class="px-10 py-3 ${isDark ? 'bg-amber-600 text-black hover:bg-amber-400' : 'bg-amber-600 text-white hover:bg-amber-500'} text-[10px] font-black uppercase tracking-widest disabled:opacity-20 transition-all rounded-lg">Analizar mis elegidas</button>
        </div>
      </div>
    `;
  }

  if (state.phase === Phase.REDUCTION) {
    const activeSpace = Array.from(state.semanticSpace).filter(c => !state.classifications[c] || state.classifications[c] === 'descartado');
    const panelBg = isDark ? 'bg-slate-950/30 border-slate-800' : 'bg-slate-50 border-slate-100';

    // Sistema de Sugerencias
    const missingEssentials = ['REPRODUCCIÓN', 'EVOLUCIÓN'].filter(term => !state.semanticSpace.has(term));
    let suggestionHtml = '';
    if (missingEssentials.length > 0) {
      const suggestedAuthors = ALL_DEFINITIONS
        .filter(d => d.groups.some(g => missingEssentials.includes(g)) && !state.selectedDefIds.has(d.id))
        .slice(0, 3)
        .map(d => d.author);
      
      suggestionHtml = `
        <div class="mb-8 p-6 ${isDark ? 'bg-amber-500/5 border-amber-500/20' : 'bg-amber-50 border-amber-200'} border rounded-3xl animate-in slide-in-from-top-4 duration-700">
           <div class="flex items-start gap-4">
              <span class="text-2xl">💡</span>
              <div>
                <h4 class="text-[10px] font-black ${accentText} uppercase tracking-widest mb-1">Asistente de Investigación</h4>
                <p class="text-[11px] ${isDark ? 'text-slate-400' : 'text-slate-600'} leading-relaxed">
                  Parece que tu espacio de trabajo está incompleto. Te faltan conceptos sobre: <span class="font-bold text-red-500">${missingEssentials.join(' y ')}</span>. 
                  Te sugiero volver al <span class="font-bold underline cursor-pointer" onclick="goToPhase(1)">Paso 01</span> y buscar definiciones de: 
                  <span class="italic font-bold text-amber-600">${suggestedAuthors.join(', ')}</span>.
                </p>
              </div>
           </div>
        </div>
      `;
    }

    const renderClassifiedButton = (k: string) => {
      const type = state.classifications[k];
      const isCorrect = GROUND_TRUTH[k] === type;
      
      const baseClass = "text-[9px] border px-3 py-1.5 rounded uppercase font-bold transition-all shadow-sm transform hover:scale-105";
      const colorClass = isCorrect 
        ? (isDark ? 'bg-green-500/20 border-green-500 text-green-400' : 'bg-emerald-50 border-emerald-500 text-emerald-700')
        : (isDark ? 'bg-red-500/20 border-red-500 text-red-400' : 'bg-red-50 border-red-500 text-red-700');

      return `<button onclick="resetClassification('${k}')" class="${baseClass} ${colorClass}">${k}</button>`;
    };

    return `
      <div class="${cardBg} border rounded-2xl p-8 min-h-[600px] animate-in slide-in-from-right-4 duration-500">
        <div class="flex justify-between items-start mb-6">
          <div>
            <h2 class="${accentText} font-black uppercase tracking-[0.2em] text-sm">Paso 02: Lo Fundamental</h2>
            <p class="text-[10px] ${subText} italic">Arrastra las palabras a donde creas que corresponden.</p>
          </div>
          <button onclick="goToPhase(1)" class="text-[9px] ${subText} hover:${textMain} uppercase font-black border ${isDark ? 'border-slate-800' : 'border-slate-200'} px-3 py-1 rounded">← Volver a Leer</button>
        </div>
        
        ${suggestionHtml}

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div ondragover="handleDragOver(event)" ondrop="handleDrop(event, 'requisito')" class="p-4 border rounded-2xl ${panelBg} transition-all min-h-[160px] flex flex-col shadow-inner">
            <h3 class="text-[9px] font-black text-blue-500 uppercase mb-2 tracking-widest opacity-60">Lo Material</h3>
            <p class="text-[8px] mb-2 opacity-40">Cosas físicas que la vida necesita</p>
            <div class="flex flex-wrap gap-2 flex-1">
              ${Object.entries(state.classifications).filter(([_, v]) => v === 'requisito').map(([k]) => renderClassifiedButton(k)).join('')}
            </div>
          </div>
          <div ondragover="handleDragOver(event)" ondrop="handleDrop(event, 'consecuencia')" class="p-4 border rounded-2xl ${panelBg} transition-all min-h-[160px] flex flex-col shadow-inner">
            <h3 class="text-[9px] font-black text-orange-500 uppercase mb-2 tracking-widest opacity-60">Lo Secundario</h3>
            <p class="text-[8px] mb-2 opacity-40">Detalles o resultados de estar vivo</p>
            <div class="flex flex-wrap gap-2 flex-1">
              ${Object.entries(state.classifications).filter(([_, v]) => v === 'consecuencia').map(([k]) => renderClassifiedButton(k)).join('')}
            </div>
          </div>
          <div ondragover="handleDragOver(event)" ondrop="handleDrop(event, 'suficiente')" class="p-4 border rounded-2xl ${isDark ? 'bg-amber-500/5 border-amber-900/30' : 'bg-amber-50 border-amber-100'} transition-all min-h-[160px] flex flex-col shadow-inner">
            <h3 class="text-[9px] font-black ${accentText} uppercase mb-2 tracking-widest opacity-60">Lo Esencial</h3>
            <p class="text-[8px] mb-2 opacity-40">Sin esto NO puede haber vida</p>
            <div class="flex flex-wrap gap-2 flex-1">
              ${Object.entries(state.classifications).filter(([_, v]) => v === 'suficiente').map(([k]) => renderClassifiedButton(k)).join('')}
            </div>
          </div>
        </div>

        <div class="bg-black/5 ${isDark ? 'border-slate-800/80' : 'border-slate-100'} border rounded-2xl p-8 mb-8">
          <p class="text-center text-[10px] uppercase font-black tracking-widest opacity-30 mb-6">Conceptos para clasificar</p>
          <div class="flex flex-wrap gap-3 justify-center">
            ${activeSpace.length === 0 ? `<p class="text-[11px] ${subText} py-10 uppercase font-bold tracking-widest">¡Listo! Todo clasificado.</p>` : activeSpace.map(c => `
              <div draggable="true" ondragstart="handleDragStart(event, '${c}')" class="px-5 py-4 ${isDark ? 'bg-slate-900 border-slate-700 text-slate-400' : 'bg-white border-slate-200 text-slate-700 shadow-sm'} border rounded-xl text-[11px] font-black uppercase hover:border-amber-600 transition-all cursor-grab active:cursor-grabbing hover:shadow-lg active:scale-95">
                ${c}
              </div>
            `).join('')}
          </div>
        </div>

        <div class="flex justify-center">
          <button id="btn-confirm-reduction" ${state.essentialsReached.size < 2 ? 'disabled' : ''} class="px-12 py-4 ${isDark ? 'bg-amber-600 text-black hover:bg-amber-400' : 'bg-amber-600 text-white hover:bg-amber-500'} text-[10px] font-black uppercase tracking-[0.2em] disabled:opacity-20 transition-all shadow-lg active:scale-95 rounded-xl">Validar mi Definición</button>
        </div>
      </div>
    `;
  }

  if (state.phase === Phase.PROTOCOL) {
    const currentPlanet = PLANETS[state.currentPlanetIndex];
    const totalObjects = currentPlanet.objects.length;
    const classifiedCount = Object.keys(state.scenarioClassifications).filter(id => id.startsWith(currentPlanet.objects[0].id.charAt(0))).length;

    return `
      <div class="${cardBg} border rounded-3xl p-6 md:p-10 shadow-2xl animate-in fade-in zoom-in-95 duration-700 w-full relative overflow-hidden min-h-[700px] flex flex-col">
        <div class="flex justify-between items-start mb-6 z-10">
          <div>
            <h2 class="${accentText} font-black uppercase tracking-[0.2em] text-sm">Paso 03: Prueba de Fuego</h2>
            <p class="text-[10px] ${subText} uppercase font-black tracking-widest mt-1">Misión en ${currentPlanet.name}</p>
          </div>
          <div class="text-right">
             <p class="text-[9px] ${subText} uppercase font-black tracking-widest mb-1">Planeta ${state.currentPlanetIndex + 1} de 3</p>
             <div class="flex gap-1">
                ${PLANETS.map((_, i) => `<div class="w-8 h-1 rounded-full ${i <= state.currentPlanetIndex ? (isDark ? 'bg-amber-500' : 'bg-amber-600') : (isDark ? 'bg-slate-800' : 'bg-slate-200')}"></div>`).join('')}
             </div>
          </div>
        </div>

        <p class="text-[11px] ${textMain} mb-8 max-w-lg z-10 opacity-80 leading-relaxed italic">
          "Estás sobre la superficie de <span class="${accentText} font-bold">${currentPlanet.name}</span>. ${currentPlanet.environment} Investiga los objetos que ves en el paisaje."
        </p>

        <!-- Landscape Container -->
        <div class="flex-1 relative rounded-3xl overflow-hidden bg-gradient-to-b ${currentPlanet.color} border ${isDark ? 'border-slate-800/50' : 'border-white'} shadow-inner group">
           ${currentPlanet.objects.map(obj => {
             const userChoice = state.scenarioClassifications[obj.id];
             const isCorrect = userChoice === (obj.isLife ? 'VIDA' : 'NO-VIDA');
             
             return `
              <div 
                style="left: ${obj.x}%; top: ${obj.y}%;" 
                class="absolute group/obj cursor-pointer"
                onclick="focusObject('${obj.id}')">
                
                <!-- Object Marker -->
                <div class="relative w-12 h-12 flex items-center justify-center text-3xl transition-all duration-500 hover:scale-125 hover:rotate-12 animate-bounce-slow">
                  ${obj.icon}
                  ${userChoice ? `
                    <div class="absolute -top-2 -right-2 w-5 h-5 rounded-full flex items-center justify-center text-[8px] font-black border-2
                      ${isCorrect ? 'bg-green-500 border-green-200 text-white' : 'bg-red-500 border-red-200 text-white'}">
                      ${isCorrect ? '✓' : '×'}
                    </div>
                  ` : `
                    <div class="absolute -inset-2 rounded-full bg-amber-500/0 border border-amber-500/0 group-hover/obj:bg-amber-500/10 group-hover/obj:border-amber-500/40 transition-all duration-300"></div>
                  `}
                </div>

                <!-- Tooltip -->
                <div class="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 p-3 rounded-xl bg-slate-900/90 backdrop-blur-md border border-slate-700 text-white opacity-0 group-hover/obj:opacity-100 transition-opacity pointer-events-none z-20 shadow-xl">
                  <h5 class="text-[9px] font-black uppercase tracking-widest text-amber-500 mb-1">${obj.name}</h5>
                  <p class="text-[9px] opacity-70 leading-relaxed italic">"${obj.description}"</p>
                </div>
              </div>
             `;
           }).join('')}
           
           <!-- Overlay for focused object detail -->
           <div id="obj-detail-overlay" class="absolute inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center opacity-0 pointer-events-none transition-opacity z-30 p-6">
              <div class="${isDark ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-200'} border w-full max-w-md rounded-3xl p-8 shadow-2xl transform scale-95 transition-transform">
                <div id="obj-detail-content"></div>
              </div>
           </div>
        </div>

        <div class="mt-8 flex justify-between items-center z-10">
           <div class="text-[9px] uppercase font-black tracking-widest ${isDark ? 'text-slate-600' : 'text-slate-400'}">
              Investigación: ${classifiedCount} / ${totalObjects} objetos analizados
           </div>
           
           ${classifiedCount === totalObjects ? `
             <button onclick="submitPlanetDiscovery()" class="px-10 py-3 ${isDark ? 'bg-amber-600 text-black hover:bg-amber-400' : 'bg-amber-600 text-white hover:bg-amber-500'} text-[10px] font-black uppercase tracking-[0.2em] transition-all shadow-lg active:scale-95 rounded-full animate-pulse">
               FINALIZAR REPORTE DE ${currentPlanet.name}
             </button>
           ` : `
             <p class="text-[9px] ${accentText} font-black uppercase italic animate-pulse">Analiza todos los objetos para emitir el reporte...</p>
           `}
        </div>
      </div>
    `;
  }

  return ``;
}

function focusObject(objId: string) {
  const planet = PLANETS[state.currentPlanetIndex];
  const obj = planet.objects.find(o => o.id === objId);
  if (!obj) return;

  const overlay = document.getElementById('obj-detail-overlay');
  const content = document.getElementById('obj-detail-content');
  if (!overlay || !content) return;

  const isDark = state.theme === 'dark';
  const accentText = isDark ? 'text-amber-500' : 'text-amber-600';

  content.innerHTML = `
    <div class="text-center">
      <div class="text-6xl mb-6">${obj.icon}</div>
      <h3 class="text-lg font-black ${accentText} uppercase tracking-widest mb-2">${obj.name}</h3>
      <p class="text-[11px] ${isDark ? 'text-slate-400' : 'text-slate-600'} leading-relaxed mb-8 italic">"${obj.description}"</p>
      
      <div class="flex gap-4">
        <button onclick="handleObjectClassification('${obj.id}', 'VIDA')" class="flex-1 py-4 rounded-2xl border ${isDark ? 'border-amber-900 text-amber-500 hover:bg-amber-500 hover:text-black' : 'border-amber-200 text-amber-700 hover:bg-amber-600 hover:text-white'} text-[10px] font-black uppercase tracking-widest transition-all">
          ES VIDA
        </button>
        <button onclick="handleObjectClassification('${obj.id}', 'NO-VIDA')" class="flex-1 py-4 rounded-2xl border ${isDark ? 'border-slate-800 text-slate-500 hover:bg-slate-800 hover:text-white' : 'border-slate-200 text-slate-500 hover:bg-slate-800 hover:text-white'} text-[10px] font-black uppercase tracking-widest transition-all">
          NO ES VIDA
        </button>
      </div>
      <button onclick="closeObjectDetail()" class="mt-6 text-[8px] uppercase font-black tracking-widest text-slate-500 hover:text-red-500 transition-colors">Cancelar Investigación</button>
    </div>
  `;

  overlay.classList.remove('opacity-0', 'pointer-events-none');
  overlay.querySelector('div')?.classList.remove('scale-95');
  overlay.querySelector('div')?.classList.add('scale-100');
}

function closeObjectDetail() {
  const overlay = document.getElementById('obj-detail-overlay');
  if (!overlay) return;
  overlay.classList.add('opacity-0', 'pointer-events-none');
  overlay.querySelector('div')?.classList.remove('scale-100');
  overlay.querySelector('div')?.classList.add('scale-95');
}

function handleObjectClassification(id: string, choice: 'VIDA' | 'NO-VIDA') {
  const nextChoices = { ...state.scenarioClassifications, [id]: choice };
  updateState({ scenarioClassifications: nextChoices });
  closeObjectDetail();
  
  const planet = PLANETS[state.currentPlanetIndex];
  const obj = planet.objects.find(o => o.id === id);
  const isCorrect = choice === (obj?.isLife ? 'VIDA' : 'NO-VIDA');
  
  if (isCorrect) {
    showToast(`[INVESTIGACIÓN]: Clasificación de '${obj?.name}' correcta.`);
  } else {
    showToast(`[ALERTA]: Los sensores no coinciden. Revisa tu manual de vida.`);
  }
}

function submitPlanetDiscovery() {
  const planet = PLANETS[state.currentPlanetIndex];
  const currentSelections = Object.entries(state.scenarioClassifications)
    .filter(([id]) => id.startsWith(planet.objects[0].id.charAt(0)));
  
  const allCorrect = currentSelections.every(([id, choice]) => {
    const obj = planet.objects.find(o => o.id === id);
    return choice === (obj?.isLife ? 'VIDA' : 'NO-VIDA');
  });

  if (!allCorrect) {
    showToast(`[ERROR]: El reporte tiene inconsistencias. Algunos objetos fueron mal clasificados.`);
    return;
  }

  const hasLife = planet.objects.some(o => o.isLife);
  showToast(`[SISTEMA]: Reporte validado. Resultado: ${hasLife ? 'VIDA DETECTADA' : 'ESTÉRIL'}.`);

  if (state.currentPlanetIndex < PLANETS.length - 1) {
    setTimeout(() => {
      showToast(`[SISTEMA]: Iniciando salto warp al siguiente objetivo...`);
      updateState({ currentPlanetIndex: state.currentPlanetIndex + 1 });
    }, 1500);
  } else {
    setTimeout(() => {
      alert("¡FELICITACIONES! Has completado la misión Solaris. Tu capacidad para definir lo vivo ha permitido mapear tres nuevos mundos. Eres oficialmente un Académico Solaris.");
      resetApp();
    }, 1500);
  }
}

function goToPhase(phase: number) {
  updateState({ phase });
}

function resetApp() {
  updateState({
    phase: Phase.HOME,
    definitionsPool: [],
    selectedDefIds: new Set(),
    semanticSpace: new Set(),
    essentialsReached: new Set(),
    classifications: {},
    showDatabase: false,
    currentPlanetIndex: 0,
    scenarioClassifications: {},
  });
}

function handleDragStart(e: DragEvent, concept: string) {
  if (e.dataTransfer) {
    e.dataTransfer.setData('text/plain', concept);
    e.dataTransfer.effectAllowed = 'move';
  }
}

function handleDragOver(e: DragEvent) {
  e.preventDefault();
  if (e.dataTransfer) e.dataTransfer.dropEffect = 'move';
}

function handleDrop(e: DragEvent, type: Classification) {
  e.preventDefault();
  const concept = e.dataTransfer?.getData('text/plain');
  if (concept) {
    classify(concept, type);
  }
}

function resetClassification(concept: string) {
  const nextClass = { ...state.classifications };
  delete nextClass[concept];
  const nextEssentials = new Set(state.essentialsReached);
  nextEssentials.delete(concept);
  updateState({ classifications: nextClass, essentialsReached: nextEssentials });
}

function classify(concept: string, type: Classification) {
  const nextClass = { ...state.classifications, [concept]: type };
  const nextEssentials = new Set(state.essentialsReached);
  const isCorrectType = GROUND_TRUTH[concept] === type;
  const isCorrectEssential = (concept === 'REPRODUCCIÓN' || concept === 'EVOLUCIÓN') && type === 'suficiente';

  if (isCorrectEssential) {
      nextEssentials.add(concept);
  }
  
  if (isCorrectType) {
    showToast(`[REGISTRO]: ¡Correcto! '${concept}' clasificado como ${type}.`);
  } else {
    showToast(`[AVISO]: '${concept}' no parece encajar en ${type}.`);
  }

  updateState({ classifications: nextClass, essentialsReached: nextEssentials });
}

function attachEventListeners() {
  document.getElementById('theme-toggle')?.addEventListener('click', () => {
    updateState({ theme: state.theme === 'dark' ? 'light' : 'dark' });
  });

  document.getElementById('btn-toggle-db')?.addEventListener('click', () => {
    updateState({ showDatabase: !state.showDatabase });
  });

  document.getElementById('btn-close-db')?.addEventListener('click', () => {
    updateState({ showDatabase: false });
  });

  document.querySelectorAll('.def-card').forEach(card => {
    card.addEventListener('click', () => {
      const id = parseInt(card.getAttribute('data-def-id') || '0');
      const nextIds = new Set(state.selectedDefIds);
      if (nextIds.has(id)) nextIds.delete(id);
      else nextIds.add(id);
      updateState({ selectedDefIds: nextIds });
    });
  });

  document.getElementById('btn-resample')?.addEventListener('click', () => {
    const shuffled = [...ALL_DEFINITIONS].sort(() => 0.5 - Math.random());
    updateState({ definitionsPool: shuffled.slice(0, 10), selectedDefIds: new Set() });
    showToast("[SOLARIS]: Lista de lectura actualizada.");
  });

  document.getElementById('btn-extract')?.addEventListener('click', () => {
    const space = new Set<string>();
    state.definitionsPool.forEach(d => {
      if (state.selectedDefIds.has(d.id)) d.groups.forEach(g => space.add(g));
    });
    updateState({ phase: Phase.REDUCTION, semanticSpace: space });
    showToast("[SOLARIS]: Conceptos listos para clasificar.");
  });

  document.getElementById('btn-confirm-reduction')?.addEventListener('click', () => {
    const currentClassifications = state.classifications;
    const errors = Object.entries(currentClassifications).filter(([k, v]) => GROUND_TRUTH[k] !== v);

    if (errors.length > 0) {
      showToast(`[ERROR]: Revisa tus clasificaciones. Hay ${errors.length} errores.`);
      return;
    }

    if (state.essentialsReached.size < 2) {
      showToast("[ALERTA]: Te faltan reglas clave para definir la vida.");
      return;
    }
    updateState({ phase: Phase.PROTOCOL });
    showToast("[ÉXITO]: Definición guardada. Vamos al espacio.");
  });
}

function showToast(msg: string) {
  const container = document.getElementById('toast-container');
  if (!container) return;
  const isDark = state.theme === 'dark';
  const toast = document.createElement('div');
  toast.className = `${isDark ? 'bg-slate-950 border-amber-500 text-amber-400' : 'bg-white border-amber-600 text-amber-800 shadow-xl'} border-l-4 p-5 text-[10px] font-black animate-in fade-in slide-in-from-right-10 duration-500 uppercase tracking-tighter w-80 rounded-r-lg`;
  toast.innerHTML = `<div class="flex flex-col gap-1"><span class="${isDark ? 'text-slate-600' : 'text-slate-400'} text-[8px] tracking-[0.4em]">SISTEMA:</span><span>${msg}</span></div>`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.classList.add('animate-out', 'fade-out', 'slide-out-to-right-10');
    setTimeout(() => toast.remove(), 500);
  }, 4000);
}

// Global scope exposures
(window as any).showToast = showToast;
(window as any).classify = classify;
(window as any).goToPhase = goToPhase;
(window as any).resetClassification = resetClassification;
(window as any).resetApp = resetApp;
(window as any).handleObjectClassification = handleObjectClassification;
(window as any).focusObject = focusObject;
(window as any).closeObjectDetail = closeObjectDetail;
(window as any).submitPlanetDiscovery = submitPlanetDiscovery;
(window as any).handleDragStart = handleDragStart;
(window as any).handleDragOver = handleDragOver;
(window as any).handleDrop = handleDrop;
