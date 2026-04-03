import { useState, useMemo } from 'react';
import { Search, Code2, Info, Copy, Check, Filter, ExternalLink } from 'lucide-react';
import { lensData } from './data';

interface OpDef {
  name: string;
  url: string | null;
  typeSignature?: string;
}

interface Operator {
  combinators: OpDef[];
  combinatorsWithResult: OpDef[];
  stateful: OpDef[];
  statefulWithResult: OpDef[];
  notes: string;
  noteLinks: OpDef[];
}

interface Section {
  sectionName: string;
  url: string | null;
  operators: Operator[];
}

function splitOuterArrows(typeStr: string): string[] {
  const parts: string[] = [];
  let depth = 0;
  let currentPart = '';
  
  for (let i = 0; i < typeStr.length; i++) {
    const char = typeStr[i];
    if (char === '(') depth++;
    else if (char === ')') depth--;
    
    if (depth === 0 && char === '-' && typeStr[i+1] === '>') {
      parts.push(currentPart.trim());
      currentPart = '';
      i++; // skip '>'
    } else {
      currentPart += char;
    }
  }
  parts.push(currentPart.trim());
  return parts.filter(Boolean);
}

function parseTypeSignature(sig: string) {
  if (!sig) return null;
  
  // Remove trailing "Source" if present
  sig = sig.replace(/\s+Source$/, '').trim();
  
  let name = '';
  let constraints = '';
  let type = '';
  let infix = '';
  
  // 1. Split by ::
  const doubleColonIdx = sig.indexOf('::');
  if (doubleColonIdx !== -1) {
    name = sig.substring(0, doubleColonIdx).trim();
    sig = sig.substring(doubleColonIdx + 2).trim();
  } else {
    type = sig;
    const typeParts = splitOuterArrows(type);
    return { name, constraints, type, typeParts, infix };
  }
  
  // 2. Look for infix at the end
  const infixMatch = sig.match(/\s+(infix[lr]?\s+\d+)$/);
  if (infixMatch) {
    infix = infixMatch[1];
    sig = sig.substring(0, sig.length - infixMatch[0].length).trim();
  }
  
  // 3. Split by =>
  let depth = 0;
  let fatArrowIdx = -1;
  for (let i = 0; i < sig.length - 1; i++) {
    if (sig[i] === '(') depth++;
    else if (sig[i] === ')') depth--;
    else if (depth === 0 && sig[i] === '=' && sig[i+1] === '>') {
      fatArrowIdx = i;
      break;
    }
  }
  
  if (fatArrowIdx !== -1) {
    constraints = sig.substring(0, fatArrowIdx).trim();
    type = sig.substring(fatArrowIdx + 2).trim();
  } else {
    type = sig;
  }
  
  const typeParts = splitOuterArrows(type);
  
  return { name, constraints, type, typeParts, infix };
}

export default function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSection, setSelectedSection] = useState<string>('All');
  const [copiedText, setCopiedText] = useState<string | null>(null);

  const sections = useMemo(() => ['All', ...lensData.sections.map(s => s.sectionName)], []);

  const filteredData = useMemo(() => {
    return lensData.sections
      .filter(section => selectedSection === 'All' || section.sectionName === selectedSection)
      .map(section => ({
        ...section,
        operators: section.operators.filter(op => {
          const searchLower = searchTerm.toLowerCase();
          const matchOpDef = (def: OpDef) => 
            def.name.toLowerCase().includes(searchLower) || 
            (def.typeSignature && def.typeSignature.toLowerCase().includes(searchLower));
            
          return (
            op.notes.toLowerCase().includes(searchLower) ||
            op.combinators.some(matchOpDef) ||
            op.combinatorsWithResult.some(matchOpDef) ||
            op.stateful.some(matchOpDef) ||
            op.statefulWithResult.some(matchOpDef)
          );
        })
      }))
      .filter(section => section.operators.length > 0);
  }, [searchTerm, selectedSection]);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(text);
    setTimeout(() => setCopiedText(null), 2000);
  };

  const renderTypeSignature = (parsed: ReturnType<typeof parseTypeSignature>, rawSig: string) => {
    if (!parsed) return <div className="text-xs font-mono text-slate-500 bg-slate-100 px-2 py-1.5 rounded border border-slate-200 overflow-x-auto whitespace-nowrap">{rawSig}</div>;

    return (
      <div className="text-xs font-mono bg-slate-100 px-3 py-2 rounded border border-slate-200 overflow-x-auto whitespace-nowrap flex flex-col gap-1">
        {parsed.constraints ? (
          <>
            <div className="text-amber-700">:: {parsed.constraints}</div>
            <div className="text-slate-700">=&gt; {parsed.typeParts[0]}</div>
          </>
        ) : (
          <div className="text-slate-700">:: {parsed.typeParts[0]}</div>
        )}
        {parsed.typeParts.slice(1).map((part, i) => (
          <div key={i} className="text-slate-700">-&gt; {part}</div>
        ))}
      </div>
    );
  };

  const renderOperatorBadge = (op: OpDef, type: 'combinator' | 'stateful' | 'result') => {
    const colors = {
      combinator: 'bg-blue-100 text-blue-800 border-blue-200 hover:bg-blue-200',
      stateful: 'bg-purple-100 text-purple-800 border-purple-200 hover:bg-purple-200',
      result: 'bg-emerald-100 text-emerald-800 border-emerald-200 hover:bg-emerald-200'
    };

    const parsedSig = op.typeSignature ? parseTypeSignature(op.typeSignature) : null;

    return (
      <div key={op.name} className="flex flex-col gap-1.5 w-full">
        <div className="flex items-center gap-2">
          <button
            onClick={() => handleCopy(op.name)}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-sm font-mono border transition-colors ${colors[type]}`}
            title="Click to copy"
          >
            {op.name}
            {copiedText === op.name ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3 opacity-50" />}
          </button>
          {op.url && (
            <a 
              href={op.url} 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-indigo-500 transition-colors"
              title="View documentation"
            >
              <ExternalLink className="w-4 h-4" />
            </a>
          )}
          {parsedSig?.infix && (
            <span className="text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded text-[10px] uppercase tracking-wider border border-emerald-100">
              {parsedSig.infix}
            </span>
          )}
        </div>
        {op.typeSignature && renderTypeSignature(parsedSig, op.typeSignature)}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-indigo-100 text-indigo-600 rounded-lg">
                <Code2 className="w-6 h-6" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Haskell Lens Playground</h1>
                <p className="text-sm text-slate-500">Interactive cheat sheet for Control.Lens operators</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search operators, types, notes..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full sm:w-64 pl-9 pr-4 py-2 bg-slate-100 border-transparent focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 rounded-lg text-sm transition-all outline-none"
                />
              </div>
              
              <div className="relative">
                <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <select
                  value={selectedSection}
                  onChange={(e) => setSelectedSection(e.target.value)}
                  className="w-full sm:w-48 pl-9 pr-8 py-2 bg-slate-100 border-transparent focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 rounded-lg text-sm appearance-none outline-none cursor-pointer"
                >
                  {sections.map(section => (
                    <option key={section} value={section}>{section}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {filteredData.length === 0 ? (
          <div className="text-center py-20">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-slate-100 mb-4">
              <Search className="w-8 h-8 text-slate-400" />
            </div>
            <h3 className="text-lg font-medium text-slate-900">No operators found</h3>
            <p className="text-slate-500 mt-1">Try adjusting your search or filter criteria.</p>
          </div>
        ) : (
          <div className="space-y-10">
            {filteredData.map((section, idx) => (
              <section key={idx} className="animate-in fade-in slide-in-from-bottom-4 duration-500" style={{ animationFillMode: 'both', animationDelay: `${idx * 100}ms` }}>
                <h2 className="text-xl font-semibold text-slate-800 mb-4 flex items-center gap-2">
                  <span className="w-2 h-6 bg-indigo-500 rounded-full"></span>
                  {section.url ? (
                    <a href={section.url} target="_blank" rel="noopener noreferrer" className="hover:text-indigo-600 transition-colors flex items-center gap-2">
                      {section.sectionName}
                      <ExternalLink className="w-4 h-4 text-slate-400" />
                    </a>
                  ) : (
                    section.sectionName
                  )}
                </h2>
                
                <div className="grid grid-cols-1 gap-6">
                  {section.operators.map((op, opIdx) => (
                    <div key={opIdx} className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition-shadow">
                      <div className="flex items-start gap-3 mb-6">
                        <Info className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                        <p className="text-slate-700 text-base leading-relaxed">{op.notes}</p>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                        <div>
                          {op.combinators.length > 0 && (
                            <>
                              <h4 className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-3">Combinator</h4>
                              <div className="flex flex-col gap-3">
                                {op.combinators.map(c => renderOperatorBadge(c, 'combinator'))}
                              </div>
                            </>
                          )}
                        </div>

                        <div>
                          {op.combinatorsWithResult.length > 0 && (
                            <>
                              <h4 className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-3">With Result</h4>
                              <div className="flex flex-col gap-3">
                                {op.combinatorsWithResult.map(c => renderOperatorBadge(c, 'result'))}
                              </div>
                            </>
                          )}
                        </div>

                        <div>
                          {op.stateful.length > 0 && (
                            <>
                              <h4 className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-3">Stateful</h4>
                              <div className="flex flex-col gap-3">
                                {op.stateful.map(c => renderOperatorBadge(c, 'stateful'))}
                              </div>
                            </>
                          )}
                        </div>

                        <div>
                          {op.statefulWithResult.length > 0 && (
                            <>
                              <h4 className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-3">Stateful Res</h4>
                              <div className="flex flex-col gap-3">
                                {op.statefulWithResult.map(c => renderOperatorBadge(c, 'result'))}
                              </div>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
