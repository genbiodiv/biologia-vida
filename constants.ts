
import { Definition, SemanticGroup, PlanetScenario } from './types';

export const ALL_DEFINITIONS: Definition[] = [
  { id: 1, author: "Aristóteles", text: "Nutrición, crecimiento y decadencia por sí mismo.", groups: ["MATERIA", "QUÍMICA", "SISTEMA"] },
  { id: 2, author: "Oparin (1961)", text: "Sistemas capaces de replicación y mutación.", groups: ["REPRODUCCIÓN", "EVOLUCIÓN", "SISTEMA"] },
  { id: 3, author: "NASA (1994)", text: "Sistemas químicos autorregulados capaces de evolucionar darwinianamente.", groups: ["QUÍMICA", "SISTEMA", "EVOLUCIÓN"] },
  { id: 4, author: "Schrödinger (1944)", text: "Sistemas que se alimentan de entropía negativa.", groups: ["ENERGÍA", "SISTEMA", "COMPLEJIDAD"] },
  { id: 5, author: "Sagan", text: "Sistema capaz de evolución mediante selección natural.", groups: ["SISTEMA", "EVOLUCIÓN"] },
  { id: 6, author: "Dawkins", text: "Máquina de supervivencia para genes autorreplicantes.", groups: ["REPRODUCCIÓN", "SISTEMA", "COMPLEJIDAD"] },
  { id: 7, author: "Lovelock", text: "Entidad que mantiene condiciones constantes en su entorno.", groups: ["ENTORNO", "SISTEMA"] },
  { id: 8, author: "Maturana/Varela", text: "Sistemas autopoyéticos que producen sus propios componentes.", groups: ["REPRODUCCIÓN", "SISTEMA"] },
  { id: 9, author: "Bernal", text: "Manifestación parcial de la energía libre en un medio material.", groups: ["ENERGÍA", "MATERIA"] },
  { id: 10, author: "Koshland", text: "Programa de regeneración, adaptabilidad y energía.", groups: ["COMPLEJIDAD", "EVOLUCIÓN", "ENERGÍA"] },
  { id: 11, author: "Definición Genérica A", text: "Cualquier sistema capaz de reproducción, herencia y variación.", groups: ["REPRODUCCIÓN", "EVOLUCIÓN", "SISTEMA"] },
  { id: 12, author: "Definición Genérica B", text: "Cualquier sistema con la capacidad de metabolizar y reproducirse.", groups: ["QUÍMICA", "REPRODUCCIÓN", "SISTEMA"] },
  { id: 13, author: "Definición Genérica C", text: "Un sistema material capaz de evolución por selección natural.", groups: ["MATERIA", "EVOLUCIÓN", "SISTEMA"] },
  { id: 14, author: "Enfoque Dinámico", text: "Sistemas dinámicos estables con herencia.", groups: ["SISTEMA", "REPRODUCCIÓN"] },
  { id: 15, author: "Ganti", text: "Unidad con metabolismo, replicación y membrana.", groups: ["QUÍMICA", "REPRODUCCIÓN", "SISTEMA"] },
  { id: 16, author: "Enfoque Informacional", text: "Complejidad organizada con capacidad de autorreproducción.", groups: ["COMPLEJIDAD", "REPRODUCCIÓN", "SISTEMA"] },
  { id: 17, author: "Ciberbiología", text: "La vida como un sistema que se automantiene.", groups: ["SISTEMA"] },
  { id: 18, author: "Metabolismo Central", text: "Sistemas con procesos metabólicos activos.", groups: ["QUÍMICA"] },
  { id: 19, author: "Termodinámica", text: "La vida como una estructura capaz de disipar energía.", groups: ["ENERGÍA", "SISTEMA"] },
  { id: 20, author: "Genética Molecular", text: "Un sistema con almacenamiento de información genética.", groups: ["COMPLEJIDAD", "REPRODUCCIÓN"] },
  { id: 21, author: "Ontogenia", text: "Sistemas con crecimiento y desarrollo programado.", groups: ["COMPLEJIDAD", "CAPACIDAD"] },
  { id: 22, author: "Sistemas Jerárquicos", text: "La vida como una jerarquía de sistemas biológicos.", groups: ["SISTEMA"] },
  { id: 23, author: "Sensibilidad", text: "Entidades con capacidad de respuesta a estímulos externos.", groups: ["CAPACIDAD", "ENTORNO"] },
  { id: 24, author: "Adaptabilidad", text: "Sistemas con adaptabilidad al entorno.", groups: ["EVOLUCIÓN", "ENTORNO"] },
  { id: 25, author: "Reduccionismo Químico", text: "La vida como un fenómeno puramente químico.", groups: ["QUÍMICA"] },
  { id: 26, author: "Homeostasis", text: "Un sistema de retroalimentación negativa y homeostasis.", groups: ["SISTEMA"] },
  // Fixed ENTRADA to author
  { id: 27, author: "Flujo de Orden", text: "Sistemas de baja entropía mantenidos por el flujo de energía.", groups: ["ENERGÍA", "COMPLEJIDAD"] },
  { id: 28, author: "Replicación Autónoma", text: "Unidad biológica capaz de replicación autónoma.", groups: ["REPRODUCCIÓN", "SISTEMA"] },
  { id: 29, author: "Fenotipo/Genotipo", text: "Sistema que posee un genotipo y un fenotipo.", groups: ["COMPLEJIDAD", "MATERIA"] },
  { id: 30, author: "Emergentismo", text: "La vida como una propiedad emergente de la materia.", groups: ["MATERIA", "SISTEMA"] },
  { id: 31, author: "Mecánica Vital", text: "Sistemas que presentan irritabilidad y movimiento.", groups: ["CAPACIDAD"] },
  { id: 32, author: "Organización Orgánica", text: "Conjunto de moléculas orgánicas que se organizan para sobrevivir.", groups: ["QUÍMICA", "SISTEMA"] },
  { id: 33, author: "Ciclo Vital", text: "La vida definida por el crecimiento y la muerte.", groups: ["CAPACIDAD"] },
  { id: 34, author: "Herencia", text: "Sistemas que transfieren información de generación en generación.", groups: ["REPRODUCCIÓN", "COMPLEJIDAD"] },
  { id: 35, author: "Transformación", text: "La vida como un ciclo de transformación de energía y materia.", groups: ["ENERGÍA", "MATERIA"] },
  { id: 36, author: "Sistemas Abiertos", text: "Sistemas cerrados para la materia pero abiertos para la energía.", groups: ["MATERIA", "ENERGÍA"] },
  { id: 37, author: "Evolución Compleja", text: "Unidad capaz de evolucionar hacia una mayor complejidad.", groups: ["EVOLUCIÓN", "COMPLEJIDAD"] },
  { id: 38, author: "Programa Biológico", text: "La vida como un programa informático biológico.", groups: ["COMPLEJIDAD"] },
  { id: 39, author: "Teleonomía", text: "Sistemas que exhiben comportamiento teleonómico (con propósito).", groups: ["CAPACIDAD", "SISTEMA"] },
  { id: 40, author: "Citología", text: "Entidades con membranas semipermeables y metabolismo.", groups: ["MATERIA", "QUÍMICA"] },
  { id: 41, author: "Diferenciación", text: "La vida como un proceso de diferenciación celular.", groups: ["COMPLEJIDAD", "MATERIA"] },
  { id: 42, author: "Regeneración", text: "Sistemas con capacidad de reparación y regeneración.", groups: ["CAPACIDAD"] },
  { id: 43, author: "Espacio-Tiempo", text: "La vida como una forma de organización de la materia en el espacio-tiempo.", groups: ["MATERIA"] },
  { id: 44, author: "Mutabilidad", text: "Sistemas que producen copias con errores (mutaciones).", groups: ["REPRODUCCIÓN", "EVOLUCIÓN"] },
  { id: 45, author: "Autocatálisis", text: "La vida como un sistema catalítico autorreplicante.", groups: ["QUÍMICA", "REPRODUCCIÓN"] },
  { id: 46, author: "Consumo", text: "Entidades que consumen recursos ambientales para persistir.", groups: ["ENTORNO"] },
  { id: 47, author: "Resistencia", text: "La vida como una lucha contra la degradación física.", groups: ["ENERGÍA", "SISTEMA"] },
  { id: 48, author: "Coordinación", text: "Sistemas que integran funciones químicas y físicas coordinadas.", groups: ["QUÍMICA", "MATERIA"] },
  { id: 49, author: "Biósfera", text: "Unidad funcional de la biósfera.", groups: ["ENTORNO", "SISTEMA"] },
  { id: 50, author: "Síntesis", text: "Sistemas con capacidad de síntesis de proteínas y ácidos nucleicos.", groups: ["QUÍMICA", "COMPLEJIDAD"] },
  { id: 51, author: "Equilibrio Dinámico", text: "La vida como un estado de equilibrio dinámico.", groups: ["SISTEMA"] },
  { id: 52, author: "Darwinismo Puro", text: "Entidades que participan en la selección natural.", groups: ["EVOLUCIÓN"] },
  { id: 53, author: "Variabilidad", text: "Sistemas con herencia genética y variabilidad fenotípica.", groups: ["REPRODUCCIÓN", "EVOLUCIÓN"] },
  { id: 54, author: "Interacción", text: "La vida como una red de interacciones moleculares.", groups: ["QUÍMICA", "SISTEMA"] },
  { id: 55, author: "Trabajo Biológico", text: "Sistemas que transforman luz o químicos en trabajo biológico.", groups: ["ENERGÍA", "QUÍMICA"] },
  { id: 56, author: "Autorregulación", text: "Entidades con capacidad de autorregulación interna.", groups: ["SISTEMA"] }
];

export const TRIFONOV_GROUPS: SemanticGroup[] = [
  { name: 'SISTEMA', score: 155, description: "Propiedad organizativa de un conjunto de elementos interactuantes.", wikiUrl: "https://es.wikipedia.org/wiki/Sistema" },
  { name: 'MATERIA', score: 88, description: "Sustrato físico y tangible que ocupa espacio y posee masa.", wikiUrl: "https://es.wikipedia.org/wiki/Materia" },
  { name: 'QUÍMICA', score: 85, description: "Ciencia que estudia la composición y transformaciones de la materia biológica.", wikiUrl: "https://es.wikipedia.org/wiki/Qu%C3%ADmica" },
  { name: 'COMPLEJIDAD', score: 74, description: "Grado de información estructural y organización no trivial.", wikiUrl: "https://es.wikipedia.org/wiki/Complejidad" },
  { name: 'REPRODUCCIÓN', score: 63, description: "Proceso biológico que permite la creación de nuevos organismos.", wikiUrl: "https://es.wikipedia.org/wiki/Reproducci%C3%B3n" },
  { name: 'EVOLUCIÓN', score: 48, description: "Cambio en rasgos heredables de poblaciones biológicas a través de generaciones.", wikiUrl: "https://es.wikipedia.org/wiki/Evoluci%C3%B3n_biol%C3%B3gica" },
  { name: 'ENTORNO', score: 41, description: "Conjunto de valores naturales, sociales y culturales que existen en un lugar.", wikiUrl: "https://es.wikipedia.org/wiki/Medio_ambiente" },
  { name: 'ENERGÍA', score: 40, description: "Capacidad de realizar trabajo o causar cambios en un sistema físico.", wikiUrl: "https://es.wikipedia.org/wiki/Energ%C3%ADa" },
  { name: 'CAPACIDAD', score: 20, description: "Potencialidad o aptitud de un sistema para ejecutar funciones específicas.", wikiUrl: "https://es.wikipedia.org/wiki/Capacidad" }
];

export const PLANETS: PlanetScenario[] = [
  {
    name: "Aurelia-4",
    environment: "Un mundo de luz ambarina con ríos de metano líquido.",
    color: "from-amber-900/40 to-orange-800/20",
    objects: [
      { id: "a1", name: "Cristal Fractal", description: "Crece con formas geométricas perfectas. Se rompe y cada trozo vuelve a crecer exactamente igual al original.", isLife: false, x: 20, y: 30, icon: "💎" },
      { id: "a2", name: "Sopa de Polímeros", description: "Moléculas en el río que crean moldes de sí mismas. A veces el molde cambia un poco y la siguiente copia sale diferente.", isLife: true, x: 45, y: 70, icon: "🌊" },
      { id: "a3", name: "Tormenta Estática", description: "Remolinos de arena que duran siglos, pero nunca generan otros remolinos iguales.", isLife: false, x: 75, y: 25, icon: "🌪️" },
      { id: "a4", name: "Montaña Vibrante", description: "Grandes masas de roca que emiten un sonido constante por el viento.", isLife: false, x: 10, y: 80, icon: "⛰️" },
      { id: "a5", name: "Musgo de Silicio", description: "Manchas verdes que se expanden por la roca. Al ser analizado, se ve que guarda información de sus ancestros.", isLife: true, x: 60, y: 55, icon: "🌵" }
    ]
  },
  {
    name: "Glacies Prime",
    environment: "Un océano oculto bajo kilómetros de hielo eterno.",
    color: "from-blue-900/40 to-slate-800/20",
    objects: [
      { id: "b1", name: "Géiser de Vapor", description: "Expulsa calor del centro del planeta de forma rítmica.", isLife: false, x: 30, y: 15, icon: "💨" },
      { id: "b2", name: "Baba Térmica", description: "Sustancia viscosa cerca del calor que produce pequeñas esferas hijas con leves mutaciones.", isLife: true, x: 50, y: 85, icon: "🦠" },
      { id: "b3", name: "Escarcha Auto-ensamblante", description: "Hielo que forma patrones complejos pero siempre repite el mismo error estructural.", isLife: false, x: 80, y: 40, icon: "❄️" },
      { id: "b4", name: "Vórtice Abisal", description: "Corrientes marinas que mueven nutrientes de forma organizada.", isLife: false, x: 15, y: 50, icon: "🌀" },
      { id: "b5", name: "Cápsulas de Gas", description: "Burbujas que se dividen y adaptan su membrana al frío según la profundidad.", isLife: true, x: 65, y: 20, icon: "🫧" }
    ]
  },
  {
    name: "Neo-Tierra",
    environment: "Un laboratorio abandonado donde la tecnología y la química se han mezclado.",
    color: "from-emerald-900/40 to-teal-800/20",
    objects: [
      { id: "c1", name: "Sonda Von Neumann", description: "Máquina que fabrica copias perfectas de sí misma con metal reciclado.", isLife: false, x: 40, y: 30, icon: "🤖" },
      { id: "c2", name: "Nano-Enjambre", description: "Pequeñas máquinas que se reparan y mejoran sus algoritmos tras cada generación.", isLife: true, x: 25, y: 60, icon: "🐝" },
      { id: "c3", name: "Aceite Inteligente", description: "Fluido que reacciona a la luz pero no puede duplicarse.", isLife: false, x: 70, y: 75, icon: "🛢️" },
      { id: "c4", name: "Fibra Bio-óptica", description: "Cables que crecen como raíces y pasan información genética a nuevos brotes.", isLife: true, x: 85, y: 20, icon: "🌿" },
      { id: "c5", name: "Panel Solar Orgánico", description: "Células que absorben luz pero mueren sin dejar descendencia.", isLife: false, x: 10, y: 25, icon: "🔋" }
    ]
  }
];