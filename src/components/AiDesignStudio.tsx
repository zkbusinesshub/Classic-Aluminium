/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from 'react';
import { 
  Sparkles, 
  Send, 
  HelpCircle, 
  Image as ImageIcon, 
  Cpu, 
  Compass, 
  Layers, 
  ExternalLink,
  MessageSquare,
  Globe,
  Loader2
} from 'lucide-react';

export default function AiDesignStudio() {
  // Image Generator States
  const [prompt, setPrompt] = useState('An elegant modular kitchen with deep royal blue cabinets, warm gold aluminium profile handles, and a high-gloss white quartz slab, realistic interior design photo');
  const [category, setCategory] = useState('kitchen');
  const [size, setSize] = useState('2K');
  const [generatingImage, setGeneratingImage] = useState(false);
  const [generatedImageUrl, setGeneratedImageUrl] = useState('https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80&w=1200');
  const [imageMeta, setImageMeta] = useState<any>({
    prompt: 'Wood-textured custom modular kitchen design template',
    dimensions: '2048 x 2048 Pixels',
    size: '2K Resolution',
    source: 'Designer Sample'
  });

  // Chat States
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState<Array<{ sender: 'user' | 'bot', text: string, sources?: Array<{ title: string, uri: string }> }>>([
    {
      sender: 'bot',
      text: "Hello! I am your Classic Aluminium Design and Engineering Assistant. How can I help you today? You can ask me about regional cost estimates, structural properties of safety glass, or request advice on designing your new office cabin partitions!"
    }
  ]);
  const [sendingChat, setSendingChat] = useState(false);
  
  // Advanced AI controls
  const [useThinking, setUseThinking] = useState(true);
  const [useGrounding, setUseGrounding] = useState(true);

  // Trigger Image Generation
  const handleGenerateImage = async (e: FormEvent) => {
    e.preventDefault();
    if (!prompt) return;

    setGeneratingImage(true);
    try {
      const response = await fetch('/api/generate-design', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          prompt,
          category,
          size
        })
      });

      if (!response.ok) {
        throw new Error('Server error generating image');
      }

      const data = await response.json();
      if (data.imageUrl) {
        setGeneratedImageUrl(data.imageUrl);
        setImageMeta({
          prompt: data.prompt,
          dimensions: `${data.dimensions?.w} x ${data.dimensions?.h} Pixels`,
          size: `${data.size} HD Resolution`,
          source: data.source
        });
      }
    } catch (err) {
      console.error('Image Generation Error:', err);
    } finally {
      setGeneratingImage(false);
    }
  };

  // Trigger Chat Session
  const handleSendChat = async (e: FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userText = chatInput.trim();
    setChatInput('');
    setChatMessages(prev => [...prev, { sender: 'user', text: userText }]);
    setSendingChat(true);

    try {
      const conversation = [...chatMessages, { sender: 'user', text: userText }].map(msg => ({
        role: msg.sender === 'user' ? 'user' : 'model',
        content: msg.text
      }));

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          messages: conversation,
          useThinking,
          useGrounding
        })
      });

      if (!response.ok) {
        throw new Error('Server chat error');
      }

      const data = await response.json();
      setChatMessages(prev => [
        ...prev, 
        { 
          sender: 'bot', 
          text: data.content,
          sources: data.sources || []
        }
      ]);
    } catch (err) {
      console.error('Chat AI Error:', err);
      setChatMessages(prev => [
        ...prev,
        {
          sender: 'bot',
          text: 'I apologize, but I am currently running into connection difficulties. Please check your Gemini API configuration or call Sajid Pathan directly at +91 8639936090 for support!'
        }
      ]);
    } finally {
      setSendingChat(false);
    }
  };

  return (
    <div id="ai-design-studio-page" className="py-24 bg-slate-950 text-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-yellow-400/10 border border-yellow-400/20 rounded-full text-yellow-400 font-mono text-xs uppercase font-semibold">
            <Cpu className="w-3.5 h-3.5" />
            Next-Gen AI Studio
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            AI Architect & Assistant
          </h2>
          <p className="text-slate-400 text-sm">
            Leverage Google Gemini 3.1 Pro High-Thinking Models to generate high-resolution custom aluminium designs, calculate specifications, and get search-grounded answers.
          </p>
        </div>

        {/* Studio Grid layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left panel: Imagen 3 Design Render Generator */}
          <div className="lg:col-span-6 bg-slate-900/40 border border-slate-850 p-6 sm:p-8 rounded-3xl backdrop-blur-md shadow-xl space-y-6">
            <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
              <ImageIcon className="w-5 h-5 text-yellow-400" />
              <h3 className="text-lg font-bold">Architectural Design Generator</h3>
            </div>

            <form onSubmit={handleGenerateImage} className="space-y-4">
              <div>
                <label className="block text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest mb-1.5">Design Prompt</label>
                <textarea
                  rows={3}
                  value={prompt}
                  onChange={e => setPrompt(e.target.value)}
                  placeholder="Describe your sliding window, modular kitchen, glass partition..."
                  className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500 rounded-xl px-4 py-3 text-white text-xs sm:text-sm outline-none transition-colors"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest mb-1.5">Category</label>
                  <select
                    value={category}
                    onChange={e => setCategory(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500 rounded-xl px-4 py-3 text-white text-xs sm:text-sm outline-none transition-colors appearance-none"
                  >
                    <option value="kitchen">Modular Kitchen</option>
                    <option value="window">Sliding Window</option>
                    <option value="door">Glass Slider Door</option>
                    <option value="partition">Glass Partition</option>
                    <option value="cladding">ACP Facade Cladding</option>
                    <option value="railing">Balcony Railing</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest mb-1.5">Target Size</label>
                  <div className="flex bg-slate-950 border border-slate-800 rounded-xl p-1 justify-between">
                    {['1K', '2K', '4K'].map((resOption) => (
                      <button
                        key={resOption}
                        type="button"
                        onClick={() => setSize(resOption)}
                        className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${
                          size === resOption
                            ? 'bg-blue-600 text-white shadow'
                            : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        {resOption}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={generatingImage}
                className="w-full py-4 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold rounded-xl text-xs sm:text-sm shadow-md transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {generatingImage ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Generating Render ({size})...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5 text-yellow-400" />
                    Generate Custom Design
                  </>
                )}
              </button>
            </form>

            {/* Generated Design Display */}
            <div className="border border-slate-800 rounded-2xl overflow-hidden bg-slate-950 aspect-video relative flex items-center justify-center shadow-inner group">
              <img
                src={generatedImageUrl}
                alt="AI Generated Fabrication Design"
                className={`w-full h-full object-cover object-center ${generatingImage ? 'opacity-20 blur-sm' : 'opacity-100'} transition-all duration-500`}
                referrerPolicy="no-referrer"
              />
              {generatingImage && (
                <div className="absolute inset-0 flex flex-col items-center justify-center space-y-2">
                  <span className="text-yellow-400 font-mono text-[10px] tracking-widest uppercase animate-pulse">Imagen 3.0 Rendering...</span>
                  <p className="text-xs text-slate-400 text-center max-w-xs px-4">Polishing joints, applying anodized finishes, reflecting custom glass layers...</p>
                </div>
              )}
            </div>

            {/* Image meta specifications details */}
            <div className="grid grid-cols-2 gap-4 bg-slate-950 p-4 rounded-xl border border-slate-850 text-xs text-slate-400">
              <div>
                <strong className="text-white block">Resolution:</strong>
                <span className="font-mono">{imageMeta.dimensions}</span>
              </div>
              <div>
                <strong className="text-white block">Engine Source:</strong>
                <span>{imageMeta.source}</span>
              </div>
            </div>
          </div>

          {/* Right panel: Grounded AI Consultant Chat Widget */}
          <div className="lg:col-span-6 bg-slate-900/40 border border-slate-850 rounded-3xl backdrop-blur-md shadow-xl overflow-hidden flex flex-col h-[700px] justify-between">
            
            {/* Header info bar */}
            <div className="bg-slate-950 p-6 border-b border-slate-850 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-blue-500/10 rounded-xl border border-blue-500/25 text-blue-400">
                  <MessageSquare className="w-5 h-5 animate-pulse" />
                </div>
                <div>
                  <h3 className="font-bold text-white text-base">Sales & Tech Consultant</h3>
                  <p className="text-[10px] font-mono text-slate-400">Powered by Google Workspace AI</p>
                </div>
              </div>

              {/* Advanced toggle switches */}
              <div className="flex gap-2 text-xs">
                <button
                  onClick={() => setUseGrounding(!useGrounding)}
                  className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 font-semibold transition-all border ${
                    useGrounding 
                      ? 'bg-blue-600/10 border-blue-500 text-blue-400' 
                      : 'border-slate-800 text-slate-500 bg-slate-950'
                  }`}
                  title="Enables live Google Search maps/rates citations"
                >
                  <Globe className="w-3.5 h-3.5" />
                  Search
                </button>
                <button
                  onClick={() => setUseThinking(!useThinking)}
                  className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 font-semibold transition-all border ${
                    useThinking 
                      ? 'bg-yellow-400/10 border-yellow-500 text-yellow-400' 
                      : 'border-slate-800 text-slate-500 bg-slate-950'
                  }`}
                  title="Enables Deep Thinking mode for complex blueprints"
                >
                  <Cpu className="w-3.5 h-3.5" />
                  High Think
                </button>
              </div>
            </div>

            {/* Chat message listing scrollpane */}
            <div className="p-6 flex-1 overflow-y-auto space-y-4 bg-slate-950/20 custom-scrollbar">
              {chatMessages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-5 py-3.5 text-xs sm:text-sm leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-blue-600 text-white rounded-tr-none'
                        : 'bg-slate-900 border border-slate-800 text-slate-200 rounded-tl-none'
                    }`}
                  >
                    {/* Message content text */}
                    <div className="whitespace-pre-line">{msg.text}</div>

                    {/* Citations/References Sources links tray */}
                    {msg.sources && msg.sources.length > 0 && (
                      <div className="mt-3 pt-2 border-t border-slate-800/80 text-[10px] space-y-1.5">
                        <span className="text-yellow-400 font-mono uppercase tracking-widest font-bold block">Grounded Search Sources:</span>
                        <div className="flex flex-wrap gap-2">
                          {msg.sources.map((source, sIdx) => (
                            <a
                              key={sIdx}
                              href={source.uri}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 text-blue-400 hover:text-blue-300 bg-slate-950 border border-slate-800 px-2 py-1 rounded-lg transition-all"
                            >
                              <span>{source.title.slice(0, 15)}...</span>
                              <ExternalLink className="w-2.5 h-2.5" />
                            </a>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {sendingChat && (
                <div className="flex justify-start">
                  <div className="bg-slate-900 border border-slate-800 rounded-2xl rounded-tl-none px-5 py-4 flex items-center gap-3">
                    <Loader2 className="w-4 h-4 animate-spin text-blue-400" />
                    <span className="text-xs text-slate-400 font-mono tracking-wider animate-pulse">
                      {useThinking ? 'Gemini 3.1 is thinking deeply...' : 'Gemini is retrieving info...'}
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Chat bottom typing input panel */}
            <form onSubmit={handleSendChat} className="p-4 bg-slate-950 border-t border-slate-850 flex gap-2">
              <input
                type="text"
                value={chatInput}
                onChange={e => setChatInput(e.target.value)}
                placeholder="Ask about 12mm office partitions, modular kitchen prices, location..."
                className="flex-1 bg-slate-900 border border-slate-800 focus:border-blue-500 rounded-xl px-4 py-3.5 text-xs sm:text-sm text-white outline-none transition-colors"
              />
              <button
                type="submit"
                disabled={sendingChat || !chatInput.trim()}
                className="px-5 py-3.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl shadow-md transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>

          </div>

        </div>

      </div>
    </div>
  );
}
