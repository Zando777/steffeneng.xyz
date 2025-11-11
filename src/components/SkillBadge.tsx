import { Badge } from "@/components/ui/badge";

interface SkillBadgeProps {
  skill: string;
}

const SkillBadge = ({ skill }: SkillBadgeProps) => {
  return (
    <Badge 
      variant="outline" 
      className="px-4 py-2 text-sm font-medium border-primary/20 hover:bg-primary/10 hover:border-primary transition-colors"
    >
      {skill}
    </Badge>
  );
};

export default SkillBadge;
