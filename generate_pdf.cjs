const fs = require('fs');
const PDFDocument = require('pdfkit');

const doc = new PDFDocument({
  size: 'A4',
  margins: { top: 45, bottom: 45, left: 50, right: 50 }
});

const outputPath = 'Forever_Minutes_Project_Report.pdf';
const stream = fs.createWriteStream(outputPath);
doc.pipe(stream);

// Colors
const primaryColor = '#0F0F0E';
const goldColor = '#C49A2C';
const darkGold = '#9E781B';
const textDark = '#1A1A1A';
const textMuted = '#555555';
const lightBg = '#F8F7F4';
const borderColor = '#E5E2D9';

// Header Banner
doc.rect(50, 45, 495, 80).fill(lightBg).stroke(borderColor);

doc.font('Helvetica-Bold').fontSize(20).fillColor(primaryColor);
doc.text('Forever Minutes', 65, 58);

doc.font('Helvetica-Bold').fontSize(11).fillColor(darkGold);
doc.text('REAL-TIME QUICK-COMMERCE & HYPER-LOCAL DELIVERY PLATFORM', 65, 82);

doc.font('Helvetica').fontSize(9).fillColor(textMuted);
doc.text('Author: Anup Tiwari  |  Full Stack Developer  |  KIET Group of Institutions', 65, 98);

doc.moveDown(3);

// Section 1: Project Overview & Links
doc.font('Helvetica-Bold').fontSize(13).fillColor(darkGold).text('1. PROJECT OVERVIEW & REPOSITORY', 50, 140);
doc.strokeColor(goldColor).lineWidth(1).moveTo(50, 156).lineTo(545, 156).stroke();

doc.font('Helvetica').fontSize(9.5).fillColor(textDark);
const summaryText = 
  "Forever Minutes is a high-concurrency, full-stack quick-commerce and hyper-local delivery platform designed " +
  "to deliver goods within minutes. The platform orchestrates complex multi-party workflows by providing dedicated, " +
  "synchronized interfaces for Customers, Store Partners, Delivery Riders, and System Administrators.";
doc.text(summaryText, 50, 166, { width: 495, align: 'justify', lineGap: 3 });

// GitHub Link Box
doc.rect(50, 215, 495, 34).fillAndStroke('#FFFDF9', goldColor);
doc.font('Helvetica-Bold').fontSize(9.5).fillColor(textDark).text('Official GitHub Repository: ', 65, 226, { continued: true });
doc.fillColor('#0066CC').text('https://github.com/that-iznitesh/ecommerce_minutes-main-updated', {
  link: 'https://github.com/that-iznitesh/ecommerce_minutes-main-updated',
  underline: true
});

// Section 2: Technical Stack
doc.font('Helvetica-Bold').fontSize(13).fillColor(darkGold).text('2. TECHNICAL ARCHITECTURE & STACK', 50, 265);
doc.strokeColor(goldColor).lineWidth(1).moveTo(50, 281).lineTo(545, 281).stroke();

const techGrid = [
  { category: 'Frontend Ecosystem', tech: 'React.js, Tailwind CSS, Leaflet Maps, Responsive SPA' },
  { category: 'Backend Services', tech: 'Node.js, Express.js, RESTful APIs, MVC Pattern' },
  { category: 'Real-Time Telemetry', tech: 'Socket.IO (Bi-directional WebSockets for live GPS & order state)' },
  { category: 'Database & In-Memory', tech: 'MongoDB (Document Store, Schemas), Redis (Session & Flash Caching)' },
  { category: 'DevOps & Tooling', tech: 'Docker (Containerization), Git, Postman, Vercel Hosting' }
];

let currentY = 290;
techGrid.forEach((item) => {
  doc.rect(50, currentY, 130, 22).fillAndStroke(lightBg, borderColor);
  doc.rect(180, currentY, 365, 22).stroke(borderColor);
  
  doc.font('Helvetica-Bold').fontSize(8.5).fillColor(textDark).text(item.category, 58, currentY + 6);
  doc.font('Helvetica').fontSize(8.5).fillColor(textDark).text(item.tech, 188, currentY + 6, { width: 350 });
  currentY += 22;
});

// Section 3: 4-Way Ecosystem
doc.font('Helvetica-Bold').fontSize(13).fillColor(darkGold).text('3. MULTI-ROLE UNIFIED ECOSYSTEM', 50, 415);
doc.strokeColor(goldColor).lineWidth(1).moveTo(50, 431).lineTo(545, 431).stroke();

const roles = [
  { role: 'Customer Interface', desc: 'Real-time store discovery, dynamic cart management, live courier tracking on map, and instant order lifecycle notifications.' },
  { role: 'Store Partner Portal', desc: 'Real-time order incoming queue, catalog & inventory management, dispatch staging, and order acceptance controls.' },
  { role: 'Delivery Rider Portal', desc: 'Live turn-by-turn route coordinates via Leaflet, automated pickup alerts, delivery proof status, and location streaming.' },
  { role: 'Administrator Dashboard', desc: 'Global platform analytics, dispute management, merchant verification, revenue tracking, and operational auditing.' }
];

let roleY = 440;
roles.forEach((r) => {
  doc.font('Helvetica-Bold').fontSize(9.5).fillColor(darkGold).text('•  ' + r.role + ': ', 50, roleY, { continued: true });
  doc.font('Helvetica').fontSize(9).fillColor(textDark).text(r.desc, { width: 495, lineGap: 2 });
  roleY += 26;
});

// Section 4: Key Features & Engineering Highlights
doc.font('Helvetica-Bold').fontSize(13).fillColor(darkGold).text('4. KEY ENGINEERING HIGHLIGHTS', 50, 560);
doc.strokeColor(goldColor).lineWidth(1).moveTo(50, 576).lineTo(545, 576).stroke();

const highlights = [
  'Sub-Second Telemetry: Bi-directional WebSocket pipeline using Socket.IO streaming real-time driver coordinates to customer devices.',
  'High-Throughput Caching: Redis in-memory cache layer handling burst read requests during peak ordering flash-sales.',
  'Spatial Search & Mapping: Leaflet-powered geolocation services computing proximity-based store selection and routing paths.',
  'Containerized Microservices: Dockerized setup decoupling data persistence, API gateway, and static client assets.'
];

let hlY = 586;
highlights.forEach((h) => {
  doc.font('Helvetica').fontSize(8.5).fillColor(textDark).text('✓  ' + h, 55, hlY, { width: 485, lineGap: 3 });
  hlY += 24;
});

// Footer
doc.rect(50, 715, 495, 40).fill(lightBg).stroke(borderColor);
doc.font('Helvetica-Bold').fontSize(9).fillColor(darkGold).text('Portfolio Profile Link:', 65, 724, { continued: true });
doc.font('Helvetica').fillColor('#0066CC').text('  https://anuptiwari-portfolio.vercel.app', {
  link: 'https://anuptiwari-portfolio.vercel.app',
  underline: true
});
doc.font('Helvetica').fontSize(8).fillColor(textMuted).text('Engineered by Anup Tiwari — Full Stack Developer', 65, 738);

doc.end();

stream.on('finish', () => {
  console.log('PDF successfully generated at: ' + outputPath);
});
