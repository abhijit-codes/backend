import nodemailer from "nodemailer";

export const sendEmailWithPDF = async (email, pdfBuffer) => {
  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: "pandaabhijit326@gmail.com",
        pass: "aahgvzfqkohcscxe", // ⚠️ use app password
      },
    });

    const mailOptions = {
      from: "yourgmail@gmail.com",
      to: email,
      subject: "Your Resume PDF",
      text: "Please find your resume attached.",
      attachments: [
        {
          filename: "resume.pdf",
          content: pdfBuffer,
        },
      ],
    };

    await transporter.sendMail(mailOptions);

    return { success: true };
  } catch (error) {
    console.error(error);
    return { success: false };
  }
};