
import React, { useState, useRef } from 'react';
import { Camera, Upload, Sparkles, Loader2, RefreshCw } from 'lucide-react';
import { editImageWithPrompt } from '../services/geminiService';

const ImageEditor: React.FC = () => {
  const [image, setImage] = useState<string | null>(null);
  const [editedImage, setEditedImage] = useState<string | null>(null);
  const [prompt, setPrompt] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [mimeType, setMimeType] = useState('image/png');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setMimeType(file.type);
      const reader = new FileReader();
      reader.onload = (event) => {
        const base64 = event.target?.result as string;
        setImage(base64);
        setEditedImage(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleEdit = async () => {
    if (!image || !prompt) return;
    setIsProcessing(true);
    try {
      const base64Data = image.split(',')[1];
      const result = await editImageWithPrompt(base64Data, prompt, mimeType);
      if (result) {
        setEditedImage(result);
      }
    } catch (error) {
      console.error("Image editing failed", error);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="glass-morphism p-8 rounded-3xl mt-12 border-t-4 border-purple-500">
      <div className="mb-6">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <Sparkles className="text-purple-400" /> Transform Your Digital Persona
        </h2>
        <p className="text-gray-400 mt-1">Use AI to edit your profile picture based on your personality vibe.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-4">
          <div className="relative group aspect-square rounded-2xl bg-slate-800 border-2 border-dashed border-slate-600 flex items-center justify-center overflow-hidden">
            {image ? (
              <img src={image} alt="Original" className="w-full h-full object-cover" />
            ) : (
              <div className="text-center p-6">
                <Upload className="mx-auto mb-4 text-slate-500" size={48} />
                <p className="text-slate-400">Upload a photo to begin</p>
              </div>
            )}
            <input 
              type="file" 
              ref={fileInputRef}
              onChange={handleFileChange}
              accept="image/*"
              className="hidden"
            />
            <button 
              onClick={() => fileInputRef.current?.click()}
              className="absolute bottom-4 right-4 bg-purple-600 hover:bg-purple-700 p-3 rounded-full shadow-lg"
            >
              <Camera size={20} />
            </button>
          </div>
          
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-400">Edit Prompt</label>
            <div className="flex gap-2">
              <input 
                type="text"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="e.g. 'Add a cyberpunk retro filter' or 'Make it moody'"
                className="flex-1 bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
              <button 
                onClick={handleEdit}
                disabled={!image || !prompt || isProcessing}
                className="bg-purple-600 hover:bg-purple-700 disabled:bg-slate-700 disabled:cursor-not-allowed px-6 py-3 rounded-xl font-bold flex items-center gap-2 transition-all"
              >
                {isProcessing ? <Loader2 className="animate-spin" /> : <Sparkles size={18} />}
                Apply
              </button>
            </div>
          </div>
        </div>

        <div className="aspect-square rounded-2xl bg-slate-800 border border-slate-700 flex items-center justify-center overflow-hidden relative">
          {isProcessing ? (
            <div className="text-center">
              <Loader2 className="animate-spin mx-auto text-purple-500 mb-2" size={40} />
              <p className="text-slate-400">Gemini is re-imagining...</p>
            </div>
          ) : editedImage ? (
            <img src={editedImage} alt="Edited" className="w-full h-full object-cover animate-in fade-in zoom-in duration-500" />
          ) : (
            <div className="text-slate-600 text-center p-6">
              <RefreshCw className="mx-auto mb-4" size={48} />
              <p>Your AI-enhanced persona will appear here</p>
            </div>
          )}
          {editedImage && (
            <a 
              href={editedImage} 
              download="personality-pic.png" 
              className="absolute bottom-4 right-4 bg-emerald-600 hover:bg-emerald-700 px-4 py-2 rounded-lg text-sm font-bold shadow-xl"
            >
              Download
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default ImageEditor;
