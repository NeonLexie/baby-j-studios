import { StarterPage } from "@/components/starter-page";
import ProjectsCard from "@/components/projects/projectsCard";

export default function WorkPage() {
	return (
		<div className="mx-auto max-w-6xl px-6 py-12 flex flex-col gap-8">
			<h1 className="text-4xl font-bold">Professional Experience & Projects<span className="text-logo-blue text-5xl">.</span></h1>

			<div className="flex flex-col gap-4">
				<h2 className="text-2xl font-semibold">Professional Experience<span className="text-marigold text-3xl">.</span></h2>
				<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
					<ProjectsCard/>
					<ProjectsCard/>
					<ProjectsCard/>
					<ProjectsCard/>
				</div>
			</div>
			<div className="flex flex-col gap-4">
				<h2 className="text-2xl font-semibold">Freelance Projects<span className="text-marigold text-3xl">.</span></h2>
				<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
					<ProjectsCard/>
				</div>
			</div>
		</div>
	)
}