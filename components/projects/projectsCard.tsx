
import { Lock } from 'lucide-react';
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

export default function ProjectsCard() {
	return (
		<Card className="p-4 gap-2">
            <p className='text-logo-blue'>Project Type</p>
            <CardTitle className="text-lg font-bold">Project Title</CardTitle>
            <p className="text-muted-foreground font-semibold">Role</p>
            <p>High level description of the project goes here.</p>
            <Separator className="my-2" />
            <p className="text-blush-pink font-semibold">Key Contributions</p>
            <ul className="list-disc list-inside">
                <li>Contribution 1</li>
                <li>Contribution 2</li>
                <li>Contribution 3</li>
            </ul>
            <div className="flex gap-2 mt-2">
                <Pill text="Technology 1"/>
                <Pill text="Technology 2"/>
                <Pill text="Technology 3"/>
            </div>

            <div className="mt-2 text-muted-foreground flex items-center gap-2">
                <p className="inline">Screenshots withheld due to confidentiality</p>
                <Lock className="size-4" />
            </div>

        </Card>
	)
}