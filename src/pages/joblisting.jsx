import { useEffect, useState } from 'react';
import { getCompanies } from '@/api/apiCompanies';
import { getJobs } from '@/api/apiJobs';
import JobCard from '@/components/job-card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import useFetch from '@/hooks/use-fetch';
import { useUser } from '@clerk/clerk-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';
import { BarLoader } from 'react-spinners';
import { Search, MapPin, Building2, X } from 'lucide-react';

const JobListing = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [location, setLocation] = useState("");
  const [company_id, setCompany] = useState("");

  const { isLoaded, isSignedIn } = useUser();

  const {
    fn: fnJobs,
    data: jobs,
    loading: loadingJobs,
  } = useFetch(getJobs);

  const {
    fn: fnCompanies,
    data: companies,
  } = useFetch(getCompanies);

  const locations = [
    { label: "Prishtinë", value: "Prishtine" },
    { label: "Ferizaj", value: "Ferizaj" },
    { label: "Pejë", value: "Peje" },
    { label: "Gjilan", value: "Gjilan" },
    { label: "Mitrovicë", value: "Mitrovice" },
    { label: "Gjakovë", value: "Gjakove" },
    { label: "Prizren", value: "Prizren" },
    { label: "Vushtrri", value: "Vushtrri" },
    { label: "Fushë Kosovë", value: "FusheKosove" },
    { label: "Suharekë", value: "Suhareke" },
    { label: "Podujevë", value: "Podujeve" },
    { label: "Istog", value: "Istog" },
    { label: "Obiliq", value: "Obiliq" },
    { label: "Leposaviq", value: "Leposaviq" },
    { label: "Skenderaj", value: "Skenderaj" },
    { label: "Kaçanik", value: "Kacanik" },
    { label: "Kamenicë", value: "Kamenice" },
    { label: "Dragash", value: "Dragash" },
    { label: "Deçan", value: "Decan" },
    { label: "Malishevë", value: "Malisheve" },
    { label: "Rahovec", value: "Rahovec" },
    { label: "Klina", value: "Klina" },
    { label: "Shtime", value: "Shtime" },
    { label: "Zubin Potok", value: "ZubinPotok" },
    { label: "Zveçan", value: "Zvecan" },
    { label: "Mamushë", value: "Mamushe" },
  ];

  useEffect(() => {
    if (isLoaded) fnCompanies({});
  }, [isLoaded]);

  useEffect(() => {
    if (isLoaded) fnJobs({ location, company_id, searchQuery });
  }, [isLoaded, location, company_id, searchQuery]);

  const handleSearch = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const query = formData.get("search-query");
    if (query !== null && query !== '') {
      setSearchQuery(query);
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

  if (!isSignedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex items-center justify-center">
        <div className="max-w-md mx-auto text-center p-8 bg-white rounded-2xl shadow-xl border border-slate-200">
          <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <Building2 className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-3xl font-bold text-slate-800 mb-4">Welcome to JobHub</h2>
          <p className="text-slate-600 mb-6">Sign in to discover amazing career opportunities and take the next step in your professional journey.</p>
          <Button
            onClick={() => window.location.href = '/?sign-in=true'}
            className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-8 py-3 rounded-xl font-semibold transition-all duration-200 shadow-lg hover:shadow-xl"
          >
            Sign In to Continue
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 text-white py-16 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className='font-bold text-4xl md:text-6xl mb-4'>
            Find Your Dream Job
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 mb-8">
            Discover amazing opportunities and take the next step in your career
          </p>
        </div>
      </div>

      {/* Search Section */}
      <div className="max-w-6xl mx-auto px-4 py-7">
        <div className="bg-white rounded-2xl shadow-xl border border-slate-200 p-8 mb-8">
          <form onSubmit={handleSearch} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
                <Input
                  type="text"
                  placeholder="Search jobs, skills, or companies..."
                  name="search-query"
                  className="pl-10 h-12 border-slate-300 focus:border-indigo-500 focus:ring-indigo-500 rounded-xl"
                />
              </div>

              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
                <Select value={location} onValueChange={setLocation}>
                  <SelectTrigger className="pl-10 mt-2 w-70 h-12 border-slate-300 focus:border-indigo-500 focus:ring-indigo-500 rounded-xl">
                    <SelectValue placeholder="Select Location" />
                  </SelectTrigger>
                  <SelectContent>
                    {locations.map((loc) => (
                      <SelectItem key={loc.value} value={loc.value}>
                        {loc.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="relative">
                <Building2 className="absolute left-2 top-1/2 transform -translate-y-1/3 text-slate-400 w-5 h-5" />
                <Select value={company_id} onValueChange={setCompany}>
                  <SelectTrigger className="pl-10 h-10 mt-2 w-70 border-slate-300 focus:border-indigo-500 focus:ring-indigo-500 rounded-xl">
                    <SelectValue placeholder="Select Company" />
                  </SelectTrigger>
                  <SelectContent>
                    {companies?.map((company) => (
                      <SelectItem key={company.id} value={company.id.toString()}>
                        {company.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <Button
                type="submit"
                className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white h-12 rounded-xl font-semibold transition-all duration-200 shadow-lg hover:shadow-xl"
              >
                <Search className="w-5 h-5 mr-2" />
                Search Jobs
              </Button>

              <Button
                type="button"
                variant="outline"
                className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-white text-white h-12 rounded-xl font-semibold transition-all duration-200 shadow-lg hover:shadow-xl"
                onClick={() => {
                  setSearchQuery("");
                  setLocation("");
                  setCompany("");
                }}
              >
                <X className="w-5 h-5 mr-2 text-blue-400" />
                Clear Filters
              </Button>
            </div>
          </form>
        </div>

        {/* Results */}
        {!loadingJobs && (
          <div>
            {jobs?.length ? (
              <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
                {jobs.map((job) => (
                  <JobCard key={job.id} job={job} />
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Search className="w-12 h-12 text-slate-400" />
                </div>
                <h3 className="text-2xl font-semibold text-slate-800 mb-2">No Jobs Found</h3>
                <p className="text-slate-600">Try adjusting your search criteria or check back later for new opportunities.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default JobListing;
