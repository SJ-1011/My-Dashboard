import { Post } from "@/types/post";

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export async function GetPosts(): Promise<Post[]> {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/board?select=*`, {
    headers: {
      apikey: SUPABASE_ANON_KEY!,
      Authorization: `Bearer ${SUPABASE_ANON_KEY!}`,
      "Content-Type": "application/json",
    },
    cache: "no-store",
  });

  const data: Post[] = await res.json();
  return data;
}
