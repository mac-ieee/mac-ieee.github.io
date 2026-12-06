export interface Member {
    initials: string;
    name: string;
    role: string;
    graduationDate?: string;
}

export const members: Member[] = [
    {
        initials: "AP",
        name: "Aum Patel",
        role: "Computer Chapter Chair",
        graduationDate: "April 2028",
    },
    {
        initials: "AD",
        name: "Aditya Rao",
        role: "Executive & Web Master",
        graduationDate: "April 2028",
    },
    {
        initials: "CS",
        name: "Cynthia Sun",
        role: "Secretary and Lab Technician",
        graduationDate: "2027",
    },
    {
        initials: "JC",
        name: "Joey Coifman",
        role: "Micrcontroller/Microprocessor Team Lead",
        graduationDate: "April 2030",
    }
]
