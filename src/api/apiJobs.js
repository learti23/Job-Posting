import SupabaseClient from "@/utils/supabase";

export async function getJobs(token, { location, company_id, searchQuery } = {}) {
  const supabase = await SupabaseClient(token);

  let query = supabase.from("jobs").select("*, company:companies(name,logo_url)");

  if (location) {
    query = query.eq("location", location);
  }
  if (company_id) {
    query = query.eq("company_id", company_id);
  }
  if (searchQuery) {
    query = query.ilike("title", `%${searchQuery}%`);
  }

  const { data, error } = await query;

  if (error) {
    console.error("Error fetching Jobs:", error);
    return null;
  }

  return data;
}

export async function getSingleJob(token, { job_id } = {}) {
  if (!job_id) {
    console.error('job_id is missing');
    return null;
  }

  const supabase = await SupabaseClient(token);

  const { data, error } = await supabase
    .from("jobs")
    .select(
      "*, company:companies(name,logo_url), applications: applications(*)"
    )
    .eq("id", job_id)
    .single();

  if (error) {
    console.error("Error fetching job by ID:", error);
    return null;
  }

  return data;
}

export async function updateHiringStatus(token, { job_id }, isOpen) {
  const supabase = await SupabaseClient(token);

  const { data, error } = await supabase
    .from("jobs")
    .update({ isOpen })
    .eq("id", job_id)
    .select();

  if (error) {
    console.error("Error updating hiring status:", error);
    return null;
  }

  return data;
}







export async function addNewJob(token, jobdata) {

  const supabase = await SupabaseClient(token);

  const { data, error } = await supabase
    .from("jobs")
    .insert([jobdata])
    .select();

  if (error) {
    console.error("Error Creating Job:", error);
    return null;
  }

  return data;
}













