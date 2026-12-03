interface CohortMember {
    name: string;
    location: string;
    goals: string[];
    githubUrl?: string;
}

const member: CohortMember = {
    name: "Quinter Moraa Ondoro",
    location: "Kisii, Kenya",
    goals: [
        "Become a skilled full-stack software engineer",
        "Build real-world software applications",
        "Learn Python, TypeScript and AI development"
    ],
    githubUrl: "https://github.com/quintermoraa63-netizen"
};

function introduce(member: CohortMember): string {
    return `Hi, my name is ${member.name}, I'm from ${member.location}, and my goals are to ${member.goals.join(", ")}.`;
}

console.log(introduce(member));