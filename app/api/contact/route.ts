import { resend } from "@/lib/resend";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
	try {
		const { name, email, message } = await request.json();

		if (!name || !email || !message) {
			return NextResponse.json(
				{ error: "Missing required fields" },
				{ status: 400 }
			);
		}

		// Send notification to Baby J Studios
		const notification = await resend.emails.send({
			from: process.env.EMAIL_FROM!,
			to: process.env.CONTACT_EMAIL!,
			replyTo: email,
			subject: "New Project Inquiry",
			text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
		});

		if (notification.error) {
			throw new Error(notification.error.message);
		}

		// Send confirmation to the client
		const confirmation = await resend.emails.send({
			from: process.env.EMAIL_FROM!,
			to: email,
			replyTo: process.env.CONTACT_EMAIL!,
			subject: "We've received your inquiry!",
			html: `
                <p>Hi ${name},</p>

                <p>
                    Thank you for reaching out to Baby J Studios!<br />
                    We've received your inquiry and will be in touch.
                </p>

                <p>
                    Best regards,<br />
                    <strong>Baby J Studios</strong>
                </p>
                `,
		});

		return NextResponse.json({
			success: true,
			confirmationSent: !confirmation.error,
		});
	} catch (error) {
		console.error(error);

		return NextResponse.json(
			{ error: "Unable to submit inquiry" },
			{ status: 500 }
		);
	}
}