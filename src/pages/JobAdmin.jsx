import React, { useEffect, useState } from 'react'
import SupabaseClient from '@/utils/supabase'
import useFetch from '@/hooks/use-fetch'
import { Download, Trash2 } from 'lucide-react'
import PostJob from './post-job'
import { useSession } from '@clerk/clerk-react'
import { BarLoader } from 'react-spinners'
import { toast } from 'sonner'

const JobAdmin = () => {
  const { fn: fetchApplications, data: applications = [], loading, error } = useFetch(async (token) => {
    const supabase = await SupabaseClient(token)
    const { data, error } = await supabase
      .from('applications')
      .select('id, name, resume_path, job:jobs ( title, location )')
      .order('created_at', { ascending: false })
    if (error) throw error
    return data
  })

  const { session, isLoaded } = useSession()
  const [deletingId, setDeletingId] = useState(null)

  const handleDelete = async (id, name) => {
    const confirmed = window.confirm(`Fshije aplikimin e ${name}?`)
    if (!confirmed) return
    try {
      if (!isLoaded || !session) {
        toast.error('Session nuk është gati. Provo sërish.')
        return
      }
      setDeletingId(id)
      const token = await session.getToken({ template: 'supabase' })
      const supabase = await SupabaseClient(token)
      const { error } = await supabase.from('applications').delete().eq('id', id)
      if (error) {
        toast.error(error.message || 'Gabim gjatë fshirjes.')
        setDeletingId(null)
        return
      }
      toast.success('Aplikacioni u fshi me sukses.')
      setDeletingId(null)
      fetchApplications()
    } catch (err) {
      setDeletingId(null)
      toast.error(err.message || 'Gabim gjatë fshirjes.')
    }
  }

  useEffect(() => {
    if (isLoaded) {
      fetchApplications()
    }
  }, [isLoaded])

  useEffect(() => {
    if (error) {
      toast.error(error.message || 'Gabim gjatë ngarkimit të të dhënave.')
    }
  }, [error])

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
    <div className="container mx-auto p-4">
      {/* Header */}
      <div className="flex items-center justify-between py-4">
        <h1 className="text-3xl sm:text-5xl text-blue-600 font-bold">Jobs</h1>
        <PostJob inline />
      </div>

      {/* Table */}
      {error && <div className="py-6 text-center text-red-600">Gabim: {error.message}</div>}
      <div className="overflow-x-auto rounded-lg shadow-md border border-gray-200 bg-white">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-blue-600">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-semibold text-white uppercase tracking-wider">#</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-white uppercase tracking-wider">User Name</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-white uppercase tracking-wider hidden sm:table-cell">Job Title</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-white uppercase tracking-wider">Location</th>
              <th className="px-4 py-3 text-center text-xs font-semibold text-white uppercase tracking-wider">Resume</th>
              <th className="px-4 py-3 text-center text-xs font-semibold text-white uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {applications.map((applicant, index) => (
              <tr
                key={applicant.id || index}
                className={`${index % 2 === 0 ? 'bg-gray-50' : 'bg-white'} hover:bg-blue-50 transition-colors`}
              >
                <td className="px-4 py-3 text-center text-sm text-gray-700 font-medium">{index + 1}</td>
                <td className="px-4 py-3 text-sm text-gray-900">{applicant.name}</td>
                <td className="px-4 py-3 text-sm text-gray-700 hidden sm:table-cell">{applicant?.job?.title || '-'}</td>
                <td className="px-4 py-3 text-sm text-gray-700">{applicant?.job?.location || '-'}</td>
                <td className="px-4 py-3 text-center">
                  <a
                    href={applicant.resume_path || '#'}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={`Download resume of ${applicant.name}`}
                  >
                    <Download
                      size={30}
                      className="inline-block text-blue-600 hover:text-blue-800 cursor-pointer transition-colors rounded-full p-1 hover:bg-blue-100"
                    />
                  </a>
                </td>
                <td className="px-4 py-3 text-center">
                  <button
                    onClick={() => handleDelete(applicant.id, applicant.name)}
                    aria-label={`Fshi aplikacionin e ${applicant.name}`}
                    className="inline-flex items-center justify-center text-red-600 hover:text-red-800 rounded p-1 hover:bg-red-100"
                    disabled={deletingId === applicant.id}
                  >
                    <Trash2 size={20} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default JobAdmin

