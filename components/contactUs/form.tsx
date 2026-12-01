'use client';
import { Card } from "../ui/card";
import { FieldGroup, Field, FieldLabel, FieldError } from "../ui/field";
import { Button } from "../ui/button";
import { useState } from "react";

export default function ContactForm() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        company: "",
        message: ""
    });
    const [nameError, setNameError] = useState("");
    const [emailError, setEmailError] = useState(""); 
    const [messageError, setMessageError] = useState(""); 

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        if (!formData.name) {
            setNameError("Name is required");
            return;
        }
        setNameError("");
        if (!formData.email) {
            setEmailError("Email is required");
            return;
        }
        setEmailError("");
        if (!formData.message) {
            setMessageError("Message is required");
            return;
        }
        setMessageError("");
        await fetch("/api/contact", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(formData)
        });
    }
    
    return (
        <Card className="p-6">
				<form className="flex flex-col gap-6" onSubmit={handleSubmit}>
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
                                value={formData.name}
                                onChange={handleChange}
							/>
                            {nameError && <FieldError className="text-destructive mt-1">{nameError}</FieldError>}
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
                                value={formData.email}
                                onChange={handleChange}
							/>
                            {emailError && <FieldError className="text-destructive mt-1">{emailError}</FieldError>}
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
                                value={formData.company}
                                onChange={handleChange}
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
                                value={formData.message}
                                onChange={handleChange}
								rows={5}
							/>
                            {messageError && <FieldError className="text-destructive mt-1">{messageError}</FieldError>}
						</Field>
					</FieldGroup>
					<Button className="bg-logo-blue  hover:bg-blush-pink" type="submit">
						Submit
					</Button>
				</form>
			</Card>
    )
}