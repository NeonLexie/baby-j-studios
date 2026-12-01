import { Card } from "../ui/card";
import { FieldGroup, Field, FieldLabel } from "../ui/field";
import { Button } from "../ui/button";

export default function ContactForm() {
    return (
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
    )
}