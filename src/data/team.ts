export interface Member {
    initials: string;
    name: string;
    role: string;
}

export const members: Member[] = [
    {
        initials: "AP",
        name: "Aum Patel",
        role: "Computer Chapter Chair",
    },
    {
        initials: "AD",
        name: "Aditya Rao",
        role: "Executive & Web Master",
    },
    {
        initials: "CS",
        name: "Cynthia Sun",
        role: "Branch Chair & Lab Technician",
    },
    {
        initials: "JC",
        name: "Joey Coifman",
        role: "Micrcontroller/Microprocessor Team Lead",
    }
]

/** Executive records currently available for the public roster. */
export interface ExecutiveYear {
    year: string;
    members: Member[];
    note?: string;
}

const executive = (name: string, role: string): Member => ({
    initials: name.includes("(")
        ? `${name.trim()[0]}(`.toUpperCase()
        : name.split(/\s+/).map((part) => part[0]).join("").slice(0, 2).toUpperCase(),
    name,
    role,
});

// Historical names and roles are transcribed from the IEEE Hamilton roster
// pages saved in the project root. Placeholder names (TBD/TBA/???) are omitted.
export const executiveYears: ExecutiveYear[] = [
    { year: "2026–2027", members },
    {
        year: "2024–2025",
        members: [
            executive("Evan Tanudjaja", "Main Branch Chair"),
            executive("Andy Tang", "Main Branch Vice Chair"),
            executive("Marryam Kamal", "Main Branch Secretary"),
            executive("Justin Lin", "Main Branch Treasurer"),
            executive("Minhazur Rakin", "Webmaster"),
            executive("Aditya Rao", "Webmaster"),
            executive("Aum Patel", "Computer Society Chapter Chair"),
            executive("Nikolai Jagessar", "Computer Society Chapter Chair"),
            executive("Manvendra Jani", "Computer Society Chapter Vice Chair"),
            executive("Ioannis Papaspyridis", "Power and Energy Society Chapter Vice Chair"),
            executive("Jumana Ismail", "Power and Energy Society Chapter Secretary"),
            executive("Scarlett Wang", "Engineering in Medicine and Biology Society Chair"),
            executive("Sina Forouzanfar", "Engineering in Medicine and Biology Society Chair"),
            executive("Liam Berry", "Engineering in Medicine and Biology Society Chair"),
        ],
    },
    {
        year: "2023–2024",
        members: [
            executive("Tina Ismail", "Main Branch Chair"),
            executive("Justin Lin", "Main Branch Vice Chair"),
            executive("Parth Mistry", "Main Branch Vice Chair"),
            executive("Isaac Thomas", "Computer Society Chapter Chair"),
            executive("Aum Patel", "Computer Society Chapter Vice Chair"),
            executive("Marryam Kamal", "Computer Society Chapter Vice Chair"),
            executive("Manvendra Jani", "Computer Society Chapter Secretary"),
            executive("Evan Tanudjaja", "Power and Energy Society Chapter Chair"),
            executive("Ioannis Papaspyridis", "Power and Energy Society Chapter Vice Chair"),
            executive("Rehan Abbasi", "Power and Energy Society Chapter Secretary"),
            executive("Chris George", "Engineering in Medicine and Biology Society Chair"),
            executive("Nishckria Nataraja Babu", "Engineering in Medicine and Biology Society Chair"),
        ],
    },
    {
        year: "2022–2023",
        members: [
            executive("Matteo Tullo", "Co-chair"),
            executive("Isaiah Ngou", "Co-chair"),
            executive("Tina Ismail", "Vice-chair"),
        ],
    },
    {
        year: "2021–2022",
        members: [
            executive("Aron Markandaier", "Chair"),
            executive("Matteo Tullo", "Co-chair"),
            executive("Isaiah Ngou", "Co-chair"),
        ],
    },
    {
        year: "2017–2018",
        members: [
            executive("Vincent Phan", "Chair"),
            executive("James Pasierbski", "Vice-chair"),
            executive("Ziyi (Zoe) Wang", "Secretary"),
            executive("Peiqi (Peggy) Hu", "Treasurer"),
            executive("Jinyi (Christina) Tan", "Health and Safety"),
            executive("Veneta Grigorova", "Computer Chair"),
        ],
    },
    {
        year: "2016–2017",
        members: [
            executive("Yarden Segal", "Chair"),
            executive("Michael Dimitrov", "Vice-chair"),
            executive("Mitchell Ekels", "Secretary"),
            executive("Thomas Phan", "Treasurer"),
            executive("Eric Kamada", "Computer Chair"),
            executive("Justin Facca", "McMaster Programming Challenge"),
        ],
    },
    {
        year: "2015–2016",
        members: [
            executive("Warren Pawlikowski", "Chair"),
            executive("Samuel Rawson", "Vice-chair and Health & Safety Representative"),
            executive("Geneva Smith", "Secretary"),
            executive("Ryan Voogjarv", "Treasurer"),
            executive("Andrew Cording", "Computer Chair"),
        ],
    },
    {
        year: "2014–2015",
        members: [
            executive("Andrew Wynn-Williams", "Chair"),
            executive("Warren Pawlikowski", "Vice-chair"),
            executive("Dmitry Shatrov", "Computer Chair"),
            executive("Samuel Rawson", "Treasurer"),
            executive("Thomas Phan", "Secretary"),
        ],
    },
    {
        year: "2013–2014",
        members: [
            executive("Andrew Wynn-Williams", "Chair"),
            executive("Devin Packer", "Vice-chair"),
            executive("Andrew Cording", "Computer Chair"),
            executive("Mike Lesychyn", "Treasurer"),
            executive("Warren Pawlikowski", "Secretary"),
        ],
    },
    {
        year: "2012–2013",
        members: [
            executive("Nick Playle", "Chair"),
            executive("Richard Owen", "Vice-chair"),
            executive("Ivica Kvasina", "Computer Chair"),
            executive("Mike Lesychyn", "Treasurer"),
        ],
    },
    {
        year: "2010–2011",
        members: [],
        note: "The source page lists this year but does not provide executive names.",
    },
    {
        year: "2009–2010",
        members: [
            executive("Danny Vacar", "Chair and Student Computer Chapter"),
            executive("Byron Sinclair", "Vice-chair"),
        ],
    },
    {
        year: "2008–2009",
        members: [executive("Danny Vacar", "Student Computer Chapter")],
    },
];
