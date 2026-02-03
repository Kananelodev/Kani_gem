import React from 'react';
import type { AnalysisResult } from '../types';
import { CheckCircle2, AlertCircle } from 'lucide-react';

interface AnalysisViewProps {
    result: AnalysisResult;
    onReset: () => void;
}

export const AnalysisView: React.FC<AnalysisViewProps> = ({ result, onReset }) => {
    return (
        <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
            {/* Header Score */}
            <div className="text-center space-y-2">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-gray-900 text-white rounded-full text-sm font-medium">
                    Analysis Complete
                </div>
                <h2 className="text-4xl font-bold text-gray-900">
                    {result.alignment_score ? `${result.alignment_score}% Alignment` : "Analysis Result"}
                </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
                {/* Intent */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 space-y-4">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">A</div>
                        <h3 className="font-semibold text-gray-900">What You Meant</h3>
                    </div>
                    <p className="text-gray-600 leading-relaxed">
                        {result.intent}
                    </p>
                </div>

                {/* Interpretation */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 space-y-4">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 font-bold">B</div>
                        <h3 className="font-semibold text-gray-900">What They Heard</h3>
                    </div>
                    <p className="text-gray-600 leading-relaxed">
                        {result.interpretation}
                    </p>
                </div>
            </div>

            {/* Misalignment Points */}
            <div className="bg-amber-50 rounded-2xl p-8 border border-amber-100">
                <h3 className="flex items-center gap-2 font-bold text-amber-900 mb-6">
                    <AlertCircle className="text-amber-600" />
                    Detected Misalignments
                </h3>
                <div className="space-y-4">
                    {result.misalignment_points.map((point, idx) => (
                        <div key={idx} className="flex gap-4 p-4 bg-white/50 rounded-xl">
                            <span className="flex-shrink-0 w-6 h-6 rounded-full bg-amber-200 text-amber-800 flex items-center justify-center text-sm font-bold">
                                {idx + 1}
                            </span>
                            <p className="text-amber-900">{point}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Clarification */}
            <div className="bg-green-50 rounded-2xl p-8 border border-green-100">
                <h3 className="flex items-center gap-2 font-bold text-green-900 mb-6">
                    <CheckCircle2 className="text-green-600" />
                    Recommended Clarification
                </h3>
                <div className="bg-white p-6 rounded-xl border border-green-200 shadow-sm">
                    <p className="text-lg font-medium text-gray-800">
                        "{result.suggested_clarification}"
                    </p>
                </div>
            </div>

            <div className="text-center pt-8">
                <button
                    onClick={onReset}
                    className="text-gray-500 hover:text-gray-900 font-medium transition-colors"
                >
                    Analyze Another Conversation
                </button>
            </div>
        </div>
    );
};
