export type DB = any;

export function getDb(): DB {
  return {
    prepare: (query: string) => ({
      execute: (params: any[] = []) => {
        // Simple query execution for demo purposes
        const lowerQuery = query.toLowerCase();
        if (lowerQuery.includes('SELECT')) {
          if (lowerQuery.includes('users')) {
            return [
              { id: 2, name: 'Fatmata Kamara', email: 'fatmata@iheal.sl', role: 'user' }
            ];
          }
          if (lowerQuery.includes('referrals')) {
            return [
              { id: 1, reference: 'REF-001', user_name: 'Fatmata Kamara', service: 'Safe Support', status: 'open', date: new Date().toISOString() }
            ];
          }
        }
        return [];
      },
      all: () => {
        return [];
      },
      get: () => {
        return undefined;
      }
    }),
    exec: () => {
      return {};
    }
  };
}