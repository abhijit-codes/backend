import puppeteer from "puppeteer";

export const generatePDF = async (resumeData) => {
  const browser = await puppeteer.launch({
    headless: "new",
  });

  const page = await browser.newPage();

  const html = `
    <html>
      <body>
        <h1>${resumeData.name}</h1>
        <p>${resumeData.email}</p>

        <h3>Skills</h3>
        <ul>
          ${resumeData.skills.map((s) => `<li>${s}</li>`).join("")}
        </ul>

        <h3>Education</h3>
        <p>${resumeData.education}</p>

        <h3>Experience</h3>
        <p>${resumeData.experience}</p>
      </body>
    </html>
  `;

  await page.setContent(html);

  const pdfBuffer = await page.pdf({
    format: "A4",
  });

  await browser.close();

  return pdfBuffer;
};