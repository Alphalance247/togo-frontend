import { jsPDF } from "jspdf";

/**
 * jsPDF ships WinAnsi core fonts (no ₦ glyph), so normalize currency and
 * non-Latin-1 characters to keep every PDF readable.
 */
const sanitizeText = (value) =>
  String(value ?? "")
    .replace(/₦/g, "NGN ")
    .replace(/—/g, "-")
    .replace(/[^\u0020-\u007E\u00A0-\u00FF]/g, "")
    .trim();

const toSafeFilename = (value) =>
  String(value || "event-ticket")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48) || "event-ticket";

/**
 * Best-effort image loader for remote event banners.
 * Returns null if CORS or network prevents embedding so the PDF still downloads.
 */
const loadBannerDataUrl = async (url) => {
  if (!url) return null;
  try {
    const response = await fetch(url, { mode: "cors" });
    if (!response.ok) return null;
    const blob = await response.blob();
    const mime = blob.type || "";
    const format = mime.includes("png")
      ? "PNG"
      : mime.includes("jpeg") || mime.includes("jpg")
        ? "JPEG"
        : null;
    if (!format) return null;

    const dataUrl = await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });

    return { dataUrl, format };
  } catch {
    return null;
  }
};

/**
 * Generates and downloads a formatted PDF ticket pass for an event booking.
 */
export const downloadEventTicketPdf = async ({
  category = "Event",
  title = "Event Ticket",
  subtitle = "",
  banner = null,
  venue = "-",
  date = "-",
  time = "-",
  orderNumber = "-",
  quantity = 1,
  cost = "-",
  ticketCode = "",
  issuedTickets = [],
  status = "CONFIRMED",
}) => {
  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 16;
  const contentWidth = pageWidth - margin * 2;
  let y = 16;

  // Outer card background
  doc.setFillColor(250, 250, 250);
  doc.setDrawColor(228, 228, 231);
  doc.roundedRect(margin, y, contentWidth, 255, 5, 5, "FD");

  // Dark header bar
  doc.setFillColor(24, 24, 27);
  doc.roundedRect(margin, y, contentWidth, 28, 5, 5, "F");
  doc.rect(margin, y + 20, contentWidth, 8, "F");

  // Brand title
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(14);
  doc.text("TO-GO EVENT TICKET PASS", margin + 8, y + 12);

  doc.setTextColor(212, 212, 216);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.text("Present this pass at the event venue for entry", margin + 8, y + 19);

  // Confirmed badge on right
  const statusLabel = sanitizeText(status || "CONFIRMED").toUpperCase();
  doc.setFillColor(234, 179, 8);
  doc.roundedRect(pageWidth - margin - 36, y + 8, 28, 9, 2.5, 2.5, "F");
  doc.setTextColor(24, 24, 27);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.5);
  doc.text(statusLabel, pageWidth - margin - 22, y + 14, { align: "center" });

  y += 36;

  // Optional event banner image
  const loadedBanner = await loadBannerDataUrl(banner);
  if (loadedBanner) {
    try {
      const bannerHeight = 46;
      doc.addImage(
        loadedBanner.dataUrl,
        loadedBanner.format,
        margin + 8,
        y,
        contentWidth - 16,
        bannerHeight,
        undefined,
        "FAST"
      );
      y += bannerHeight + 8;
    } catch {
      // Skip banner if jsPDF rejects the image encoding
    }
  }

  // Category pill
  const catText = sanitizeText(category || "Event");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.5);
  const catWidth = Math.min(doc.getTextWidth(catText) + 10, 60);
  doc.setFillColor(254, 240, 138);
  doc.roundedRect(margin + 8, y, catWidth, 7, 2, 2, "F");
  doc.setTextColor(28, 25, 23);
  doc.text(catText, margin + 13, y + 4.8);
  y += 13;

  // Event Title & Ticket Option
  doc.setTextColor(23, 23, 23);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(17);
  const titleLines = doc.splitTextToSize(
    sanitizeText(title),
    contentWidth - 16
  );
  doc.text(titleLines, margin + 8, y);
  y += titleLines.length * 7 + 1;

  if (subtitle) {
    doc.setTextColor(113, 113, 122);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);
    doc.text(sanitizeText(subtitle), margin + 8, y);
    y += 7;
  }

  // Divider
  y += 3;
  doc.setDrawColor(212, 212, 216);
  doc.setLineWidth(0.3);
  doc.line(margin + 8, y, pageWidth - margin - 8, y);
  y += 9;

  // Venue (full width)
  doc.setTextColor(115, 115, 115);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.text("VENUE", margin + 8, y);
  y += 5;

  doc.setTextColor(38, 38, 38);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  const venueLines = doc.splitTextToSize(
    sanitizeText(venue),
    contentWidth - 16
  );
  doc.text(venueLines, margin + 8, y);
  y += venueLines.length * 5.5 + 6;

  // 2-Column Metadata Grid
  const leftColX = margin + 8;
  const rightColX = margin + contentWidth / 2 + 2;
  const colWidth = contentWidth / 2 - 12;

  const drawFieldRow = (leftLabel, leftValue, rightLabel, rightValue) => {
    doc.setTextColor(115, 115, 115);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.text(leftLabel, leftColX, y);
    if (rightLabel) {
      doc.text(rightLabel, rightColX, y);
    }

    y += 5;
    doc.setTextColor(38, 38, 38);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10.5);

    const leftLines = doc.splitTextToSize(sanitizeText(leftValue), colWidth);
    const rightLines = rightLabel
      ? doc.splitTextToSize(sanitizeText(rightValue), colWidth)
      : [];

    doc.text(leftLines, leftColX, y);
    if (rightLines.length > 0) {
      doc.text(rightLines, rightColX, y);
    }

    const maxLines = Math.max(leftLines.length, rightLines.length, 1);
    y += maxLines * 5.5 + 6;
  };

  drawFieldRow("DATE", date, "TIME", time);
  drawFieldRow(
    "ORDER NUMBER",
    orderNumber,
    "QUANTITY",
    `${quantity} ${Number(quantity) === 1 ? "ticket" : "tickets"}`
  );
  drawFieldRow(
    "TOTAL PAID",
    cost,
    ticketCode && issuedTickets.length <= 1 ? "TICKET CODE" : "STATUS",
    ticketCode && issuedTickets.length <= 1 ? ticketCode : statusLabel
  );

  // Issued Tickets List (when multiple tickets exist)
  if (issuedTickets.length > 1) {
    y += 2;
    doc.setDrawColor(228, 228, 231);
    doc.line(margin + 8, y, pageWidth - margin - 8, y);
    y += 8;

    doc.setTextColor(82, 82, 91);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.text(`ISSUED TICKETS (${issuedTickets.length})`, margin + 8, y);
    y += 6;

    issuedTickets.forEach((ticket, idx) => {
      if (y > pageHeight - 36) {
        doc.addPage();
        y = 20;
      }

      const codeText = sanitizeText(
        ticket.code || ticket.ticket_number || `Ticket ${idx + 1}`
      );
      const optionText = sanitizeText(ticket.ticket_option || subtitle || "");

      doc.setFillColor(255, 255, 255);
      doc.setDrawColor(228, 228, 231);
      doc.roundedRect(margin + 8, y, contentWidth - 16, 10, 2, 2, "FD");

      doc.setTextColor(24, 24, 27);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(9.5);
      doc.text(`#${idx + 1}  ${codeText}`, margin + 12, y + 6.5);

      if (optionText) {
        doc.setTextColor(113, 113, 122);
        doc.setFont("helvetica", "normal");
        doc.setFontSize(9);
        doc.text(optionText, pageWidth - margin - 12, y + 6.5, {
          align: "right",
        });
      }

      y += 12.5;
    });
  }

  // Perforated dashed tear line near bottom
  const footerY = Math.min(Math.max(y + 10, 240), pageHeight - 28);
  doc.setDrawColor(161, 161, 170);
  doc.setLineDashPattern([2, 2], 0);
  doc.line(margin + 6, footerY, pageWidth - margin - 6, footerY);
  doc.setLineDashPattern([], 0);

  doc.setTextColor(113, 113, 122);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.text(
    "Powered by To-Go Mobility  |  Keep this pass safe for event check-in.",
    pageWidth / 2,
    footerY + 8,
    { align: "center" }
  );

  const filename = `togo-ticket-${toSafeFilename(title)}-${toSafeFilename(orderNumber)}.pdf`;
  doc.save(filename);
};
