
import React, { useState } from 'react';
import { ClipboardList, Info, Send, CheckCircle } from 'lucide-react';

const SkipKitchen: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  };

  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto py-12 text-center animate-in zoom-in duration-300">
        <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle size={40} />
        </div>
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Request Submitted!</h2>
        <p className="text-slate-500 mb-8">Your skip duty request has been sent to the food coordinator for approval. You will be notified soon.</p>
        <button 
          onClick={() => setSubmitted(false)}
          className="px-6 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors"
        >
          Submit Another Request
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h2 className="text-3xl font-bold text-slate-900">Skip Kitchen Duty</h2>
        <p className="text-slate-500 mt-1">Submit a request to skip your kitchen turn</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="bg-blue-600 px-6 py-4 text-white flex items-center gap-2">
              <ClipboardList size={20} />
              <h3 className="font-semibold text-lg">Skip Request Form</h3>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-6">
              <p className="text-sm text-slate-500 bg-slate-50 p-3 rounded-lg border border-slate-100">
                Fill out this form if you need to skip your kitchen duty. The food coordinator will be notified.
              </p>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">Your Name</label>
                  <input 
                    required
                    type="text" 
                    placeholder="Enter your full name" 
                    className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">Date to Skip</label>
                  <input 
                    required
                    type="date" 
                    className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">Reason</label>
                  <textarea 
                    required
                    rows={4}
                    placeholder="Please explain why you need to skip kitchen duty..." 
                    className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
                  ></textarea>
                </div>
              </div>

              <button 
                type="submit" 
                disabled={loading}
                className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition-colors shadow-sm flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {loading ? 'Submitting...' : (
                  <>
                    <Send size={18} />
                    Submit Request
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-orange-50 border border-orange-200 rounded-xl p-6">
            <h4 className="flex items-center gap-2 text-orange-800 font-bold mb-4">
              <Info size={18} />
              Important Notes
            </h4>
            <ul className="text-sm text-orange-700 space-y-3 list-disc pl-5">
              <li>Submit requests at least 24 hours in advance.</li>
              <li>Valid reasons include medical emergencies, travel, etc.</li>
              <li>You may be asked to swap with another team member.</li>
              <li>Frequent skip requests may require coordinator approval.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SkipKitchen;
