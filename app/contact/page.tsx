import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { FieldGroup,Field,FieldLabel, FieldSeparator } from "@/components/ui/field";
import ContactForm from "@/components/contactUs/form";


export default function ContactPage() {
	return (
		<div className="mx-auto max-w-3xl py-20">
			<h1 className="mb-6 text-4xl font-bold">
				Tell Us About Your Project<span className="text-logo-blue text-5xl pl-1">.</span>
			</h1>
			<ContactForm />
		</div>
	);
}