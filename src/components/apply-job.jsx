  "use client";

  import React, { useState, useEffect } from "react";
  import {
    Drawer,
    DrawerClose,
    DrawerContent,
    DrawerDescription,
    DrawerFooter,
    DrawerHeader,
    DrawerTitle,
    DrawerTrigger,
  } from "@/components/ui/drawer";
  import { Button } from "./ui/button";
  import { Input } from "@/components/ui/input";
  import { Label } from "@radix-ui/react-label";
  import { RadioGroup } from "@radix-ui/react-radio-group";
  import { RadioGroupItem } from "./ui/radio-group";
  import z from "zod";
  import { Controller, useForm } from "react-hook-form";
  import { zodResolver } from "@hookform/resolvers/zod";
  import { applyToJob as apiApplyToJob } from "@/api/apiApplications";
  import useFetch from "@/hooks/use-fetch";
  import {
    CheckCircle,
    AlertCircle,
    Briefcase,
    GraduationCap,  
    FileText,
  } from "lucide-react";
  import { toast } from 'sonner';
  
  const schema = z.object({
    experience: z
      .number()
      .min(0, { message: "Experience must be at least 0" })
      .int(),
    skills: z.string().min(1, { message: "Skills are required" }),
    education: z.enum(["Intermediate", "Graduate", "Post Graduate"], {
      message: "Education level is required",
    }),
    resume: z
      .any()
      .refine((files) => files && files.length > 0, {
        message: "Resume file is required",
      })
      .refine(
        (files) =>
          [
            "application/pdf",
            "application/msword",
            "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
          ].includes(files[0]?.type),
        { message: "Only PDF or Word documents are allowed" }
      ),
  });

  const ApplyJobDrawer = ({ user, job, applied = false, fetchJob }) => {
    const [open, setOpen] = useState(false);
    const [success, setSuccess] = useState(false);

    const {
      register,
      handleSubmit,
      control,
      formState: { errors },
      reset,
    } = useForm({
      resolver: zodResolver(schema),
    });

    const {
      loading: loadingApply,
      error: errorApply,
      data: dataApply,
      fn: fnApply,
    } = useFetch(apiApplyToJob);

    const onSubmit = async (data) => {
      try {
        console.log(" Submitting application data:", data);

        await fnApply({
          ...data,
          job_id: job.id,
          candidate_id: user.id,
          name: user.fullName,
          status: "applied",
          resume: data.resume[0],
        });

      } catch (err) {
        console.error("Application failed", err);
      }
    };

    useEffect(() => {
      if (dataApply) {
        toast.success('Aplikimi u dërgua me sukses.');
        fetchJob();
        reset();
        setSuccess(true);
        setTimeout(() => setOpen(false), 2000);
      }
    }, [dataApply]);

    useEffect(() => {
      if (errorApply) {
        toast.error(errorApply.message || 'Gabim gjatë dërgimit të aplikimit.');
      }
    }, [errorApply]);

    return (
      <Drawer open={open} onOpenChange={setOpen}>
        <DrawerTrigger asChild>
          <Button
            size="lg"
            className="w-full h-12 rounded-xl font-semibold transition-all duration-200 bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg"
            onClick={() => setOpen(true)}
            disabled={applied}
            title={applied ? "You have already applied" : "Apply Now"}
          >
            {applied ? "Already Applied" : "Apply Now"}
          </Button>
        </DrawerTrigger>

        <DrawerContent className="bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
          <DrawerHeader className="bg-white border-b border-slate-200">
            <DrawerTitle className="text-2xl font-bold text-slate-800">
              Apply for {job?.title}
            </DrawerTitle>
            <DrawerDescription className="text-slate-600">
              Join the team at {job?.company?.name} and take the next step in your
              career.
            </DrawerDescription>
          </DrawerHeader>

          {success ? (
            <div className="flex flex-col items-center justify-center p-10">
              <CheckCircle className="w-16 h-16 text-green-500 mb-4" />
              <h2 className="text-xl font-bold text-green-600 mb-2">
                Aplikimi u krye me sukses!
              </h2>
              <p className="text-slate-700">
                Faleminderit që aplikove. Do të kontaktohesh nëse përzgjidhesh.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="flex flex-col gap-1 mb-px p-4 bg-white"
            >
              {/* Experience */}
              <div className="space-y-1">
                <Label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                  <Briefcase className="w-4 h-4" />
                  Years of Experience
                </Label>
                <Input
                  type="number"
                  placeholder="e.g., 3"
                  className="h-10 border-slate-300 focus:border-indigo-500 focus:ring-indigo-500 rounded-xl"
                  {...register("experience", { valueAsNumber: true })}
                />
                {errors.experience && (
                  <p className="text-red-500 text-xs flex items-center gap-1">
                    <AlertCircle className="w-4 h-4" />
                    {errors.experience.message}
                  </p>
                )}
              </div>

              {/* Skills */}
              <div className="space-y-1">
                <Label className="text-sm font-semibold text-slate-700">
                  Skills & Technologies
                </Label>
                <Input
                  type="text"
                  placeholder="e.g., React, Node.js, Python"
                  className="h-10 border-slate-300 focus:border-indigo-500 focus:ring-indigo-500 rounded-xl"
                  {...register("skills")}
                />
                {errors.skills && (
                  <p className="text-red-500 text-xs flex items-center gap-1">
                    <AlertCircle className="w-4 h-4" />
                    {errors.skills.message}
                  </p>
                )}
              </div>

              {/* Education */}
              <div className="space-y-1">
                <Label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                  <GraduationCap className="w-4 h-4" />
                  Education Level
                </Label>
                <Controller
                  name="education"
                  control={control}
                  defaultValue=""
                  render={({ field }) => (
                    <RadioGroup
                      onValueChange={field.onChange}
                      value={field.value}
                      className="space-y-2"
                    >
                      {[
                        { id: "intermediate", label: "Intermediate" },
                        { id: "graduate", label: "Graduate" },
                        { id: "post-graduate", label: "Post Graduate" },
                      ].map((item) => (
                        <label
                          key={item.id}
                          htmlFor={item.id}
                          className="flex items-center space-x-2 p-2 border border-slate-200 rounded-lg hover:border-indigo-300 transition-colors cursor-pointer"
                        >
                          <RadioGroupItem value={item.label} id={item.id} />
                          <span className="text-slate-700">{item.label}</span>
                        </label>
                      ))}
                    </RadioGroup>
                  )}
                />
                {errors.education && (
                  <p className="text-red-500 text-xs flex items-center gap-1">
                    <AlertCircle className="w-4 h-4" />
                    {errors.education.message}
                  </p>
                )}
              </div>

              {/* Resume Upload */}
              <div className="space-y-1">
                <Label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                  <FileText className="w-4 h-4" />
                  Resume/CV
                </Label>
                <Controller
                  name="resume"
                  control={control}
                  render={({ field }) => (
                    <div className="relative">
                      <Input
                        type="file"
                        accept=".pdf,.doc,.docx"
                        className="h-10 border-slate-300 focus:border-indigo-500 focus:ring-indigo-500 rounded-xl file:mr-2 file:py-1 file:px-2 file:rounded-lg file:border-0 file:text-xs file:font-medium file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"
                        onChange={(e) => field.onChange(e.target.files)}
                      />
                    </div>
                  )}
                />
                {errors.resume && (
                  <p className="text-red-500 text-xs flex items-center gap-1">
                    <AlertCircle className="w-4 h-4" />
                    {errors.resume.message}
                  </p>
                )}
              </div>

              <Button
                type="submit"
                className="button-primary w-full h-10 mb-10 shadow-lg"
                style={{ position: "relative", zIndex: 2 }}
                disabled={loadingApply}
              >
                {loadingApply ? "Submitting..." : "Submit Application"}
              </Button>

              {errorApply && (
                <p className="text-red-600 text-center mb-4">
                  <AlertCircle className="inline w-5 h-5 mr-1 align-text-bottom" />
                  {errorApply.message || "Something went wrong. Please try again."}
                </p>
              )}
            </form>
          )}

          <DrawerFooter className="bg-white border-t border-slate-200">
            <DrawerClose asChild>
              <Button
                variant="outline"
                className="w-full h-10 rounded-xl border-slate-300 text-slate-600 hover:bg-slate-50"
                onClick={() => {
                  reset();
                  setSuccess(false);
                }}
              >
                Cancel
              </Button>
            </DrawerClose>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    );
  };

  export default ApplyJobDrawer;
