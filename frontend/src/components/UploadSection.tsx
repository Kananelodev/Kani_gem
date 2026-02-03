import React, { useState, useRef } from 'react';
import { Upload, MessageSquare, ArrowRight } from 'lucide-react';

interface UploadSectionProps {
    onAnalyze: (audio: File, text: string) => void;
    isLoading: boolean;
}

export const UploadSection: React.FC<UploadSectionProps> = ({ onAnalyze, isLoading }) => {
    const [audioFile, setAudioFile] = useState<File | null>(null);
    const [textContext, setTextContext] = useState('');
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setAudioFile(e.target.files[0]);
        }
    };

    const handleSubmit = () => {
        if (audioFile) {
            onAnalyze(audioFile, textContext);
        }
    };

    return (
        <div className="bg-white p-8 rounded-2xl shadow-xl max-w-2xl mx-auto space-y-8">
            <div className="text-center space-y-2">
                <h2 className="text-2xl font-bold text-gray-900">Start Analysis</h2>
                <p className="text-gray-500">Upload your conversation audio and any text context.</p>
            </div>

            <div
                className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-colors ${audioFile ? 'border-primary bg-primary/5' : 'border-gray-200 hover:border-primary/50'
                    }`}
                onClick={() => fileInputRef.current?.click()}
            >
                <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    className="hidden"
                    accept="audio/*"
                />
                <div className="flex flex-col items-center gap-4">
                    <div className="p-4 bg-primary/10 rounded-full text-primary">
                        <Upload size={24} />
                    </div>
                    {audioFile ? (
                        <div>
                            <p className="font-semibold text-gray-900">{audioFile.name}</p>
                            <p className="text-sm text-gray-500">{(audioFile.size / 1024 / 1024).toFixed(2)} MB</p>
                        </div>
                    ) : (
                        <div>
                            <p className="font-semibold text-gray-900">Upload Recording</p>
                            <p className="text-sm text-gray-500">MP3, M4A, WAV supported</p>
                        </div>
                    )}
                </div>
            </div>

            <div className="space-y-4">
                <div className="flex items-center gap-2 text-gray-900 font-semibold">
                    <MessageSquare size={20} />
                    <h3>Text Context (Optional)</h3>
                </div>
                <textarea
                    value={textContext}
                    onChange={(e) => setTextContext(e.target.value)}
                    placeholder="Paste related emails, texts, or context here..."
                    className="w-full p-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary focus:border-transparent outline-none min-h-[120px] resize-none"
                />
            </div>

            <button
                onClick={handleSubmit}
                disabled={!audioFile || isLoading}
                className="w-full py-4 bg-gray-900 text-white rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
                {isLoading ? (
                    <span>Analyzing...</span>
                ) : (
                    <>
                        <span>Reveal Misalignment</span>
                        <ArrowRight size={20} />
                    </>
                )}
            </button>
        </div>
    );
};
