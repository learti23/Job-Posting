import React from 'react';
import { useUser } from '@clerk/clerk-react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from './ui/card';
import { MapPinIcon, Trash2Icon, Building2, Clock, Briefcase } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from './ui/button';

const JobCard = ({
  job,
  isMyJob = false,
  savedInit = false,
  onJobSaved = () => {},
}) => {
  const { user } = useUser();
  const navigate = useNavigate();

  const handleViewDetails = () => {
    window.scrollTo(0, 0); // Scroll to top
    navigate(`/job/${job.id}`);
  };

  return (
    <Card className="group hover:shadow-xl transition-all duration-300 border-slate-200 hover:border-indigo-300 overflow-hidden">
      <CardHeader className="pb-4">
        <div className="flex justify-between items-start">
          <div className="flex-1">
            <CardTitle className="text-lg font-semibold text-slate-800 group-hover:text-indigo-600 transition-colors">
              {job.title}
            </CardTitle>
            <div className="flex items-center gap-2 mt-2">
              <Building2 className="w-4 h-4 text-slate-500" />
              <span className="text-sm text-slate-600 font-medium">
                {job.company?.name || 'Company Name'}
              </span>
            </div>
          </div>
          {isMyJob && (
            <Trash2Icon
              size={18}
              className="text-red-400 hover:text-red-600 cursor-pointer transition-colors"
              onClick={onJobSaved}
            />
          )}
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="flex items-center gap-2 text-sm text-slate-600">
          <MapPinIcon size={16} className="text-slate-500" />
          <span>{job.location}</span>
        </div>

        {job.company?.logo_url && (
          <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
            <img
              src={job.company.logo_url}
              alt={`${job.company.name} Logo`}
              className="h-8 w-auto object-contain"
            />
            <div className="text-sm text-slate-600">
              <p className="font-medium">{job.company.name}</p>
            </div>
          </div>
        )}

        <div className="text-sm text-slate-600 leading-relaxed">
          {job.description.length > 150
            ? `${job.description.substring(0, 150)}...`
            : job.description}
        </div>

        <div className="flex items-center gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            <span>Full-time</span>
          </div>
          <div className="flex items-center gap-1">
            <Briefcase className="w-3 h-3" />
            <span>Remote</span>
          </div>
        </div>
      </CardContent>

      <CardFooter className="pt-4">
        <Button
          onClick={handleViewDetails}
          className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-xl transition-all duration-200 shadow-md hover:shadow-lg"
        >
          View Details
        </Button>
      </CardFooter>
    </Card>
  );
};

export default JobCard;
