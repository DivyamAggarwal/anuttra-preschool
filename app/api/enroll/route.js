// import nodemailer from "nodemailer";

// export async function POST(request) {
//   try {
//     const body = await request.json();

//     const {
//       parentName,
//       childName,
//       dob,
//       program,
//       email,
//       phone,
//       startDate,
//       source,
//       message,
//     } = body;

//     // --- Server-side validation ---
//     if (!parentName || !childName || !dob || !program || !email || !phone) {
//       return new Response(
//         JSON.stringify({ error: "Missing required fields." }),
//         { status: 400 }
//       );
//     }

//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//     if (!emailRegex.test(email)) {
//       return new Response(
//         JSON.stringify({ error: "Invalid email format." }),
//         { status: 400 }
//       );
//     }

//     const phoneRegex = /^[0-9]{10}$/;
//     if (!phoneRegex.test(phone)) {
//       return new Response(
//         JSON.stringify({ error: "Phone number must be 10 digits." }),
//         { status: 400 }
//       );
//     }

//     // --- Gmail transporter ---
//     const transporter = nodemailer.createTransport({
//       service: "gmail",
//       auth: {
//         user: process.env.SMTP_USER,
//         pass: process.env.SMTP_PASS,
//       },
//     });

//     const mailText = `
// New Admission Inquiry – Anuttra Preschool

// Parent / Guardian Name: ${parentName}
// Parent Email: ${email}
// Phone Number: ${phone}

// Child Name: ${childName}
// Date of Birth: ${dob}
// Program Interested In: ${program}

// Preferred Start Date: ${startDate || "Not specified"}
// Heard About Us Via: ${source || "Not specified"}

// Message:
// ${message || "No additional message"}
//     `;

//     await transporter.sendMail({
//       from: `"Anuttra Preschool Website" <${process.env.SMTP_USER}>`,
//       to: process.env.TO_EMAIL || process.env.SMTP_USER,
//       subject: `New Admission Inquiry - ${childName}`,
//       text: mailText,
//     });

//     return new Response(JSON.stringify({ ok: true }), { status: 200 });
//   } catch (err) {
//     console.error("Enroll API error:", err);
//     return new Response(
//       JSON.stringify({ error: "Server error. Please try again later." }),
//       { status: 500 }
//     );
//   }
// }
import nodemailer from "nodemailer";

export async function POST(request) {
  try {
    const body = await request.json();

    const {
      parentName,
      childName,
      dob,
      program,
      email,
      phone,
      startDate,
      source,
      message,
    } = body;

    // validation...
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[0-9]{10}$/;

    if (!parentName || !childName || !dob || !program || !email || !phone) {
      return new Response(JSON.stringify({ error: "Missing required fields." }), { status: 400 });
    }
    if (!emailRegex.test(email)) {
      return new Response(JSON.stringify({ error: "Invalid email format." }), { status: 400 });
    }
    if (!phoneRegex.test(phone)) {
      return new Response(JSON.stringify({ error: "Phone number must be 10 digits." }), { status: 400 });
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    const mailText = `
New Admission Inquiry – Anuttra Preschool

Parent / Guardian: ${parentName}
Parent Email: ${email}
Phone: ${phone}

Child Name: ${childName}
DOB: ${dob}
Program: ${program}

Preferred Start Date: ${startDate || "Not specified"}
Heard about us via: ${source || "Not specified"}

Message:
${message || "No additional message"}
`;

    await transporter.sendMail({
      from: `"Anuttra Preschool Website" <${process.env.SMTP_USER}>`,
      to: process.env.TO_EMAIL || process.env.SMTP_USER,
      subject: `New Admission Inquiry - ${childName}`,
      text: mailText,
    });

    return new Response(JSON.stringify({ ok: true }), { status: 200 });
  } catch (err) {
    console.error("Enroll API error:", err);
    return new Response(
      JSON.stringify({ error: "Server error. Please try again later." }),
      { status: 500 }
    );
  }
}
