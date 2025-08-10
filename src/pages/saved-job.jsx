import React, { useEffect } from 'react';
import SupabaseClient from '@/utils/supabase';
import useFetch from '@/hooks/use-fetch';
import { Download, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { useSession } from '@clerk/clerk-react';
import { BarLoader } from 'react-spinners';

const SaveJobs = () => {
  const { fn: fetchApplications, data: applications = [], loading, error } = useFetch(async (token) => {
    const supabase = await SupabaseClient(token);
    const { data, error } = await supabase
      .from('applications')
      .select('id, name, resume_path, status, skills, education, experience, job:jobs ( title, location )')
      .order('created_at', { ascending: false });
      
    if (error) throw error;
    return data;
  });

  
  const { session, isLoaded } = useSession();

  useEffect(() => {
    if (isLoaded) {
      fetchApplications();
    }
  }, [isLoaded]);

  useEffect(() => {
    if (error) {
      toast.error(error.message || 'Gabim gjatë ngarkimit të aplikacioneve.');
    }
  }, [error]);

  
  const handleDownload = (url) => {
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.click();
  };

  const handleDelete = async (id) => {
    if (!window.confirm('A jeni i sigurt që doni ta fshini këtë aplikacion?')) return;

    try {
      if (!isLoaded || !session) {
        toast.error('Session nuk është gati. Provo sërish.');
        return;
      }
      const token = await session.getToken({ template: 'supabase' });
      const supabase = await SupabaseClient(token);
      const { error } = await supabase.from('applications').delete().eq('id', id);
      if (error) {
        toast.error('Gabim gjatë fshirjes: ' + error.message);
        return;
      }
      toast.success('Aplikacioni u fshi me sukses.');
      fetchApplications();
    } catch (err) {
      toast.error('Gabim gjatë fshirjes: ' + err.message);
    }
  };
    if (!isLoaded) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex items-center justify-center">
        <div className="text-center">
          <BarLoader className='mb-4' width={'300px'} color='#3b82f6' />
          <p className="text-slate-600">Loading amazing opportunities...</p>
        </div>
      </div>
    );
  }

  
  return (
    <div className="container mx-auto p-2 sm:p-4">
      <div className="flex items-center  text-3xl sm:text-5xl py-4 text-blue-600 font-bold">
        <h1>Applicants</h1>
      </div>
      {error && <div className="text-center py-10 text-red-600">Gabim: {error.message}</div>}
      <div className="overflow-x-auto rounded-lg shadow-md border border-gray-200 bg-white">
        <table className="min-w-full divide-y divide-gray-200 text-xs sm:text-sm">
          <thead className="bg-blue-600">
            <tr>
              <th className="px-2 py-2 sm:px-4 sm:py-3 text-center text-xs sm:text-sm font-semibold text-white uppercase tracking-wider">#</th>
              <th className="px-2 py-2 sm:px-4 sm:py-3 text-left font-semibold text-white uppercase tracking-wider">User Name</th>
              <th className="px-2 py-2 sm:px-4 sm:py-3 text-left font-semibold text-white uppercase tracking-wider hidden sm:table-cell">Education</th>
              <th className="px-2 py-2 sm:px-4 sm:py-3 text-left font-semibold text-white uppercase tracking-wider hidden md:table-cell">Experience</th>
              <th className="px-2 py-2 sm:px-4 sm:py-3 text-left font-semibold text-white uppercase tracking-wider hidden md:table-cell">Skills</th>
              <th className="px-2 py-2 sm:px-4 sm:py-3 text-left font-semibold text-white uppercase tracking-wider hidden sm:table-cell">Status</th>
              <th className="px-2 py-2 sm:px-4 sm:py-3 text-center font-semibold text-white uppercase tracking-wider">Resume</th>
              <th className="px-2 py-2 sm:px-4 sm:py-3 text-center font-semibold text-white uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {applications.map((applicant, index) => (
              <tr
                key={applicant.id || index}
                className={`${
                  index % 2 === 0 ? 'bg-gray-50' : 'bg-white'
                } hover:bg-blue-50 transition-colors`}
              >
                <td className="px-2 py-2 sm:px-4 sm:py-3 text-center font-medium">{index + 1}</td>
                <td className="px-2 py-2 sm:px-4 sm:py-3">{applicant.name}</td>
                <td className="px-2 py-2 sm:px-4 sm:py-3 hidden sm:table-cell">{applicant.education}</td>
                <td className="px-2 py-2 sm:px-4 sm:py-3 hidden md:table-cell">{applicant.experience}</td>
                <td className="px-2 py-2 sm:px-4 sm:py-3 hidden md:table-cell">{applicant.skills}</td>
                <td className="px-2 py-2 sm:px-4 sm:py-3 hidden sm:table-cell">{applicant.status}</td>
                <td className="px-2 py-2 sm:px-4 sm:py-3 text-center">
                  <button
                    onClick={() => handleDownload(applicant.resume_path)}
                    aria-label={`Download resume of ${applicant.name}`}
                    className="inline-flex text-blue-600 hover:text-blue-800 cursor-pointer transition-colors rounded-full p-1 hover:bg-blue-100 justify-center items-center"
                  >
                    <Download size={20} />
                  </button>
                </td>
                <td className="px-2 py-2 sm:px-4 sm:py-3 text-center">
                  <button
                    onClick={() => handleDelete(applicant.id)}
                    className="inline-flex items-center gap-1 text-red-600 hover:text-red-800 cursor-pointer transition-colors rounded p-1 bg-red-100 hover:bg-red-200"
                    aria-label={`Fshi aplikacionin e ${applicant.name}`}
                  >
                    <Trash2 size={18} />
                    
                  </button>
                </td>
              </tr>
              
            ))}
            
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default SaveJobs;
