import { createClient } from "@supabase/supabase-js";

// Substitua pelo endereço exato do seu painel do Supabase (Project Settings > API)
const supabaseUrl = "https://seu-projeto.supabase.co";
const supabaseAnonKey = "sua-chave-anon-aqui";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export default supabase;
