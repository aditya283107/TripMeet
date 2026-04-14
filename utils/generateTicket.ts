import jsPDF from "jspdf";
import QRCode from "qrcode";

export const generateTicket = async (booking: any) => {
  const doc = new jsPDF();

  // 🧾 HEADER
  doc.setFontSize(20);
  doc.text("TripMeet ✈️", 20, 20);

  doc.setFontSize(14);
  doc.text("Booking Ticket", 20, 30);

  // 🔹 LINE
  doc.line(20, 35, 190, 35);

  // 📄 DETAILS
  doc.setFontSize(12);

  doc.text(`Name: ${booking.user}`, 20, 50);
  doc.text(`Tour: ${booking.tour}`, 20, 60);
  doc.text(`Date: ${booking.date}`, 20, 70);
  doc.text(`Travelers: ${booking.travelers}`, 20, 80);

  // 🪪 GOVT IDS
  let startY = 95;

  if (booking.ids && booking.ids.length > 0) {
    doc.text("Govt IDs:", 20, startY);
    startY += 10;

    booking.ids.forEach((id: string, i: number) => {
      doc.text(`Traveler ${i + 1}: ${id}`, 20, startY);
      startY += 8;
    });
  }

  // 🔳 QR DATA (clean format)
  const qrData = `
TripMeet Ticket
Name: ${booking.user}
Tour: ${booking.tour}
Date: ${booking.date}
Travelers: ${booking.travelers}
Booking ID: ${booking.id}
`;

  try {
    // 🔥 GENERATE QR IMAGE
    const qrImage = await QRCode.toDataURL(qrData);

    // ADD QR (right side)
    doc.addImage(qrImage, "PNG", 140, 45, 45, 45);

    doc.setFontSize(10);
    doc.text("Scan for details", 140, 95);
  } catch (err) {
    console.error("QR generation failed", err);
  }

  // 🔹 FOOTER LINE
  doc.line(20, 150, 190, 150);

  // FOOTER TEXT
  doc.setFontSize(10);
  doc.text("Thank you for booking with TripMeet ✈️", 20, 160);
  doc.text("Have a safe and happy journey!", 20, 168);

  // 📄 SAVE FILE
  doc.save(`TripMeet-Ticket-${booking.id}.pdf`);
};