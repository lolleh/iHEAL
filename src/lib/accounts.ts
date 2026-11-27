export type Account = {
  id: string;
  fullName: string;
  username: string;
  phone: string;
  passwordHash: string;
  birthDetail: string;
  district: string;
  city: string;
  occupation: string;
  schoolLevel: string;
  securityQuestion: string;
  securityAnswerHash: string;
  role: 'user' | 'admin';
};

export const DISTRICTS = [
  'Bo',
  'Bombali',
  'Bonthe',
  'Falaba',
  'Kailahun',
  'Kambia',
  'Karene',
  'Kenema',
  'Koinadugu',
  'Kono',
  'Moyamba',
  'Port Loko',
  'Pujehun',
  'Tonkolili',
  'Western Area Rural',
  'Western Area Urban',
] as const;

export const OCCUPATIONS = [
  'Student',
  'Trader',
  'Health Care Worker',
  'House Wife',
  'Civil Servant',
  'NA',
] as const;

export const SCHOOL_LEVELS = ['Primar', 'JSS', 'SSS', 'University', 'Technical Institute'] as const;

export const SECURITY_QUESTIONS = [
  'What was the name of your first school?',
  'What was your childhood nickname?',
  'What is the name of your oldest sibling?',
  'What was your favourite childhood food?',
  'What is your mother’s maiden name?',
] as const;

export const DEMO_ACCOUNT: Account = {
  id: 'demo-user',
  fullName: 'Fatmata Kamara',
  username: 'fatmata',
  phone: '+23276111231',
  passwordHash: 'c03da5bccc81f8b03168b864e67a488fd051b17ccd82f95392bbf9186eaf0d8b',
  birthDetail: '1998-04-12',
  district: 'Western Area Urban',
  city: 'Freetown',
  occupation: 'Student',
  schoolLevel: 'University',
  securityQuestion: 'What was the name of your first school?',
  securityAnswerHash: '4d51fd998fd3a724c06ab00bb151c13a45de268c22cb4f088d826dc260f06218',
  role: 'user',
};

export const ADMIN_ACCOUNT: Account = {
  id: 'demo-admin',
  fullName: 'iHEAL Administrator',
  username: 'admin',
  phone: '+23276000100',
  passwordHash: 'a36aef5a11c4073fbe60314fc9df530a9d5f986533594d1f5190742ff9e0e408',
  birthDetail: '1990-01-01',
  district: 'Western Area Urban',
  city: 'Freetown',
  occupation: 'Civil Servant',
  schoolLevel: '',
  securityQuestion: 'What was your childhood nickname?',
  securityAnswerHash: '135c63f4b4ee8998ef39b33dc47d5d7605ffbbe9b2af387dff7430a5511bf373',
  role: 'admin',
};

export async function hashValue(value: string): Promise<string> {
  const encoded = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest('SHA-256', encoded);
  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, '0'))
    .join('');
}

export function normalizeAnswer(answer: string): string {
  return answer.trim().toLowerCase().replace(/\s+/g, ' ');
}

export function loadAccounts(): Account[] {
  try {
    const raw = localStorage.getItem('iheal_accounts');
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed as Account[] : [];
  } catch {
    return [];
  }
}

export function saveAccounts(accounts: Account[]) {
  localStorage.setItem('iheal_accounts', JSON.stringify(accounts));
}

export function allAccounts(): Account[] {
  return [DEMO_ACCOUNT, ADMIN_ACCOUNT, ...loadAccounts()];
}

export function findAccount(identifier: string, accounts: Account[]): Account | undefined {
  const query = identifier.trim().toLowerCase();
  if (!query) return undefined;
  return accounts.find((account) =>
    account.username.toLowerCase() === query || account.phone.toLowerCase() === query,
  );
}
