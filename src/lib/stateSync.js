import { supabase } from "./supabase";

let authPromise = null;
let saveQueue = Promise.resolve();

async function getUserId() {
  if (!supabase) return null;
  if (!authPromise) {
    authPromise = (async () => {
      const { data: sessionData } = await supabase.auth.getSession();

      if (sessionData.session?.user) {
        return sessionData.session.user.id;
      }

      const { data, error } = await supabase.auth.signInAnonymously();

      if (error) throw error;

      return data.user.id;
    })();
  }

  try {
    return await authPromise;
  } catch (error) {
    authPromise = null;
    throw error;
  }
}

export async function loadCloudState(key) {
  if (!supabase) return null;
  const userId = await getUserId();

  const { data, error } = await supabase
    .from("computeless_state")
    .select("state")
    .eq("user_id", userId)
    .maybeSingle();

  if (error) throw error;

  return data?.state?.[key] ?? null;
}

export function saveCloudState(key, value) {
  if (!supabase) return Promise.resolve();
  const saveTask = async () => {
    const userId = await getUserId();

    const { data: existing, error: readError } = await supabase
      .from("computeless_state")
      .select("state")
      .eq("user_id", userId)
      .maybeSingle();

    if (readError) throw readError;

    const currentState = existing?.state || {};

    const updatedState = {
      ...currentState,
      [key]: value,
    };

    const { error } = await supabase
      .from("computeless_state")
      .upsert({
        user_id: userId,
        state: updatedState,
        updated_at: new Date().toISOString(),
      });

    if (error) throw error;
  };

  saveQueue = saveQueue.then(saveTask, saveTask);

  return saveQueue;
}