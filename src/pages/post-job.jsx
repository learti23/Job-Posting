import React, { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { getCompanies } from "@/api/apiCompanies";
import useFetch from "@/hooks/use-fetch";
import { useUser } from "@clerk/clerk-react";
import { BarLoader } from "react-spinners";
import MDEditor from "@uiw/react-md-editor";
import { Button } from "@/components/ui/button";
import { Loader2 } from 'lucide-react';
import { addNewJob } from "@/api/apiJobs";
import { useNavigate } from "react-router-dom";
import { toast } from 'sonner';
import {
  Drawer,
  DrawerTrigger,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerDescription,
  DrawerFooter,
} from "@/components/ui/drawer";

const schema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().min(1, "Description is required"),
  location: z.string().min(1, "Select a location"),
  company_id: z.string().min(1, "Company name is required"),
  requirements: z.string().min(1, "Requirements are required"),
});

const PostJob = ({ inline = false }) => {
  const { isLoaded, user } = useUser();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    defaultValues: {
      location: "",
      company_id: "",
      requirements: "",
    },
    resolver: zodResolver(schema),
  });

  const locations = [
    "Prishtinë",
    "Ferizaj",
    "Pejë",
    "Gjilan",
    "Mitrovicë",
    "Gjakovë",
    "Prizren",
    "Vushtrri",
    "Fushë Kosovë",
    "Suharekë",
    "Podujevë",
    "Istog",
    "Obiliq",
    "Leposaviq",
    "Skenderaj",
    "Kaçanik",
    "Kamenicë",
    "Dragash",
    "Deçan",
    "Malishevë",
    "Rahovec",
    "Klina",
    "Shtime",
    "Zubin Potok",
    "Zveçan",
    "Mamushë",
  ];

  const {
    fn: fnCompanies,
    data: companies,
    loading: loadingCompanis,
  } = useFetch(getCompanies);

  useEffect(() => {
    if (isLoaded) fnCompanies({});
  }, [isLoaded]);

  const {
    loading: loadingCreateJob,
    error: errorCreateJob,
    data: dataCreateJob,
    fn: fnCreateJob,
  } = useFetch(addNewJob);

  const onSubmit = (data) => {
    fnCreateJob({
      ...data,
      recruiter_id: user.id,
      isOpen: true,
    });
  };

  useEffect(() => {
    if (dataCreateJob && dataCreateJob.length > 0) {
      toast.success('Puna u krijua me sukses.');
      setOpen(false);
      reset();
      navigate("/jobs");
    }
  }, [dataCreateJob]);

  useEffect(() => {
    if (errorCreateJob) {
      toast.error(errorCreateJob.message || 'Gabim gjatë krijimit të punës.');
    }
  }, [errorCreateJob]);

  const ready = isLoaded && !loadingCompanis;

  if (!inline && !ready) {
    return <BarLoader className="mb-4" width={"100%"} color="6366f1" />;
  }

  return (
    <div className="p-2 sm:p-4">
      <div className="flex justify-center">
        <Drawer open={open} onOpenChange={setOpen}>
          <DrawerTrigger asChild>
            <Button
              size={inline ? "sm" : "lg"}
              className={`rounded-xl font-semibold transition-all duration-200 bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg ${inline ? 'h-10 px-4' : 'h-12'}`}
              disabled={!ready}
            >
              {!ready && inline ? (
                <span className="flex items-center justify-center gap-2">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Loading...
                </span>
              ) : (
                'Post a Job'
              )}
            </Button>
          </DrawerTrigger>

          <DrawerContent className="bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex flex-col">
            <DrawerHeader className="bg-white border-b border-slate-200">
              <DrawerTitle className="text-2xl font-bold text-slate-800">Post a Job</DrawerTitle>
              <DrawerDescription className="text-slate-600">
                Plotëso detajet për të krijuar një shpallje pune të re.
              </DrawerDescription>
            </DrawerHeader>

            <div className="p-4 bg-white flex-1 overflow-y-auto">
              <form id="post-job-form" onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
                <Input placeholder="Job Title" {...register("title")} />
                {errors.title && <p className="text-red-500">{errors.title.message}</p>}

                <Textarea placeholder="Job Description" className="h-32 min-h-32 resize-y" {...register("description")} />
                {errors.description && (
                  <p className="text-red-500">{errors.description.message}</p>
                )}

                <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center ">
                  <Controller
                    name="location"
                    control={control}
                    render={({ field }) => (
                      <Select value={field.value} onValueChange={field.onChange}>
                        <SelectTrigger className="pl-10 mt-2 w-full sm:w-72 h-14 border-slate-300 focus:border-indigo-500 focus:ring-indigo-500 rounded-xl">
                          <SelectValue placeholder="Select Location" />
                        </SelectTrigger>
                        <SelectContent>
                          {locations.map((loc) => (
                            <SelectItem key={loc} value={loc}>
                              {loc}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    )}
                  />

                  <Controller
                    name="company_id"
                    control={control}
                    render={({ field }) => (
                      <Select value={field.value} onValueChange={field.onChange}>
                        <SelectTrigger className="pl-10 h-14 mt-2 w-full sm:w-72 border-slate-300 focus:border-indigo-500 focus:ring-indigo-500 rounded-xl">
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
                    )}
                  />
                </div>

                {errors.location && (
                  <p className="text-red-500">{errors.location.message}</p>
                )}

                {errors.company_id && (
                  <p className="text-red-500">{errors.company_id.message}</p>
                )}

                <Controller
                  name="requirements"
                  control={control}
                  render={({ field }) => (
                    <MDEditor height={240} value={field.value} onChange={field.onChange} />
                  )}
                />

                {errors.requirements && (
                  <p className="text-red-500">{errors.requirements.message}</p>
                )}

                {errorCreateJob?.message && (
                  <p className="text-red-500">{errorCreateJob.message}</p>
                )}

                {loadingCreateJob && (
                  <div className="text-center py-12">
                    <BarLoader className='mb-4' width={'300px'} color='#6366f1' />
                  </div>
                )}

                              </form>
            </div>

            <DrawerFooter className="bg-white border-t border-slate-200">
              <div className="flex flex-col sm:flex-row gap-2">
                <Button
                  type="submit"
                  form="post-job-form"
                  variant="blue"
                  className="w-full h-10 rounded-xl"
                  disabled={loadingCreateJob}
                >
                  {loadingCreateJob ? 'Saving...' : 'Submit'}
                </Button>
              </div>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
      </div>
    </div>
  );
};

export default PostJob;
