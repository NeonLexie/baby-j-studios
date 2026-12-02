
import { Card, CardTitle } from "../ui/card";
import { Separator } from "../ui/separator";
import Pill from "./pill";


interface ProjectCardProps {
    title: string;
    category: "professional" | "freelance" | "personal";
    role?: string;
    dateRange?: string;
    description: string;
    contributions?: string[];
    technologies: string[];
    image?: string;
    imageAlt?: string;
    projectUrl?: string;
    confidential?: boolean;
}

export default function ProjectsCard(props: ProjectCardProps) {
	const category = props.category.charAt(0).toUpperCase() + props.category.slice(1);
    return (
		<Card className="p-4 gap-2">
            <p className='text-logo-blue'>{category}</p>
            <CardTitle className="text-lg font-bold">{props.title}</CardTitle>
            <p className="text-muted-foreground font-semibold">{props.role}</p>
            <p>{props.description}</p>
            <Separator className="my-2" />
            <p className="text-blush-pink font-semibold">Key Contributions</p>
            <ul className="list-disc list-inside">
                {props.contributions?.map((contribution, index) => (
                    <li key={index}>{contribution}</li>
                ))}
            </ul>
            <div className="flex gap-2 mt-2 flex-wrap">
                {props.technologies.map((tech, index) => (
                    <Pill key={index} text={tech}/>
                ))}
            </div>


        </Card>
	)
}