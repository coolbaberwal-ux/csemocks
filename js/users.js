/**
 * Encrypted Database
 * PINs are hashed using SHA-256 so actual passwords are never exposed in the client code.
 */
export const validUsers = [
    {
    rollNo: "UPSC202701",
    pinHash: "1d0fe0632fb710d9f27ebcfaa3063ffd0ca6296514b7535c3994c9cb62ecfeb6", // Original PIN: AirtEl
    name: "Admin",
    plan: "Target 2027 Prelims Series"
  },

  {
    rollNo: "UPSC202708",
    pinHash: "27a8838acf6dbe16511a9c1fd00cfea420fe54fb0566593120f1300023dacb74", // Original PIN: Main Nahi Btaunga
    name: "Saksham",
    plan: "Target 2027 Prelims Series"
  },
];