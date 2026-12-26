export const MSG = {
  saveFailedStatic: 'সেভ করা যায়নি। ব্রাউজারের জায়গা ভরে গেছে কিনা দেখুন (সেটিংস → Progress export করে রাখুন)।',
  saveFailedLocal: 'সেভ করা যায়নি। start-exam.bat-এর কালো window-টা চালু আছে কিনা দেখুন।',
  importBadFile: 'ফাইলটা পড়া যায়নি।',
  importOk: 'Progress যোগ হয়েছে।',
  importDeletes: (n: number) => `এই ফাইলটা আপনার ${n} টি পরীক্ষার ফল মুছে দেবে। তবুও যোগ করবেন?`,
  signInOff: 'এই সাইটে Google sign-in চালু নেই।',
  signInFailed: 'Sign in হয়নি: ',
  signOutConfirm: 'Sign out করবেন? এই ব্রাউজার থেকে progress মুছে যাবে, তবে আপনার account-এ সেভ থাকবে।',
  signInButton: 'Google দিয়ে Sign in',
  cloudSavingTitle: ' — progress cloud-এ সেভ হচ্ছে।',
  cloudLoadFailedTitle: 'Cloud থেকে progress আনা যায়নি (Firestore rules ঠিক আছে কিনা দেখুন)।',
};
