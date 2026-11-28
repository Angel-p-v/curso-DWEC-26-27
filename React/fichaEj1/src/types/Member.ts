export interface Member {
  name: string;
  level: number;
  court: number;
  since: number;
  matches: number;
  paid: boolean;
}

export interface MemberCardProps {
  member: Member;
}
