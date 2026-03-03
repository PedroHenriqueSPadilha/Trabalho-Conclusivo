type AnyRecord = Record<string, unknown>;

function queryStub() {
  return {
    select: () => queryStub(),
    eq: () => queryStub(),
    maybeSingle: async () => ({ data: null, error: null }),
    single: async () => ({ data: null, error: null }),
    insert: async () => ({ data: null, error: null }),
    update: async () => ({ data: null, error: null }),
    delete: async () => ({ data: null, error: null }),
    order: () => queryStub(),
    limit: () => queryStub(),
  };
}

export const supabase = {
  auth: {
    getSession: async () => ({ data: { session: null }, error: null }),
    getUser: async () => ({ data: { user: null }, error: null }),
    signInWithPassword: async (_: AnyRecord) => ({
      data: { user: null, session: null },
      error: { message: "Supabase desativado (stub)" },
    }),
    signOut: async () => ({ error: null }),
    onAuthStateChange: (_cb: AnyRecord) => ({
      data: { subscription: { unsubscribe: () => {} } },
    }),
  },
  from: (_table: string) => queryStub(),
};