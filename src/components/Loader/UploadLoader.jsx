import React from "react";

export default function UploadLoader({ progress, message }) {
    return (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
            <div className="bg-white rounded-2xl shadow-2xl p-8 w-[420px]">

                <h2 className="text-2xl font-semibold text-slate-800">
                    Publishing Post
                </h2>

                <p className="text-slate-500 mt-2">
                    {message}
                </p>

                <div className="mt-6 w-full bg-slate-200 rounded-full h-3 overflow-hidden">
                    <div
                        className="bg-blue-600 h-full rounded-full transition-all duration-500"
                        style={{ width: `${progress}%` }}
                    />
                </div>

                <p className="mt-4 text-right font-semibold text-blue-600">
                    {progress}%
                </p>
            </div>
        </div>
    );
}