import SupabaseClient, { supabaseUrl } from "@/utils/supabase";

export async function applyToJob(token, jobData) {
  const supabase = await SupabaseClient(token);

  const random = Math.floor(Math.random() * 90000);
  const fileName = `resume-${random}-${Date.now()}`;

  const { error: storageError } = await supabase.storage
    .from('resumes')
    .upload(fileName, jobData.resume);

  if (storageError) {
    console.log("Error Uploading Resume:", storageError);
    return null;
  }

  const resume = `${supabaseUrl}/storage/v1/object/public/resumes/${fileName}`;

  // Përdor candidate_id nga jobData (Clerk user ID)
  const { resume: resumeFile, ...cleanJobData } = jobData;

  const insertData = {
    ...cleanJobData,
    resume_path: resume,
  };

  const { data, error } = await supabase
    .from("applications")
    .insert([insertData])
    .select();

  if (error) {
    console.log("Error Submitting Application:", error);
    return null;
  }

  console.log("Application submitted successfully:", data);
  return data;
}


async function deleteApplication(token, applicationId) {
  const supabase = await SupabaseClient(token);
  const { error } = await supabase
    .from('applications')
    .delete()
    .eq('id', applicationId);

  if (error) {
    console.error('Gabim gjatë fshirjes:', error);
    return false;
  }
  return true;
}










