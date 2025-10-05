const company = {
    name: "TechNova Solutions",
    headquarters: "Tbilisi",
    departments: {
        development: {
            manager: "Nino Beridze",
            teams: [
                {
                    teamName: "Frontend",
                    members: [
                        { name: "Nika", role: "Developer", salary: 2000, projects: ["Website Redesign", "Landing Page"] },
                        { name: "Ana", role: "Intern", salary: 800, projects: ["Landing Page"] }
                    ]
                },
                {
                    teamName: "Backend",
                    members: [
                        { name: "Luka", role: "Developer", salary: 2200, projects: ["API System", "Database Migration"] },
                        { name: "Mariam", role: "Lead Developer", salary: 3000, projects: ["API System"] }
                    ]
                }
            ]
        },
        marketing: {
            manager: "Giorgi Mchedlidze",
            teams: [
                {
                    teamName: "Digital Marketing",
                    members: [
                        { name: "Dato", role: "SEO Specialist", salary: 1500, projects: ["Google Ads", "SEO Audit"] },
                        { name: "Salome", role: "Content Creator", salary: 1300, projects: ["Blog Posts", "Email Campaign"] }
                    ]
                }
            ]
        }
    }
};


console.log(`${company.name.toUpperCase()} ${company.headquarters.toLowerCase()}`);