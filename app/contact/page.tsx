import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { FieldGroup,Field,FieldLabel, FieldSeparator } from "@/components/ui/field";


export default function ContactPage() {
	return (
		<div className="mx-auto max-w-3xl py-20">
			<h1 className="mb-6 text-4xl font-bold">
				Tell Us About Your Project<span className="text-logo-blue text-5xl pl-1">.</span>
			</h1>
			<Card className="p-6">
				<form className="flex flex-col gap-6">
					<FieldGroup>
						<Field>
							<FieldLabel className="text-lg" htmlFor="name">
								Name
							</FieldLabel>
							<input
								className="mt-2 block w-full rounded-md border border-blush-pink p-2"
								type="text"
								id="name"
								name="name"
								placeholder="John Doe"
							/>
						</Field>
						<Field>
							<FieldLabel className="text-lg" htmlFor="email">
								Email
							</FieldLabel>
							<input
								className="mt-2 block w-full rounded-md border border-blush-pink p-2"
								type="email"
								id="email"
								name="email"
								placeholder="john.doe@example.com"
							/>
						</Field>
						<Field>
							<FieldLabel className="text-lg" htmlFor="company">
								Company Name <span className='text-siamese-gray'>(Optional)</span>
							</FieldLabel>
							<input
								className="mt-2 block w-full rounded-md border border-blush-pink p-2"
								type="text"
								id="company"
								name="company"
								placeholder="Acme Corp"
							/>
						</Field>
					</FieldGroup>
					
					<FieldGroup>
						<Field>
							<FieldLabel className="text-lg" htmlFor="message">
								Message
							</FieldLabel>
							<textarea
								className="mt-2 block w-full rounded-md border border-blush-pink p-2"
								id="message"
								name="message"
								placeholder="Tell us about your project..."
								rows={5}
							/>
						</Field>
					</FieldGroup>
					<Button className="bg-logo-blue  hover:bg-blush-pink">
						Submit
					</Button>
				</form>
			</Card>
		</div>
	);
}