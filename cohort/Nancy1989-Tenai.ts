interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const me: CohortMember = {
  name: "Your Name",
  location: "Nairobi, Kenya",
  goals: ["build web apps", "learn TypeScript", "get a developer job"],
  githubUrl: "https://github.com/Nancy1989-Tenai",
};

function introduce(member: CohortMember): string {
  return `Hi, I'm ${member.name} from ${member.location}, and my goals are to ${member.goals.join(", ")}.`;
}

console.log(introduce(me));
