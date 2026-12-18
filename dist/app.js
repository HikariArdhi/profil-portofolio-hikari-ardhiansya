"use strict";
const showProjectDocuments=window.portfolioConfig?.showProjectDocuments===true;
const projects = [
  {
    "id": "delivery-documents",
    "category": "automation",
    "title": "Delivery note automation",
    "original": "Delivery Document Automation",
    "type": "Logistics · Change priorities",
    "tone": "sand",
    "tools": ["Change requests","Project delivery","UiPath","Email workflows","Document tracking"],
    "intro": "I prioritized document lookup and tracking ahead of a system migration. The workflow cut staffing needs from six administrators to three.",
    "context": "The logistics team downloaded shipping instructions, looked up document numbers and prepared delivery notes by hand. As new requests came in, the customer was also planning to migrate to a new system the following year.",
    "solution": "I focused first on improvements the team could use in the current system while preparing for the migration. I automated attachment downloads, document lookup, delivery note creation and updates to the tracker.",
    "value": "The team needed three administrators instead of six to prepare delivery notes, a 50% reduction for this process.",
    "note": "Public version 1.0 reconstructs the project from its description and an internal proposal. The logistics client, contacts, internal systems, and sensitive data are anonymous. Controls and role assignments are proposed. Scheduling, costs, and time simulations are illustrative. UAT scenarios describe a test plan; internal results and screenshots are private.",
    "visual": "delivery",
    "documents": [{"kind":"proposal","name":"Proposal","desc":"Business context, options, scope, risks, timeline, and simulated costs and benefits.","preview":"reader.html?project=delivery&doc=proposal&view=page","pdf":"assets/delivery/v1.0/Proposal_Otomasi_Dokumen_Pengiriman_Hikari_Ardhiansya.pdf","download":"assets/delivery/v1.0/Proposal_Otomasi_Dokumen_Pengiriman_Hikari_Ardhiansya.docx","format":"Word"},{"kind":"brd","name":"BRD","desc":"Business goals, stakeholders, requirements, rules, and acceptance criteria.","preview":"reader.html?project=delivery&doc=brd&view=page","pdf":"assets/delivery/v1.0/BRD_Otomasi_Dokumen_Pengiriman_Hikari_Ardhiansya.pdf","download":"assets/delivery/v1.0/BRD_Otomasi_Dokumen_Pengiriman_Hikari_Ardhiansya.docx","format":"Word"},{"kind":"prd","name":"PRD","desc":"Feature priorities, user journey, eight user stories, and acceptance criteria.","preview":"reader.html?project=delivery&doc=prd&view=page","pdf":"assets/delivery/v1.0/PRD_Otomasi_Dokumen_Pengiriman_Hikari_Ardhiansya.pdf","download":"assets/delivery/v1.0/PRD_Otomasi_Dokumen_Pengiriman_Hikari_Ardhiansya.docx","format":"Word"},{"kind":"fsd","name":"FSD","desc":"Architecture, logical data model, recovery, duplicate prevention, and 24 proposed UAT scenarios.","preview":"reader.html?project=delivery&doc=fsd&view=page","pdf":"assets/delivery/v1.0/FSD_Otomasi_Dokumen_Pengiriman_Hikari_Ardhiansya.pdf","download":"assets/delivery/v1.0/FSD_Otomasi_Dokumen_Pengiriman_Hikari_Ardhiansya.docx","format":"Word"},{"kind":"requirements","name":"Requirements gathering","desc":"Requirements, sources, assumptions, and questions for further validation.","preview":"reader.html?project=delivery&doc=requirements&view=page","pdf":"assets/delivery/v1.0/Requirement_Gathering_Otomasi_Dokumen_Pengiriman_Hikari_Ardhiansya.pdf","download":"assets/delivery/v1.0/Requirement_Gathering_Otomasi_Dokumen_Pengiriman_Hikari_Ardhiansya.docx","format":"Word"},{"kind":"presentation","name":"Presentation","desc":"Eleven slides with editable diagrams and tables.","preview":"reader.html?project=delivery&doc=presentation&view=page","pdf":"assets/delivery/v1.0/Presentasi_Otomasi_Dokumen_Pengiriman_Hikari_Ardhiansya.pdf","download":"assets/delivery/v1.0/Presentasi_Otomasi_Dokumen_Pengiriman_Hikari_Ardhiansya.pptx","format":"PowerPoint"},{"kind":"case-study","name":"Public case study","desc":"Eight pages on the business problem, workflow, and benefits.","preview":"reader.html?project=delivery&doc=case-study&view=page","pdf":"assets/delivery/v1.0/Studi_Kasus_Otomasi_Dokumen_Pengiriman_Hikari_Ardhiansya_Publik.pdf","download":"assets/delivery/v1.0/Studi_Kasus_Otomasi_Dokumen_Pengiriman_Hikari_Ardhiansya_Publik.pdf","format":"PDF"}],
    "facts": [{"label":"My role","value":"Automation Developer"},{"label":"Industry","value":"Logistics","detail":"Client identity withheld."},{"label":"Administrators needed","value":"6 → 3","detail":"50% fewer administrators for this workflow."},{"label":"Documentation","value":"7 document types","detail":"Public version 1.0.","visibility":"documents","documentCount":true}],
    "simulation": "Illustrative scenario: at 1,000 documents per month, reducing active handling time from 15 to 5 minutes would free about 166.67 staff hours. At an assumed IDR 50,000 per hour, that time is valued at about IDR 8,333,333 per month. This is not a measured time or cash saving and is separate from the reported staffing change.",
    "simulationMetrics": [{"value":"166.67 hours/month","label":"Illustrative staff time freed"},{"value":"1,000 documents/month","label":"Assumed volume"}],
    "documentVersion": "1.0",
    "documentsIntro": "Public version 1.0 · Proposal, BRD, PRD, FSD, requirements gathering, and presentation. Company identities and sensitive data are omitted. Design and UAT details are proposals; simulations use illustrative data.",
    "bundle": "assets/delivery/v1.0/Paket_Dokumentasi_Otomasi_Dokumen_Pengiriman_Hikari_Ardhiansya.zip",
    "bundleDescription": "Version 1.0 · 5 Word files, 7 PDFs, an editable PowerPoint deck, and 6 SVG diagrams · About 2.8 MB",
    "architecture": "assets/delivery/v1.0/Arsitektur_Otomasi_Dokumen_Pengiriman_Publik.svg",
    "architectureAlt": "An emailed shipping instruction passes through UiPath and the operations system to the PDF archive and tracker. A transaction register and exception review are proposed controls.",
    "architectureCaption": "Reconstructed workflow with internal system names and data removed. The transaction register, locks, and checkpoints are proposed. Select the diagram to enlarge it.",
    "kicker": "PT Netmarks Indonesia · Logistics",
    "featured": true,
    "areas": ["delivery"],
    "solutionHeading": "How I prioritized changes"
  },
  {
    "id": "shopee-checkout",
    "category": "delivery",
    "title": "Shopee checkout recovery",
    "original": "Shopee checkout recovery",
    "type": "Simulated case study · Bootcamp",
    "tone": "green",
    "featured": true,
    "tools": ["Project planning","Cost estimation","Risk management","User acceptance testing (UAT)","Release planning","BRD","PRD","FSD"],
    "intro": "I planned a 20-week rollout for a checkout feature that helps shoppers switch sellers when an item sells out.",
    "context": "I analyzed 45 sample checkouts. Stockouts affected 23 of the 26 unpaid checkouts, so I prioritized switching sellers over restock alerts. I defined the scope in the BRD, PRD and FSD and linked business rules to six user stories and their acceptance criteria.",
    "solutionHeading": "Schedule, ownership and budget",
    "solution": "I built a 20-week plan with owners and milestones for development, user acceptance testing (UAT) and rollout. I estimated 284 person-days of work and a budget of IDR 363 million, including a 10% contingency.",
    "valueHeading": "Prototype results and pilot proposal",
    "value": "Both participants switched sellers without help in the prototype. I proposed a four-week pilot with a target of raising 24-hour checkout conversion by 5 percentage points. I recommended pausing the pilot if any shopper was charged twice.",
    "kicker": "dibimbing.id · Business Analyst and Product Strategy Bootcamp",
    "facts": [{"label":"Planned duration","value":"20 weeks"},{"label":"Estimated effort","value":"284 person-days"},{"label":"Estimated budget","value":"IDR 363 million","detail":"Includes 10% contingency."},{"label":"Prototype test","value":"2 of 2 participants","detail":"Switched sellers without help."}],
    "visual": "checkout",
    "documents": []
  },
  {
    "id": "invoice-approval",
    "category": "automation",
    "title": "Invoice review and payment approvals",
    "original": "Invoice Review & Payment Approval Automation",
    "type": "Finance · Project coordination",
    "tone": "peach",
    "featured": true,
    "tools": ["Stakeholder coordination","Rollout","Power Apps","Power Automate","SharePoint","Microsoft Teams"],
    "intro": "I worked with the project manager to define how Procurement and Accounting would review invoices and handle exceptions in one app.",
    "context": "Procurement printed invoices for Accounting and collected signatures for payment approvals. I was the business analyst and sole developer. The project manager and I defined who would review invoices, set payment dates and handle exceptions.",
    "solution": "Vendors continued emailing invoices. I moved both review teams into a shared app and removed a handoff by notifying vendors directly if either team rejected an invoice. If management rejected a payment request, it went back to Accounting for review.",
    "value": "Managers, general managers and directors could approve payment requests in Microsoft Teams every Wednesday and Friday without signing paper forms. I wrote user guides and resolved issues that staff reported after rollout.",
    "note": "Version 1.0 is based on the project description. The company is anonymous. Actual dates and invoice volumes are unconfirmed. Architecture, batch timings, and the serial digital approval route are proposed design details. Costs and benefits are illustrative; actual UAT results, screenshots, and internal examples are private.",
    "facts": [{"label":"My role","value":"Business analyst and sole developer"},{"label":"Project team","value":"One project manager and me"},{"label":"Approval batches","value":"Wednesday and Friday","detail":"Accounting enters the payment date during review."},{"label":"Platform","value":"Microsoft","detail":"Power Apps, Power Automate, SharePoint, and Teams."}],
    "simulation": "Illustrative scenario: at 240 invoices per month, reducing active handling time from 18 to 8 minutes would free 40 staff hours. If 10% of invoices were still printed at three pages each, 648 pages would be avoided. The model values time and printing at IDR 2,324,000 per month. These figures do not represent measured savings or a confirmed staffing change.",
    "simulationMetrics": [{"value":"40 hours/month","label":"Estimated staff time freed"},{"value":"648 pages/month","label":"Estimated printing avoided"}],
    "visual": "approval",
    "documents": [{"kind":"proposal","name":"Proposal","preview":"reader.html?project=invoice&doc=proposal&view=page","download":"assets/invoice/v1.0/Proposal_Invoice_Persetujuan_Pembayaran_Hikari_Ardhiansya.docx","format":"Word","pdf":"assets/invoice/v1.0/Proposal_Invoice_Persetujuan_Pembayaran_Hikari_Ardhiansya.pdf"},{"kind":"brd","name":"BRD","preview":"reader.html?project=invoice&doc=brd&view=page","download":"assets/invoice/v1.0/BRD_Invoice_Persetujuan_Pembayaran_Hikari_Ardhiansya.docx","format":"Word","pdf":"assets/invoice/v1.0/BRD_Invoice_Persetujuan_Pembayaran_Hikari_Ardhiansya.pdf"},{"kind":"prd","name":"PRD","preview":"reader.html?project=invoice&doc=prd&view=page","download":"assets/invoice/v1.0/PRD_Invoice_Persetujuan_Pembayaran_Hikari_Ardhiansya.docx","format":"Word","pdf":"assets/invoice/v1.0/PRD_Invoice_Persetujuan_Pembayaran_Hikari_Ardhiansya.pdf"},{"kind":"fsd","name":"FSD","preview":"reader.html?project=invoice&doc=fsd&view=page","download":"assets/invoice/v1.0/FSD_Invoice_Persetujuan_Pembayaran_Hikari_Ardhiansya.docx","format":"Word","pdf":"assets/invoice/v1.0/FSD_Invoice_Persetujuan_Pembayaran_Hikari_Ardhiansya.pdf"},{"kind":"requirements","name":"Requirements gathering","preview":"reader.html?project=invoice&doc=requirements&view=page","download":"assets/invoice/v1.0/Requirement_Gathering_Invoice_Persetujuan_Pembayaran_Hikari_Ardhiansya.docx","format":"Word","pdf":"assets/invoice/v1.0/Requirement_Gathering_Invoice_Persetujuan_Pembayaran_Hikari_Ardhiansya.pdf"},{"kind":"presentation","name":"Presentation","preview":"reader.html?project=invoice&doc=presentation&view=page","download":"assets/invoice/v1.0/Presentasi_Invoice_Persetujuan_Pembayaran_Hikari_Ardhiansya.pptx","format":"PowerPoint","pdf":"assets/invoice/v1.0/Presentasi_Invoice_Persetujuan_Pembayaran_Hikari_Ardhiansya.pdf"}],
    "documentVersion": "1.0",
    "bundle": "assets/invoice/v1.0/Paket_Dokumentasi_Invoice_Persetujuan_Pembayaran_Hikari_Ardhiansya.zip",
    "bundleDescription": "Version 1.0 · 5 Word files, a PowerPoint deck, a presentation PDF, and 7 SVG diagrams · About 9.5 MB",
    "architecture": "assets/invoice/v1.0/diagrams/architecture.svg",
    "architectureAlt": "Vendor email flows through Power Automate into SharePoint; Procurement and Accounting review invoices in Power Apps and managers approve them in Teams.",
    "architectureCaption": "Proposed architecture within Microsoft’s platform. Storage, batch controls, and recovery are reconstructed for this portfolio. Select the diagram to enlarge it.",
    "kicker": "Vivere Group · Accounts payable",
    "areas": ["delivery"],
    "solutionHeading": "Coordinating the handoffs",
    "valueHeading": "Rollout and user support"
  },
  {
    "id": "procurement",
    "category": "automation",
    "title": "Procurement automation",
    "original": "Procurement automation",
    "type": "Procurement · Workflow rollout",
    "tone": "sage",
    "featured": false,
    "tools": ["Power Apps","Power Automate","Microsoft Teams","SharePoint","UiPath"],
    "intro": "I moved purchase requests online while preserving each division’s approval rules. Managers could approve remotely, and staff could track orders through goods receipt.",
    "context": "Staff created purchase requests, purchase orders and goods receipts in Word, printed them and collected signatures in person. Requesters had no reliable way to tell whose approval was still pending.",
    "solution": "I mapped the two or three approval levels required by each division. Staff submit requests in Power Apps, and Power Automate routes them through Microsoft Teams. UiPath generates the documents, which are stored in SharePoint and emailed to the requester.",
    "value": "Managers can approve requests remotely. Requesters can track their orders in SharePoint and record receipt of goods in the app. Rejected requests trigger an email to the requester.",
    "note": "Version 1.3 reconstructs the project for this portfolio. Additional design details are proposals; costs and benefits are illustrative. Actual UAT results, screenshots, and internal usage examples are private.",
    "facts": [{"label":"My role","value":"Automation Developer"},{"label":"Approval rules","value":"2 or 3 levels","detail":"Depending on the division."},{"label":"Tracking","value":"SharePoint"},{"label":"Scope","value":"Request to goods receipt"}],
    "simulation": "Illustrative scenario: reducing active handling time from 10 to 2 minutes across 375 requests would free 50 staff hours per month. The printing estimate assumes 300 completed requests, three two-page documents per request, and 10% still printed. Together, staff time and avoided printing are valued at IDR 3,310,000 per month in this model. These are estimates, not measured cash savings.",
    "simulationMetrics": [{"value":"50 hours/month","label":"Estimated staff time freed"},{"value":"1,620 pages/month","label":"Estimated printing avoided"}],
    "visual": "procurement",
    "documents": [{"kind":"proposal","preview":"reader.html?project=procurement&doc=proposal&view=page","download":"assets/procurement/v1.3/Proposal_Otomasi_Procurement_Hikari_Ardhiansya.docx","format":"Word","name":"Proposal","pdf":"assets/procurement/v1.3/Proposal_Otomasi_Procurement_Hikari_Ardhiansya.pdf"},{"kind":"brd","preview":"reader.html?project=procurement&doc=brd&view=page","download":"assets/procurement/v1.3/BRD_Otomasi_Procurement_Hikari_Ardhiansya.docx","format":"Word","name":"BRD","pdf":"assets/procurement/v1.3/BRD_Otomasi_Procurement_Hikari_Ardhiansya.pdf"},{"kind":"prd","preview":"reader.html?project=procurement&doc=prd&view=page","download":"assets/procurement/v1.3/PRD_Otomasi_Procurement_Hikari_Ardhiansya.docx","format":"Word","name":"PRD","pdf":"assets/procurement/v1.3/PRD_Otomasi_Procurement_Hikari_Ardhiansya.pdf"},{"kind":"fsd","preview":"reader.html?project=procurement&doc=fsd&view=page","download":"assets/procurement/v1.3/FSD_Otomasi_Procurement_Hikari_Ardhiansya.docx","format":"Word","name":"FSD","pdf":"assets/procurement/v1.3/FSD_Otomasi_Procurement_Hikari_Ardhiansya.pdf"},{"kind":"requirements","preview":"reader.html?project=procurement&doc=requirements&view=page","download":"assets/procurement/v1.3/Requirement_Gathering_Otomasi_Procurement_Hikari_Ardhiansya.docx","format":"Word","name":"Requirements gathering","pdf":"assets/procurement/v1.3/Requirement_Gathering_Otomasi_Procurement_Hikari_Ardhiansya.pdf"},{"kind":"presentation","name":"Presentation","preview":"reader.html?project=procurement&doc=presentation&view=page","download":"assets/procurement/v1.3/Presentasi_Otomasi_Procurement_Hikari_Ardhiansya.pptx","format":"PowerPoint","pdf":"assets/procurement/v1.3/Presentasi_Otomasi_Procurement_Hikari_Ardhiansya.pdf"}],
    "documentVersion": "1.3",
    "bundle": "assets/procurement/v1.3/Paket_Dokumentasi_Procurement_Hikari_Ardhiansya.zip",
    "architecture": "assets/procurement/v1.3/diagrams/architecture.svg",
    "kicker": "PT Netmarks Indonesia · Purchasing",
    "areas": ["delivery"]
  },
  {
    "id": "invoice-consolidation",
    "category": "automation",
    "title": "Invoice document consolidation",
    "original": "Invoice Document Consolidation",
    "type": "Document automation",
    "tone": "blue",
    "tools": ["UiPath","Document workflows","Shared folders","Web portal"],
    "intro": "An invoice package stays on hold until its tax invoice and supporting documents are complete. Only complete packages are sent to customers.",
    "context": "Billing staff had to sort each invoice, tax invoice and supporting document by hand. They needed to see what was missing before sending a package to a customer.",
    "solution": "I built a UiPath workflow to group the files in a shared input folder and flag missing documents. Incomplete packages stay in a temporary folder. Complete packages move to the Done folder, go to the customer and are uploaded to a web portal.",
    "value": "Billing staff can identify missing files and view completed packages online. Customers receive the invoice package only when all required documents are present.",
    "note": "Public version 1.0 is based on the project description. Company and customer identities, transaction numbers, and internal information are omitted. Matching rules, rechecks, integration details, and technical controls are proposed. Actual dates and UAT results are unconfirmed. Simulated costs, volumes, and times use illustrative data.",
    "visual": "documents",
    "documents": [{"kind":"proposal","name":"Proposal","desc":"Business context, options, scope, risks, and simulations of schedule, costs, and benefits.","preview":"reader.html?project=consolidation&doc=proposal&view=page","pdf":"assets/consolidation/v1.0/Proposal_Konsolidasi_Dokumen_Invoice_Hikari_Ardhiansya.pdf","download":"assets/consolidation/v1.0/Proposal_Konsolidasi_Dokumen_Invoice_Hikari_Ardhiansya.docx","format":"Word"},{"kind":"brd","name":"BRD","desc":"Business needs, current and future processes, rules, and stakeholder acceptance.","preview":"reader.html?project=consolidation&doc=brd&view=page","pdf":"assets/consolidation/v1.0/BRD_Konsolidasi_Dokumen_Invoice_Hikari_Ardhiansya.pdf","download":"assets/consolidation/v1.0/BRD_Konsolidasi_Dokumen_Invoice_Hikari_Ardhiansya.docx","format":"Word"},{"kind":"prd","name":"PRD","desc":"Product priorities, user journey, eight user stories, and 24 acceptance criteria.","preview":"reader.html?project=consolidation&doc=prd&view=page","pdf":"assets/consolidation/v1.0/PRD_Konsolidasi_Dokumen_Invoice_Hikari_Ardhiansya.pdf","download":"assets/consolidation/v1.0/PRD_Konsolidasi_Dokumen_Invoice_Hikari_Ardhiansya.docx","format":"Word"},{"kind":"fsd","name":"FSD","desc":"Architecture, package completeness, data contracts, recovery, and 24 proposed UAT scenarios.","preview":"reader.html?project=consolidation&doc=fsd&view=page","pdf":"assets/consolidation/v1.0/FSD_Konsolidasi_Dokumen_Invoice_Hikari_Ardhiansya.pdf","download":"assets/consolidation/v1.0/FSD_Konsolidasi_Dokumen_Invoice_Hikari_Ardhiansya.docx","format":"Word"},{"kind":"requirements","name":"Requirements gathering","desc":"Requirements, confirmed facts, assumptions, and questions for further validation.","preview":"reader.html?project=consolidation&doc=requirements&view=page","pdf":"assets/consolidation/v1.0/Requirement_Gathering_Konsolidasi_Dokumen_Invoice_Hikari_Ardhiansya.pdf","download":"assets/consolidation/v1.0/Requirement_Gathering_Konsolidasi_Dokumen_Invoice_Hikari_Ardhiansya.docx","format":"Word"},{"kind":"presentation","name":"Presentation","desc":"Eleven slides with diagrams and tables editable in PowerPoint.","preview":"reader.html?project=consolidation&doc=presentation&view=page","pdf":"assets/consolidation/v1.0/Presentasi_Konsolidasi_Dokumen_Invoice_Hikari_Ardhiansya.pdf","download":"assets/consolidation/v1.0/Presentasi_Konsolidasi_Dokumen_Invoice_Hikari_Ardhiansya.pptx","format":"PowerPoint"},{"kind":"case-study","name":"Public case study","desc":"Eight pages on the problem, contribution, architecture, and intended benefits.","preview":"reader.html?project=consolidation&doc=case-study&view=page","pdf":"assets/consolidation/v1.0/Studi_Kasus_Konsolidasi_Dokumen_Invoice_Hikari_Ardhiansya_Publik.pdf","download":"assets/consolidation/v1.0/Studi_Kasus_Konsolidasi_Dokumen_Invoice_Hikari_Ardhiansya_Publik.pdf","format":"PDF"}],
    "facts": [{"label":"My role","value":"Automation Developer"},{"label":"Workflow","value":"UiPath","detail":"Shared folders and the website’s data store."},{"label":"Document flow","value":"Input · Temp · Done","detail":"Incomplete packages stay on hold."},{"label":"Documentation","value":"7 document types","detail":"Public version 1.0.","visibility":"documents","documentCount":true}],
    "simulation": "Illustrative scenario: at 600 packages per month, reducing active handling time from 12 to 4 minutes would free 80 staff hours. At an assumed IDR 50,000 per hour, this time is valued at IDR 4,000,000 per month. Waiting for missing documents is excluded. These figures are not measured time or cash savings.",
    "simulationMetrics": [{"value":"80 hours/month","label":"Illustrative staff time freed"},{"value":"600 packages/month","label":"Assumed volume"}],
    "documentVersion": "1.0",
    "documentsIntro": "Public version 1.0 · Proposal, BRD, PRD, FSD, requirements gathering, and presentation. Company identities and sensitive data are omitted. Design and UAT details are proposals; simulations use illustrative data.",
    "bundle": "assets/consolidation/v1.0/Paket_Dokumentasi_Konsolidasi_Dokumen_Invoice_Hikari_Ardhiansya.zip",
    "bundleDescription": "Version 1.0 · 5 Word files, 7 PDFs, an editable PowerPoint deck, and 6 SVG diagrams · About 3.0 MB",
    "architecture": "assets/consolidation/v1.0/Arsitektur_Konsolidasi_Dokumen_Invoice_Publik.svg",
    "architectureAlt": "Input feeds the UiPath workflow; Temp holds incomplete packages and Done holds completed files for the customer and website. Synchronizing missing-item metadata is proposed.",
    "architectureCaption": "Reconstructed workflow. Temp holds incomplete packages and Done stores finished ones. Dashed lines show proposed tracking, rechecks, and metadata integration. Select the diagram to enlarge it.",
    "kicker": "PT Netmarks Indonesia · Customer billing"
  },
  {
    "id": "learning-recommendations",
    "category": "data",
    "title": "Learning content recommendations",
    "original": "Learning Content Recommendation & PDF Metadata Extraction",
    "type": "Recommendations & data preparation",
    "tone": "lime",
    "featured": false,
    "tools": ["Content-based filtering","TF-IDF","Cosine similarity","Python","Flask","PyPDF2"],
    "intro": "I worked with the digital planning team to recommend courses without learner history, then helped vendors integrate the tools into the learning platform.",
    "context": "The internal learning platform was still in development, with no activity history to personalize recommendations. Learners needed a way to find courses relevant to their roles, and key course information was locked in PDFs. As a data science intern, I worked with my supervisor and the digital planning team to understand both needs.",
    "solution": "I used course descriptions and learning objectives to match related courses. I also extracted course information from PDF files so the platform could use those records. I helped vendors integrate both tools.",
    "value": "The prototype could suggest related courses before the platform had any learner history. The digital planning team also had structured records of course codes, descriptions and learning objectives.",
    "note": "This public account is based on a 2022 internship report. The organization, platform, personal identifiers, internal data, code details, and screenshots are omitted. The platform was still being developed at the end of the internship. Diagrams reconstruct the workflow.",
    "facts": [{"label":"My role","value":"Data science intern"},{"label":"Period","value":"Aug – Oct 2022"},{"label":"Deliverables","value":"Model and prototype","detail":"Course recommendations and structured PDF metadata."},{"label":"Publication","value":"Public case study","detail":"The organization and internal data are anonymized.","visibility":"documents"}],
    "visual": "learning",
    "documents": [{"kind":"proposal","name":"Proposal","desc":"Business rationale, options, scope, plan, and illustrative costs and benefits.","preview":"reader.html?project=learning&doc=proposal&view=page","pdf":"assets/learning/v1.0/Proposal_Rekomendasi_Materi_Belajar_Hikari_Ardhiansya.pdf","download":"assets/learning/v1.0/Proposal_Rekomendasi_Materi_Belajar_Hikari_Ardhiansya.docx","format":"DOCX"},{"kind":"brd","name":"BRD","desc":"Business needs, goals, rules, stakeholders, risks, and open decisions.","preview":"reader.html?project=learning&doc=brd&view=page","pdf":"assets/learning/v1.0/BRD_Rekomendasi_Materi_Belajar_Hikari_Ardhiansya.pdf","download":"assets/learning/v1.0/BRD_Rekomendasi_Materi_Belajar_Hikari_Ardhiansya.docx","format":"DOCX"},{"kind":"prd","name":"PRD","desc":"Feature priorities, user stories, acceptance criteria, user experience, and success measures.","preview":"reader.html?project=learning&doc=prd&view=page","pdf":"assets/learning/v1.0/PRD_Rekomendasi_Materi_Belajar_Hikari_Ardhiansya.pdf","download":"assets/learning/v1.0/PRD_Rekomendasi_Materi_Belajar_Hikari_Ardhiansya.docx","format":"DOCX"},{"kind":"fsd","name":"FSD","desc":"Architecture, proposed contracts, data model, controls, recovery, and 20 UAT scenarios.","preview":"reader.html?project=learning&doc=fsd&view=page","pdf":"assets/learning/v1.0/FSD_Rekomendasi_Materi_Belajar_Hikari_Ardhiansya.pdf","download":"assets/learning/v1.0/FSD_Rekomendasi_Materi_Belajar_Hikari_Ardhiansya.docx","format":"DOCX"},{"kind":"requirements","name":"Requirements gathering","desc":"Eleven sections covering RACI, elicitation, and a register of facts and assumptions.","preview":"reader.html?project=learning&doc=requirements&view=page","pdf":"assets/learning/v1.0/Requirement_Gathering_Rekomendasi_Materi_Belajar_Hikari_Ardhiansya.pdf","download":"assets/learning/v1.0/Requirement_Gathering_Rekomendasi_Materi_Belajar_Hikari_Ardhiansya.docx","format":"DOCX"},{"kind":"presentation","name":"Presentation","desc":"Visual overview with diagrams and tables editable in PowerPoint.","preview":"reader.html?project=learning&doc=presentation&view=page","pdf":"assets/learning/v1.0/Presentasi_Rekomendasi_Materi_Belajar_Hikari_Ardhiansya.pdf","download":"assets/learning/v1.0/Presentasi_Rekomendasi_Materi_Belajar_Hikari_Ardhiansya.pptx","format":"PPTX"},{"kind":"case-study","name":"Public case study","desc":"Eight pages on the context, contribution, choice of method, and limits of the results.","preview":"reader.html?project=learning&doc=case-study&view=page","pdf":"assets/learning/v1.0/Studi_Kasus_Rekomendasi_Materi_Belajar_Hikari_Ardhiansya_Publik.pdf","download":"assets/learning/v1.0/Studi_Kasus_Rekomendasi_Materi_Belajar_Hikari_Ardhiansya_Publik.pdf","format":"PDF"}],
    "documentVersion": "1.0",
    "documentsIntro": "Public version 1.0 · Proposal, BRD, PRD, FSD, requirements gathering, and presentation. Reconstructed from the 2022 internship report using the dibimbing.id outline. Additions are proposals; simulations use illustrative data. The organization and internal records are anonymized.",
    "architecture": "assets/learning/v1.0/Arsitektur_Rekomendasi_Materi_Belajar_Publik.svg",
    "architectureAlt": "A course catalog feeds TF-IDF and cosine similarity, then CSV and Flask. Curriculum PDF metadata is extracted into a local database; platform integration is a future goal.",
    "architectureCaption": "This diagram reconstructs the reported workflow without internal system names or data. Dashed lines show intended integration rather than production use.",
    "bundle": "assets/learning/v1.0/Paket_Dokumentasi_Rekomendasi_Materi_Belajar_Hikari_Ardhiansya.zip",
    "bundleDescription": "Version 1.0 · 5 Word files, 7 PDFs, an editable PowerPoint deck, and 6 SVG diagrams · About 2.9 MB",
    "kicker": "PT PLN Pusdiklat · Data science internship",
    "valueHeading": "What the prototype showed",
    "solutionHeading": "Prototype and vendor collaboration"
  },
  {
    "id": "umkm-location",
    "category": "data",
    "title": "Small business location prediction",
    "original": "UMKM Location Prediction",
    "type": "Academic study · Machine learning",
    "tone": "mauve",
    "research": true,
    "tools": ["Transfer learning","VGG16","ResNet50","MobileNet","InceptionResNetV2","Xception"],
    "intro": "A university paper exploring whether transfer learning could help assess candidate locations for micro, small, and medium-sized enterprises (MSMEs).",
    "context": "I explored whether patterns in spatial and business data could help evaluate potential sites for a small business. I contributed to framing the prediction problem and developing the model for a university paper competition. The paper did not advance in selection.",
    "solution": "I explored transfer learning with VGG16, ResNet50, MobileNet, InceptionResNetV2, and Xception. The proposed evaluation starts by checking that the inputs and target are suitable for image models; tabular data would need a different approach. It would compare candidates with a baseline on fixed groups of locations and reserve a separate group for final testing.",
    "value": "The study framed site selection as a prediction problem and outlined how to evaluate it. It did not establish model accuracy, a winning architecture, the suitability of any particular location, or an impact on real businesses.",
    "note": "University research paper submitted to a competition; it did not advance in selection. Architecture, requirements, and UAT details in the portfolio are proposals. Example configurations, schedules, and resources are illustrative. The original dataset, code, detailed dates, and experimental metrics are not public.",
    "visual": "location",
    "documents": [{"kind":"proposal","name":"Proposal","desc":"Study goals, contributions, candidate methods, risks, and an illustrative schedule and resource estimate.","preview":"reader.html?project=umkm&doc=proposal&view=page","pdf":"assets/umkm/v1.0/Proposal_Prediksi_Lokasi_UMKM_Hikari_Ardhiansya.pdf","download":"assets/umkm/v1.0/Proposal_Prediksi_Lokasi_UMKM_Hikari_Ardhiansya.docx","format":"Word"},{"kind":"brd","name":"BRD","desc":"Six study requirements, scope, rules, stakeholders, and proposed acceptance criteria.","preview":"reader.html?project=umkm&doc=brd&view=page","pdf":"assets/umkm/v1.0/BRD_Prediksi_Lokasi_UMKM_Hikari_Ardhiansya.pdf","download":"assets/umkm/v1.0/BRD_Prediksi_Lokasi_UMKM_Hikari_Ardhiansya.docx","format":"Word"},{"kind":"prd","name":"PRD","desc":"Priorities, six user stories, 12 acceptance criteria, and proposed evaluation metrics.","preview":"reader.html?project=umkm&doc=prd&view=page","pdf":"assets/umkm/v1.0/PRD_Prediksi_Lokasi_UMKM_Hikari_Ardhiansya.pdf","download":"assets/umkm/v1.0/PRD_Prediksi_Lokasi_UMKM_Hikari_Ardhiansya.docx","format":"Word"},{"kind":"fsd","name":"FSD","desc":"Architecture, data contracts, 12 functions, six quality requirements, and 16 proposed UAT scenarios.","preview":"reader.html?project=umkm&doc=fsd&view=page","pdf":"assets/umkm/v1.0/FSD_Prediksi_Lokasi_UMKM_Hikari_Ardhiansya.pdf","download":"assets/umkm/v1.0/FSD_Prediksi_Lokasi_UMKM_Hikari_Ardhiansya.docx","format":"Word"},{"kind":"requirements","name":"Requirements gathering","desc":"Project facts, assumptions, and eight open questions about original sources and results.","preview":"reader.html?project=umkm&doc=requirements&view=page","pdf":"assets/umkm/v1.0/Requirement_Gathering_Prediksi_Lokasi_UMKM_Hikari_Ardhiansya.pdf","download":"assets/umkm/v1.0/Requirement_Gathering_Prediksi_Lokasi_UMKM_Hikari_Ardhiansya.docx","format":"Word"},{"kind":"presentation","name":"Presentation","desc":"Eleven slides with editable text, diagrams, and tables.","preview":"reader.html?project=umkm&doc=presentation&view=page","pdf":"assets/umkm/v1.0/Presentasi_Prediksi_Lokasi_UMKM_Hikari_Ardhiansya.pdf","download":"assets/umkm/v1.0/Presentasi_Prediksi_Lokasi_UMKM_Hikari_Ardhiansya.pptx","format":"PowerPoint"},{"kind":"case-study","name":"Public case study","desc":"Eight pages on the study context, contribution, methods, and status of the results.","preview":"reader.html?project=umkm&doc=case-study&view=page","pdf":"assets/umkm/v1.0/Studi_Kasus_Prediksi_Lokasi_UMKM_Hikari_Ardhiansya_Publik.pdf","download":"assets/umkm/v1.0/Studi_Kasus_Prediksi_Lokasi_UMKM_Hikari_Ardhiansya_Publik.pdf","format":"PDF"}],
    "facts": [{"label":"My role","value":"Research contributor and model developer"},{"label":"Context","value":"University research","detail":"Paper competition submission."},{"label":"Method","value":"Transfer learning"},{"label":"Documentation","value":"7 document types","detail":"Public version 1.0.","visibility":"documents","documentCount":true}],
    "documentVersion": "1.0",
    "documentsIntro": "Public version 1.0 · Proposal, BRD, PRD, FSD, requirements gathering, and presentation. Technical designs and UAT scenarios are proposals. Configuration and resource figures are illustrative; actual experimental results are unavailable.",
    "bundle": "assets/umkm/v1.0/Paket_Dokumentasi_Prediksi_Lokasi_UMKM_Hikari_Ardhiansya.zip",
    "bundleDescription": "Version 1.0 · 5 Word files, 7 PDFs, an editable PowerPoint deck, and 6 SVG diagrams · About 1.9 MB",
    "architecture": "assets/umkm/v1.0/Arsitektur_Prediksi_Lokasi_UMKM_Publik.svg",
    "architectureAlt": "Proposed study design: verify the inputs and target, choose an image or tabular method, compare with a baseline, and evaluate on held-out locations.",
    "architectureCaption": "Proposed study design. The original inputs and model configuration are unconfirmed. Select the diagram to enlarge it.",
    "kicker": "University research · Paper competition"
  },
  {
    "id": "ibm-prediction",
    "category": "data",
    "title": "IBM stock price forecasting",
    "original": "IBM Stock Price Prediction",
    "type": "Academic study · Time series",
    "tone": "grey",
    "research": true,
    "tools": ["RNN","Time series","Historical price data","Model evaluation"],
    "intro": "A university paper exploring how a recurrent neural network could learn from a sequence of historical IBM stock prices.",
    "context": "For a university paper competition, I developed a recurrent neural network (RNN) approach to forecasting IBM stock prices from historical observations. The portfolio outlines a forecasting target, horizon, and evaluation plan for follow-up work. The paper did not advance in selection.",
    "solution": "I built an RNN approach to model price sequences. The proposed offline evaluation splits data chronologically, fits preprocessing only on training data, and uses past observations to predict future prices. It would compare the RNN with a last-observed-price baseline using MAE and RMSE in the original price units. The original data source, layers, and model settings are unconfirmed.",
    "value": "The study shows how to frame a forecasting question, avoid using future data during training, and compare a model with a simple baseline. No verified error figures or returns are available, and the study does not establish that the RNN outperformed the baseline.",
    "note": "University research paper submitted to a competition; it did not advance in selection. Architecture, requirements, and UAT details in the portfolio are proposals. Example configurations, schedules, and resources are illustrative. The original dataset, code, detailed dates, and experimental metrics are not public.",
    "visual": "chart",
    "documents": [{"kind":"proposal","name":"Proposal","desc":"Study goals, contributions, candidate methods, risks, and an illustrative schedule and resource estimate.","preview":"reader.html?project=ibm&doc=proposal&view=page","pdf":"assets/ibm/v1.0/Proposal_Prediksi_Harga_Saham_IBM_Hikari_Ardhiansya.pdf","download":"assets/ibm/v1.0/Proposal_Prediksi_Harga_Saham_IBM_Hikari_Ardhiansya.docx","format":"Word"},{"kind":"brd","name":"BRD","desc":"Six study requirements, scope, rules, stakeholders, and proposed acceptance criteria.","preview":"reader.html?project=ibm&doc=brd&view=page","pdf":"assets/ibm/v1.0/BRD_Prediksi_Harga_Saham_IBM_Hikari_Ardhiansya.pdf","download":"assets/ibm/v1.0/BRD_Prediksi_Harga_Saham_IBM_Hikari_Ardhiansya.docx","format":"Word"},{"kind":"prd","name":"PRD","desc":"Priorities, six user stories, 12 acceptance criteria, and proposed evaluation metrics.","preview":"reader.html?project=ibm&doc=prd&view=page","pdf":"assets/ibm/v1.0/PRD_Prediksi_Harga_Saham_IBM_Hikari_Ardhiansya.pdf","download":"assets/ibm/v1.0/PRD_Prediksi_Harga_Saham_IBM_Hikari_Ardhiansya.docx","format":"Word"},{"kind":"fsd","name":"FSD","desc":"Architecture, data contracts, 12 functions, six quality requirements, and 16 proposed UAT scenarios.","preview":"reader.html?project=ibm&doc=fsd&view=page","pdf":"assets/ibm/v1.0/FSD_Prediksi_Harga_Saham_IBM_Hikari_Ardhiansya.pdf","download":"assets/ibm/v1.0/FSD_Prediksi_Harga_Saham_IBM_Hikari_Ardhiansya.docx","format":"Word"},{"kind":"requirements","name":"Requirements gathering","desc":"Project facts, assumptions, and eight open questions about original sources and results.","preview":"reader.html?project=ibm&doc=requirements&view=page","pdf":"assets/ibm/v1.0/Requirement_Gathering_Prediksi_Harga_Saham_IBM_Hikari_Ardhiansya.pdf","download":"assets/ibm/v1.0/Requirement_Gathering_Prediksi_Harga_Saham_IBM_Hikari_Ardhiansya.docx","format":"Word"},{"kind":"presentation","name":"Presentation","desc":"Eleven slides with editable text, diagrams, and tables.","preview":"reader.html?project=ibm&doc=presentation&view=page","pdf":"assets/ibm/v1.0/Presentasi_Prediksi_Harga_Saham_IBM_Hikari_Ardhiansya.pdf","download":"assets/ibm/v1.0/Presentasi_Prediksi_Harga_Saham_IBM_Hikari_Ardhiansya.pptx","format":"PowerPoint"},{"kind":"case-study","name":"Public case study","desc":"Eight pages on the study context, contribution, methods, and status of the results.","preview":"reader.html?project=ibm&doc=case-study&view=page","pdf":"assets/ibm/v1.0/Studi_Kasus_Prediksi_Harga_Saham_IBM_Hikari_Ardhiansya_Publik.pdf","download":"assets/ibm/v1.0/Studi_Kasus_Prediksi_Harga_Saham_IBM_Hikari_Ardhiansya_Publik.pdf","format":"PDF"}],
    "facts": [{"label":"My role","value":"Research contributor and model developer"},{"label":"Context","value":"University research","detail":"Paper competition submission."},{"label":"Method","value":"RNN · Time series"},{"label":"Documentation","value":"7 document types","detail":"Public version 1.0.","visibility":"documents","documentCount":true}],
    "documentVersion": "1.0",
    "documentsIntro": "Public version 1.0 · Proposal, BRD, PRD, FSD, requirements gathering, and presentation. Technical designs and UAT scenarios are proposals. Configuration and resource figures are illustrative; actual experimental results are unavailable.",
    "bundle": "assets/ibm/v1.0/Paket_Dokumentasi_Prediksi_Harga_Saham_IBM_Hikari_Ardhiansya.zip",
    "bundleDescription": "Version 1.0 · 5 Word files, 7 PDFs, an editable PowerPoint deck, and 6 SVG diagrams · About 2.0 MB",
    "architecture": "assets/ibm/v1.0/Arsitektur_Prediksi_Harga_Saham_IBM_Publik.svg",
    "architectureAlt": "Proposed IBM study: validate historical price data, split by date, run an RNN and a last-price baseline, then compare MAE and RMSE.",
    "architectureCaption": "Proposed study design. The original inputs and model configuration are unconfirmed. Select the diagram to enlarge it.",
    "kicker": "University research · Paper competition"
  }
];

const documentKinds=[{"key":"proposal","name":"Proposal","desc":"Background, scope, timeline, costs, and benefits."},{"key":"brd","name":"BRD","desc":"Business needs, processes, and stakeholders."},{"key":"prd","name":"PRD","desc":"Product goals, features, and acceptance criteria."},{"key":"fsd","name":"FSD","desc":"Architecture, functions, data, integrations, and test scenarios."},{"key":"requirements","name":"Requirements gathering","desc":"Stakeholders, RACI, elicitation, and requirements."},{"key":"presentation","name":"Presentation","desc":"PDF and PowerPoint project overview."}];
const $=s=>document.querySelector(s);
const escapeHTML=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function visual(kind){
  const start='<svg viewBox="0 0 320 170" fill="none" aria-hidden="true" focusable="false">';
  const end='</svg>';
  const doc=(x,y,fill="#fffefa")=>`<rect x="${x}" y="${y}" width="53" height="68" rx="5" fill="${fill}" stroke="#8f9b87"/><path d="M${x+12} ${y+20}h27m-27 12h27m-27 12h18" stroke="#a2ae95" stroke-width="2"/>`;
  switch(kind){
    case "checkout":return start+`
      <g stroke="#728566" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">
        <rect x="42" y="71" width="76" height="58" rx="5" fill="#fffefa"/>
        <path d="M36 72l11-24h66l11 24q-11 15-22 0-11 15-22 0-11 15-22 0-11 15-22 0Z" fill="#ebc1a7"/>
        <path d="m58 72 6-24m16 24V48m22 24-6-24M55 92h26v21H55zM91 129V92h15v37"/>
        <path d="M136 74h46l-7-7m-39 7h46l-7 7m10 18h-46l7 7m39-7h-46l7-7" stroke-width="2" stroke="#748e66"/>
        <rect x="201" y="71" width="76" height="58" rx="5" fill="#fffefa"/>
        <path d="M195 72l11-24h66l11 24q-11 15-22 0-11 15-22 0-11 15-22 0-11 15-22 0Z" fill="#c4d99a"/>
        <path d="m217 72 6-24m16 24V48m22 24-6-24M214 92h26v21h-26zM250 129V92h15v37"/>
        <circle cx="112" cy="119" r="15" fill="#f1d4c2" stroke="#b88970"/><path d="M106 119h12" stroke="#835640" stroke-width="2.5"/>
        <circle cx="271" cy="119" r="16" fill="#233b33" stroke="#233b33"/><path d="m264 119 5 5 9-10" stroke="#e1ecb3" stroke-width="2.5"/>
      </g>`+end;
    case "procurement":return start+'<path d="M79 91h162" stroke="#89977a" stroke-width="2"/><path d="m136 86 7 5-7 5m76-10 7 5-7 5" stroke="#52664d" stroke-width="1.5"/><rect x="26" y="65" width="67" height="52" rx="8" fill="#fffefa" stroke="#91a182"/><rect x="126" y="46" width="67" height="73" rx="8" fill="#233b33"/><rect x="226" y="65" width="67" height="52" rx="8" fill="#fffefa" stroke="#91a182"/><text x="59" y="97" text-anchor="middle" fill="#233b33" font-size="16">RO</text><text x="159" y="89" text-anchor="middle" fill="#e1ecb3" font-size="18">PO</text><text x="260" y="97" text-anchor="middle" fill="#233b33" font-size="16">GR</text><text x="159" y="139" text-anchor="middle" fill="#64765a" font-size="8" letter-spacing="1.5">PROCUREMENT FLOW</text>'+end;
    case "approval":return start+'<g transform="rotate(-7 119 83)">'+doc(69,47)+'</g><path d="M132 82h55" stroke="#b58c71" stroke-width="1.5" stroke-dasharray="4 4"/><rect x="179" y="62" width="91" height="48" rx="7" fill="#fffefa" stroke="#b2947f"/><circle cx="201" cy="86" r="12" fill="#e1ecb3"/><path d="m196 86 4 4 7-8" stroke="#233b33" stroke-width="1.7"/><path d="M222 80h33m-33 12h24" stroke="#adb09d" stroke-width="2"/><text x="160" y="141" text-anchor="middle" fill="#8b6a54" font-size="8" letter-spacing="1.4">LOG · REVIEW · APPROVE</text>'+end;
    case "learning":return start+'<path d="M79 65h66v30h55m-121 17h66V95" stroke="#8fa16d" stroke-width="1.5"/><rect x="36" y="46" width="69" height="32" rx="16" fill="#fffefa" stroke="#b2bf92"/><rect x="25" y="96" width="81" height="32" rx="16" fill="#fffefa" stroke="#b2bf92"/><text x="70" y="66" text-anchor="middle" fill="#5f7048" font-size="10">Catalog</text><text x="66" y="116" text-anchor="middle" fill="#5f7048" font-size="10">Job role</text><circle cx="152" cy="95" r="14" fill="#233b33"/><path d="m146 95 4 4 8-8" stroke="#e1ecb3" stroke-width="1.5"/><g transform="rotate(5 240 87)">'+doc(211,48)+ '</g><text x="240" y="141" text-anchor="middle" fill="#65764e" font-size="8" letter-spacing="1">RELATED COURSES</text>'+end;
    case "documents":return start+doc(48,53)+doc(91,43)+doc(134,53)+'<path d="M198 88h26m-7-5 7 5-7 5" stroke="#7f9592" stroke-width="1.5"/><rect x="236" y="58" width="48" height="62" rx="5" fill="#233b33"/><path d="M247 75h25m-25 12h25m-25 12h18" stroke="#dce6ce" stroke-width="2"/>'+end;
    case "delivery":return start+doc(62,45)+'<path d="M133 81h48m-7-5 7 5-7 5" stroke="#ab997c" stroke-width="1.5"/><rect x="195" y="45" width="64" height="80" rx="5" fill="#fffefa" stroke="#9b987f"/><path d="M207 64h39m-39 12h39m-39 12h24" stroke="#a1a18b" stroke-width="2"/><circle cx="249" cy="117" r="16" fill="#233b33"/><path d="m242 117 5 5 9-10" stroke="#e1ecb3" stroke-width="1.8"/>'+end;
    case "location":return start+'<path d="m48 65 73-24 77 29 77-27v83l-77 23-77-28-73 24V65Z" fill="#fffefa" stroke="#aba0aa"/><path d="M121 41v80m77-51v79" stroke="#d5cbd3"/><path d="m64 102 33-8 50 9 21-16 33 12 52-16" stroke="#c9bec9" stroke-width="2" stroke-dasharray="4 4"/><path d="M182 69c0 15-20 32-20 32s-20-17-20-32a20 20 0 1 1 40 0Z" fill="#233b33"/><circle cx="162" cy="68" r="7" fill="#e1ecb3"/>'+end;
    case "chart":return start+'<rect x="46" y="35" width="229" height="107" rx="7" fill="#fffefa" stroke="#a7af9c"/><path d="M66 60h188M66 86h188M66 112h188" stroke="#e2e6da"/><path d="m66 114 27-18 21 5 26-29 24 11 27-30 24 9" stroke="#233b33" stroke-width="2.5"/><path d="m215 62 18 10 20-27" stroke="#ca4c2b" stroke-width="2.5" stroke-dasharray="5 4"/><circle cx="215" cy="62" r="4" fill="#ca4c2b"/>'+end;
    case "leaf":return start+'<rect x="84" y="33" width="151" height="113" rx="9" fill="#fffefa" stroke="#a2b197"/><path d="M118 116c-11-42 6-58 58-62 4 39-7 66-41 60" fill="#c2d3a5" stroke="#748c61" stroke-width="1.5"/><path d="m118 128 47-61m-28 36 1-21m7 11 18-4" stroke="#748c61" stroke-width="1.5"/><path d="M74 54V30h25m126 0h23v24M74 124v24h25m126 0h23v-24" stroke="#233b33" stroke-width="2"/>'+end;
    default:return start+end;
  }
}

const grid=$("#project-grid");
document.querySelectorAll("[data-project-total]").forEach(el=>el.textContent=projects.length);
projects.forEach((p,i)=>{
  const card=document.createElement("article");card.className="project-card";card.dataset.id=p.id;card.dataset.category=p.category;
  card.innerHTML=`<div class="project-visual tone-${p.tone}"><span class="project-number">${String(i+1).padStart(2,"0")} / PROJECT</span>${p.featured?'<span class="featured-label">FEATURED</span>':""}${showProjectDocuments&&p.documents.length?'<span class="document-ready-badge">Documentation available</span>':""}${visual(p.visual)}</div><div class="project-body"><p class="project-category">${escapeHTML(p.type)}</p><h3>${escapeHTML(p.title)}</h3><p class="project-description">${escapeHTML(p.intro)}</p><div class="project-tags">${p.tools.slice(0,3).map(t=>`<span>${escapeHTML(t)}</span>`).join("")}</div><button type="button" class="project-open" data-open="${p.id}" aria-label="View project ${escapeHTML(p.title)}">View project <svg class="arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M6 18 18 6M6 6h12v12"/></svg></button></div>`;
  grid.append(card);
});

let activeFilter="all";
function applyFilters(){
  const term=$("#project-search").value.trim().toLocaleLowerCase("en");let shown=0;
  projects.forEach(p=>{
    const inCategory=activeFilter==="all"||p.category===activeFilter||p.areas?.includes(activeFilter);
    const searchable=[p.title,p.original,p.type,p.kicker,p.intro,p.context,p.solution,p.value,...p.tools,...(p.facts||[]).filter(f=>f.visibility!=="documents").map(f=>f.value)].join(" ").toLocaleLowerCase("en");
    const match=inCategory && searchable.includes(term);
    grid.querySelector(`[data-id="${p.id}"]`).hidden=!match;
    if(match)shown++;
  });
  $("#result-count").textContent=`Showing ${shown} of ${projects.length} projects`;$("#empty-state").hidden=shown!==0;
}
document.querySelectorAll(".filter").forEach(btn=>btn.addEventListener("click",()=>{activeFilter=btn.dataset.filter;document.querySelectorAll(".filter").forEach(b=>{b.classList.toggle("active",b===btn);b.setAttribute("aria-pressed",String(b===btn));});applyFilters();}));
$("#project-search").addEventListener("input",applyFilters);
applyFilters();
$("#reset-search").addEventListener("click",()=>{$("#project-search").value="";document.querySelector('[data-filter="all"]').click();$("#project-search").focus();});

const dialog=$("#project-dialog");const tabs=[ $("#tab-summary"),$("#tab-documents") ];let trigger=null;
$(".tabs").hidden=!showProjectDocuments;
$("#panel-summary").setAttribute("role",showProjectDocuments?"tabpanel":"region");
$("#panel-summary").setAttribute("aria-labelledby",showProjectDocuments?"tab-summary":"dialog-title");
function selectTab(idx,focus=false,updateURL=true){
  if(!showProjectDocuments)idx=0;
  tabs.forEach((tab,i)=>{tab.setAttribute("aria-selected",String(idx===i));tab.tabIndex=idx===i?0:-1;$("#"+tab.getAttribute("aria-controls")).hidden=idx!==i;});
  if(focus&&showProjectDocuments)tabs[idx].focus();
  if(updateURL&&dialog.open){const url=new URL(location.href);if(idx===1)url.searchParams.set("tab","documents");else url.searchParams.delete("tab");history.replaceState({project:url.searchParams.get("project")},"",url);}
}
tabs.forEach((tab,idx)=>{tab.addEventListener("click",()=>selectTab(idx));tab.addEventListener("keydown",e=>{if(["ArrowLeft","ArrowRight","Home","End"].includes(e.key)){e.preventDefault();selectTab(e.key==="Home"?0:e.key==="End"?1:1-idx,true);}});});
function visibleProjectDocuments(project){
  return project.documents.filter(doc=>doc.kind!=="case-study");
}
function renderProjectFacts(project){
  const visibleFacts=(project.facts||[]).filter(fact=>showProjectDocuments||fact.visibility!=="documents");
  const facts=$("#dialog-facts");facts.replaceChildren();facts.hidden=!visibleFacts.length;
  for(const fact of visibleFacts){const item=document.createElement("div"),term=document.createElement("dt"),value=document.createElement("dd");term.textContent=fact.label;value.textContent=fact.documentCount?`${visibleProjectDocuments(project).length} document types`:fact.value;if(fact.detail){const detail=document.createElement("small");detail.textContent=fact.detail;value.append(detail);}item.append(term,value);facts.append(item);}
  const simulation=$("#dialog-simulation");simulation.hidden=!showProjectDocuments||!project.simulation;
  $("#simulation-description").textContent=project.simulation||"";
  $("#simulation-metrics").replaceChildren(...(project.simulationMetrics||[]).map(metric=>{const item=document.createElement("div"),value=document.createElement("strong"),label=document.createElement("span");value.textContent=metric.value;label.textContent=metric.label;item.append(value,label);return item;}));
}
// Visibility settings affect the UI only; document files and download URLs remain intact.
const documentDownloadUI={editable:false,bundle:false};
function renderDocuments(project){
  if(!showProjectDocuments){
    $("#panel-documents").hidden=true;
    $("#document-list").replaceChildren();
    $("#docs-panel-intro").textContent="";
    $(".tab-count").textContent="";
    $("#document-bundle").hidden=true;
    $("#project-architecture").hidden=true;
    return;
  }
  const documents=visibleProjectDocuments(project);
  $(".tab-count").textContent=documents.length;
  $("#docs-panel-intro").textContent=project.documentsIntro||(documents.length
    ?`Version ${project.documentVersion} · Select Read PDF to open a document here. The portfolio reconstructs the design; costs and benefits are illustrative. Actual UAT results and internal usage examples are private.`
    :"The project overview is ready. Supporting documents will be added when available.");
  const visibleKinds=documents.length
    ?documents.map(doc=>({key:doc.kind,name:doc.name,desc:doc.desc||(documentKinds.find(kind=>kind.key===doc.kind)||{}).desc||"Project documentation"}))
    :documentKinds;
  $("#document-list").replaceChildren(...visibleKinds.map(kind=>{
    const row=document.createElement("div");row.className="document-row";
    const doc=documents.find(item=>item.kind===kind.key),info=document.createElement("span"),description=document.createElement("small");
    info.textContent=kind.name;description.textContent=kind.key==="presentation"?"Project overview, diagrams, and tables in PDF format.":kind.desc;info.append(description);row.append(info);
    if(doc){
      const actions=document.createElement("div");actions.className="document-actions";
      const preview=document.createElement("a");preview.href=doc.preview;preview.textContent="Read PDF";preview.setAttribute("aria-label",`Read ${kind.name} for ${project.title} as a PDF`);
      const download=document.createElement("a");download.href=doc.download;download.download=doc.download.split("/").pop();download.textContent=`Download ${doc.format}`;download.setAttribute("aria-label",`Download ${kind.name} for ${project.title} in ${doc.format} format`);
      download.hidden=!documentDownloadUI.editable&&/\.(docx?|pptx?)(?:[?#]|$)/i.test(doc.download);
      actions.append(preview,download);row.append(actions);
    }else{const button=document.createElement("button");button.type="button";button.disabled=true;button.textContent="Not yet available";row.append(button);}
    return row;
  }));
  const bundle=$("#document-bundle");bundle.hidden=!documentDownloadUI.bundle||!project.bundle;
  $("#document-bundle-description").textContent=project.bundleDescription||"Version 1.3 · Word, PowerPoint, presentation PDF, and 6 SVG diagrams · About 14.1 MB";
  const bundleLink=$("#document-bundle-link");if(project.bundle){bundleLink.href=project.bundle;bundleLink.download=project.bundle.split("/").pop();}else bundleLink.removeAttribute("href");
  const architecture=$("#project-architecture");architecture.hidden=!project.architecture;
  const architectureImage=$("#architecture-image"),architectureLink=$("#architecture-link");
  if(project.architecture){
    architectureImage.src=project.architecture;architectureLink.href=project.architecture;
    architectureImage.alt=project.architectureAlt||"Procurement workflow connecting Power Apps, Power Automate, Teams, SharePoint, UiPath, and email";
    architectureLink.setAttribute("aria-label",`Open the full-size architecture diagram for ${project.title}`);
    $("#architecture-caption").textContent=project.architectureCaption||"SharePoint stores the tracking records and completed documents. Integration details and technical controls illustrate a proposed design. Select the diagram to enlarge it.";
  }else{architectureImage.removeAttribute("src");architectureLink.removeAttribute("href");architectureImage.alt="";$("#architecture-caption").textContent="";}
}
function openProject(id,updateURL=true,initialTab=0){
  const project=projects.find(item=>item.id===id);if(!project)return;
  if(!showProjectDocuments){
    initialTab=0;
    const url=new URL(location.href);
    if(url.searchParams.has("tab")){url.searchParams.delete("tab");history.replaceState(history.state,"",url);}
  }
  trigger=document.activeElement;
  $("#dialog-category").textContent=project.type;$("#dialog-kicker").textContent=project.kicker;$("#dialog-title").textContent=project.title;$("#dialog-intro").textContent=project.intro;
  $("#dialog-tags").replaceChildren(...project.tools.map(tool=>{const el=document.createElement("span");el.textContent=tool;return el;}));
  $("#dialog-context").textContent=project.context;$("#dialog-solution").textContent=project.solution;$("#dialog-value").textContent=project.value;$("#dialog-solution-heading").textContent=project.solutionHeading||"What I built";
  $("#dialog-value-heading").textContent=project.valueHeading||(project.research?"Study goals and limits":"Business impact");$("#dialog-note").textContent=project.note;$("#dialog-note").hidden=!showProjectDocuments||!project.note;
  renderProjectFacts(project);renderDocuments(project);selectTab(initialTab,false,false);
  if(!dialog.open)dialog.showModal();document.body.classList.add("dialog-open");dialog.scrollTop=0;$(".dialog-scroll").scrollTop=0;
  if(updateURL){const url=new URL(location.href);url.searchParams.set("project",project.id);if(initialTab===1)url.searchParams.set("tab","documents");else url.searchParams.delete("tab");history.pushState({project:project.id},"",url);}
}
document.addEventListener("click",event=>{const button=event.target.closest("[data-open]");if(button){event.preventDefault();openProject(button.dataset.open,true,button.dataset.tab==="documents"?1:0);}});
$("#close-dialog").addEventListener("click",()=>dialog.close());
dialog.addEventListener("click",e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
dialog.addEventListener("close",()=>{document.body.classList.remove("dialog-open");const url=new URL(location.href);url.searchParams.delete("project");url.searchParams.delete("tab");history.replaceState({},"",url);if(trigger instanceof HTMLElement&&trigger.isConnected)trigger.focus();});
window.addEventListener("popstate",()=>{const id=new URL(location.href).searchParams.get("project");if(id)openProject(id,false,new URL(location.href).searchParams.get("tab")==="documents"?1:0);else if(dialog.open)dialog.close();});
const initialProject=new URL(location.href).searchParams.get("project");if(initialProject)openProject(initialProject,false,new URL(location.href).searchParams.get("tab")==="documents"?1:0);

const menu=$(".menu-toggle");const nav=$("#nav");menu.addEventListener("click",()=>{const expanded=menu.getAttribute("aria-expanded")==="true";menu.setAttribute("aria-expanded",String(!expanded));nav.classList.toggle("open",!expanded);});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{menu.setAttribute("aria-expanded","false");nav.classList.remove("open");}));
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&nav.classList.contains("open")){nav.classList.remove("open");menu.setAttribute("aria-expanded","false");menu.focus();}});
$("#year").textContent=new Date().getFullYear();
