import { getSingleJob, updateHiringStatus } from '@/api/apiJobs';
import useFetch from '@/hooks/use-fetch';
import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { BarLoader } from 'react-spinners';
import { useUser } from '@clerk/clerk-react';
import {
  Briefcase,
  DoorClosed,
  DoorOpen,
  MapPin,
  Building2,
  Users,
  Calendar,
  ArrowLeft,
} from 'lucide-react';
import MDEditor from '@uiw/react-md-editor';
import ApplyJobDrawer from '@/components/apply-job';
import { Select, SelectContent, SelectValue, SelectItem, SelectTrigger } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
// import ApplicationCard from '@/components/application-Card';

const JobPage = () => {
  const { isLoaded, user } = useUser();
  const { id } = useParams();

  const {
    loading: loadingJob,
    data: job,
    fn: fnJob,
  } = useFetch(getSingleJob);

  const {
    loading: loadingHiringStatus,
    fn: fnHiringStatus,
  } = useFetch(updateHiringStatus);

  const handleStatusChange = (value) => {
    const isOpen = value === 'open';
    fnHiringStatus({ job_id: id }, isOpen).then(() => fnJob({ job_id: id }));
  };

  useEffect(() => {
    if (isLoaded && id) fnJob({ job_id: id });
  }, [isLoaded, id]);

  if (!isLoaded || loadingJob) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex items-center justify-center">
        <div className="text-center">
          <BarLoader className="mb-4" width={'300px'} color="#6366f1" />
          <p className="text-slate-600">Loading job details...</p>
        </div>
      </div>
    );
  }

  if (!job) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-slate-800 mb-4">Job Not Found</h2>
          <p className="text-slate-600 mb-6">The job you're looking for doesn't exist or has been removed.</p>
          <Link to="/jobs">
            <Button className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Jobs
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const applied = job?.applications?.find((ap) => ap.candidate_id === user?.id);
  const userApplications = job?.applications?.filter((app) => app.candidate_id === user?.id) || [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 text-white py-8 px-4">
        <div className="max-w-6xl mx-auto">
          <Link to="/jobs" className="inline-flex items-center text-blue-100 hover:text-white mb-6 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Jobs
          </Link>

          <div className="flex flex-col lg:flex-row justify-between items-start gap-6">
            <div className="flex-1">
              <h1 className="text-3xl md:text-4xl font-bold mb-4">{job.title}</h1>
              <div className="flex items-center gap-4 text-blue-100">
                <div className="flex items-center gap-2">
                  <Building2 className="w-5 h-5" />
                  <span className="font-medium">{job.company?.name}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-5 h-5" />
                  <span>{job.location}</span>
                </div>
              </div>
            </div>

            {job.company?.logo_url && (
              <div className="bg-white p-4 rounded-xl shadow-lg">
                <img
                  src={job.company.logo_url}
                  className="h-16 w-auto object-contain"
                  alt={job.company.name}
                />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white rounded-2xl shadow-xl border border-slate-200 p-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                    <Users className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-600">Applicants</p>
                    <p className="text-2xl font-bold text-slate-800">{job?.applications?.length || 0}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                    <Calendar className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-600">Status</p>
                    <div className="flex items-center gap-2">
                      {job?.isOpen ? (
                        <>
                          <DoorOpen className="w-5 h-5 text-green-600" />
                          <span className="text-lg font-semibold text-green-600">Open</span>
                        </>
                      ) : (
                        <>
                          <DoorClosed className="w-5 h-5 text-red-600" />
                          <span className="text-lg font-semibold text-red-600">Closed</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                    <Briefcase className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-600">Type</p>
                    <p className="text-lg font-semibold text-slate-800">Full-time</p>
                  </div>
                </div>
              </div>
            </div>

            {loadingHiringStatus && (
              <div className="text-center py-4">
                <BarLoader className="mb-2" width={'200px'} color="#6366f1" />
                <p className="text-slate-600">Updating status...</p>
              </div>
            )}

            {job?.recruter_id === user?.id && (
              <div className="bg-white rounded-2xl shadow-xl border border-slate-200 p-6">
                <h3 className="text-lg font-semibold text-slate-800 mb-4">Hiring Status</h3>
                <Select onValueChange={handleStatusChange}>
                  <SelectTrigger className={`w-full h-12 rounded-xl border-2 ${job?.isOpen ? 'border-green-200 bg-green-50 text-green-700' : 'border-red-200 bg-red-50 text-red-700'}`}>
                    <SelectValue placeholder={`Hiring Status: ${job?.isOpen ? 'Open' : 'Closed'}`} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="open">Open for Applications</SelectItem>
                    <SelectItem value="closed">Closed</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            )}

            <div className="bg-white rounded-2xl shadow-xl border border-slate-200 p-8">
              <h2 className="text-2xl font-bold text-slate-800 mb-6">About the Job</h2>
              <div className="prose prose-slate max-w-none">
                <p className="text-slate-700 leading-relaxed text-lg">{job?.description}</p>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-xl border border-slate-200 p-8">
              <h2 className="text-2xl font-bold text-slate-800 mb-6">What We're Looking For</h2>
              <div className="prose prose-slate max-w-none">
                <MDEditor.Markdown source={job?.requirements} className="wmde-markdown wmde-markdown-color bg-transparent" />
              </div>
            </div>
          </div>

          <div className="space-y-6">
            {job?.recruter_id !== user?.id && (
              <div className="bg-white rounded-2xl shadow-xl border border-slate-200 p-6">
                <ApplyJobDrawer job={job} user={user} fetchJob={() => fnJob({ job_id: id })} applied={applied} />
              </div>
            )}

            {job.company && (
              <div className="bg-white rounded-2xl shadow-xl border border-slate-200 p-6">
                <h3 className="text-lg font-semibold text-slate-800 mb-4">Company</h3>
                <div className="flex items-center gap-4 mb-4">
                  {job.company?.logo_url && (
                    <img
                      src={job.company.logo_url}
                      className="h-12 w-auto object-contain"
                      alt={job.company.name}
                    />
                  )}
                  <div>
                    <p className="font-semibold text-slate-800">{job.company.name}</p>
                    <p className="text-sm text-slate-600">{job.location}</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>


    </div>
  );
};

export default JobPage;
