require("dotenv").config();

const nodemailer = require("nodemailer");

console.log("CWD:", process.cwd());
console.log("EMAIL:", process.env.EMAIL);
console.log("APP_PASSWORD exists:", !!process.env.APP_PASSWORD);

module.exports = async (req, res) => {

    // Allow only POST requests
    if (req.method !== "POST") {
        return res.status(405).json({
            success: false,
            message: "Method Not Allowed",
        });
    }

    const { name, email, subject, message } = req.body;

    if (!name || !email || !message) {
        return res.status(400).json({
            success: false,
            message: "All fields are required",
        });
    }

    try {

        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: process.env.EMAIL,
                pass: process.env.APP_PASSWORD,
            },
        });

        await transporter.sendMail({
            from: `"Portfolio Contact" <${process.env.EMAIL}>`,
            to: process.env.EMAIL,
            replyTo: email,
            subject: subject
                ? `${subject} | ${name}`
                : `Portfolio Contact from ${name}`,
            html: `
                <div style="font-family: Arial, sans-serif; line-height: 1.6;">
                    <h2 style="color:#2563eb;">📩 New Portfolio Contact</h2>
                    <hr>
                    <p><strong>Name:</strong> ${name}</p>
                    <p><strong>Email:</strong> ${email}</p>
                    <p><strong>Subject:</strong> ${subject || "Not Provided"}</p>
                    <hr>
                    <h3>Message</h3>
                    <p>${message.replace(/\n/g, "<br>")}</p>
                </div>
            `,
        });

        return res.status(200).json({
            success: true,
            message: "Email sent successfully!",
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};