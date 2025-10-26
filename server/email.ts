import nodemailer from "nodemailer";
import type { InsertContact } from "@shared/schema";

const createTransporter = () => {
  return nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 587,
    secure: false,
    auth: {
      user: process.env.EMAIL_USER || "wholegreenfoundation@gmail.com",
      pass: process.env.EMAIL_PASSWORD || "",
    },
  });
};

export async function sendContactEmail(submission: InsertContact) {
  const submissionTypeText: Record<string, string> = {
    partner: "Partnership Request",
    volunteer: "Volunteer Application",
    contact: "Contact Form",
  };

  const emailSubject = `New ${submissionTypeText[submission.submissionType] || "Submission"} from ${submission.name}`;

  let emailBody = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #053003;">New ${submissionTypeText[submission.submissionType] || "Submission"}</h2>
      <p><strong>Name:</strong> ${submission.name}</p>
      <p><strong>Email:</strong> ${submission.email}</p>
  `;

  if (submission.interest) {
    emailBody += `<p><strong>Interest:</strong> ${submission.interest}</p>`;
  }

  emailBody += `
      <p><strong>Message:</strong></p>
      <p style="background-color: #f5f5f5; padding: 15px; border-radius: 5px;">${submission.message}</p>
      <hr style="margin: 20px 0; border: none; border-top: 1px solid #e0e0e0;">
      <p style="color: #666; font-size: 12px;">
        This email was sent from the Wholegreen Foundation website contact form.
      </p>
    </div>
  `;

  const mailOptions = {
    from: `"Wholegreen Foundation Website" <${process.env.EMAIL_USER || "wholegreenfoundation@gmail.com"}>`,
    to: "wholegreenfoundation@gmail.com",
    subject: emailSubject,
    html: emailBody,
    replyTo: submission.email,
  };

  try {
    const transporter = createTransporter();
    await transporter.sendMail(mailOptions);
    return { success: true };
  } catch (error) {
    console.error("Error sending email:", error);
    return { success: false, error };
  }
}
