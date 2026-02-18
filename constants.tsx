
import { AssessmentItem, Category } from './types';

export const ASSESSMENT_ITEMS: AssessmentItem[] = [
  // CATEGORY 1: MULTIPLE CHOICE (1-5) - Focus on Instinct & Initial Verification
  {
    id: 1,
    category: Category.MC,
    question: "You receive an urgent message from 'Global IT Support' requesting a remote session. The sender's name appears correct, but you didn't open a ticket. What is the most secure first step?",
    options: ["Accept the request to avoid system downtime.", "Verify the sender via the official corporate directory or chat tool.", "Click 'Details' to see if the logo looks authentic."],
    correctAnswer: "Verify the sender via the official corporate directory or chat tool.",
    explanation: "Display names are easily spoofed. Always verify unrequested 'Support' interactions through a secondary, trusted internal channel."
  },
  {
    id: 2,
    category: Category.MC,
    question: "A high-ranking executive sends an email from a personal Gmail account asking for a 'confidential project file.' How do you validate this?",
    options: ["Send the file immediately as executives often use personal devices.", "Reply to the Gmail account asking for their employee ID.", "Call the executive on their known work number to confirm the request."],
    correctAnswer: "Call the executive on their known work number to confirm the request.",
    explanation: "Personal accounts are outside of corporate control and often used in business email compromise (BEC) attacks. Out-of-band verification is mandatory."
  },
  {
    id: 3,
    category: Category.MC,
    question: "An automated alert from 'Payroll Systems' notifies you of a banking change. The 'From' address is 'hr@company-hr.net' but your company uses '.com'. What is the red flag?",
    options: ["The domain extension mismatch.", "The use of an automated notification system.", "The subject line being too generic."],
    correctAnswer: "The domain extension mismatch.",
    explanation: "Attackers register similar domains (typosquatting) like '.net' or '.co' to impersonate internal departments."
  },
  {
    id: 4,
    category: Category.MC,
    question: "A vendor sends an invoice update. The sender's name is correct, but the 'Reply-To' field shows a different, unrelated address. What does this indicate?",
    options: ["The vendor is using a third-party billing service.", "A potential 'Reply-To' spoofing attack where your response goes to the attacker.", "Standard security practice for large enterprises."],
    correctAnswer: "A potential 'Reply-To' spoofing attack where your response goes to the attacker.",
    explanation: "Mismatched Reply-To headers are a classic sign of sender impersonation designed to hijack a conversation."
  },
  {
    id: 5,
    category: Category.MC,
    question: "You receive a LinkedIn connection request from a 'New Recruiter' at your company. They immediately ask for your work email to send 'onboarding documents.' Your instinct is:",
    options: ["Trust them; they are a colleague.", "Ignore it; recruiters don't use LinkedIn for internal documents.", "Verify their identity through the internal HR portal before engaging."],
    correctAnswer: "Verify their identity through the internal HR portal before engaging.",
    explanation: "Social media is a prime ground for social engineering. Verify internal roles through internal systems, not external profiles."
  },
  // CATEGORY 2: TRUE OR FALSE (6-10) - Focus on Identity Concepts
  {
    id: 6,
    category: Category.TF,
    question: "A 'Digital Signature' or 'Verified' badge in an email body is a guaranteed proof that the sender is legitimate.",
    correctAnswer: false,
    explanation: "Images like 'Verified' badges can be easily embedded into the body of an email by anyone to create a false sense of security."
  },
  {
    id: 7,
    category: Category.TF,
    question: "The 'Display Name' in an email client is the most reliable piece of information to identify a sender.",
    correctAnswer: false,
    explanation: "Display names can be set to anything. The underlying email address and header data are the only technical truths."
  },
  {
    id: 8,
    category: Category.TF,
    question: "If an email passes a 'Spam Filter', the sender can be automatically trusted without further verification.",
    correctAnswer: false,
    explanation: "Spam filters are not 100% effective. Targeted spear-phishing often bypasses automated checks."
  },
  {
    id: 9,
    category: Category.TF,
    question: "Unexpected urgency in an email from a 'Senior Manager' is often a psychological tactic used to discourage sender verification.",
    correctAnswer: true,
    explanation: "Attackers use perceived authority and time pressure to trick users into skipping verification protocols."
  },
  {
    id: 10,
    category: Category.TF,
    question: "Checking the 'Sender Address' involves looking at the domain name after the @ symbol for exact matches to known corporate domains.",
    correctAnswer: true,
    explanation: "Domain verification is a critical part of Sender Verification (S) to detect lookalike domains."
  },
  // CATEGORY 3: PHISHING SIMULATIONS (11-15) - Full Context Sender Analysis
  {
    id: 11,
    category: Category.PHISHING,
    emailData: {
      senderName: "Internal Communications",
      senderAddress: "alerts@int-corp-communications.com",
      subject: "Action Required: Updated Hybrid Work Policy",
      body: "Dear Employee,\n\nAs part of our ongoing commitment to a safe and flexible work environment, we have updated our Hybrid Work Policy effective immediately. These changes impact remote access protocols and in-office requirements.\n\nAll employees are required to review and acknowledge these changes by 5:00 PM today to ensure continued access to corporate resources.\n\n[Review Policy Document](https://internal-docs.policy-cloud.com/view/7721)\n\nFailure to acknowledge may result in a temporary suspension of VPN privileges until compliance is met.\n\nBest Regards,\nHuman Resources & Security Team",
      hoverUrl: "https://internal-docs.policy-cloud.com/view/7721",
      context: "Your company communications always come from 'comms@ourcompany.com'. You noticed the urgency in the request."
    },
    correctAnswer: "Phishing",
    explanation: "Sender address mismatch. The domain 'int-corp-communications.com' is not the official corporate domain, despite the professional look."
  },
  {
    id: 12,
    category: Category.PHISHING,
    emailData: {
      senderName: "Microsoft 365 Security",
      senderAddress: "no-reply@microsoft.com",
      subject: "Security Alert: Unusual Sign-in Activity",
      body: "Microsoft Account Security\n\nWe detected an unusual sign-in attempt on your account.\n\nDetails:\nLocation: Dublin, Ireland\nIP Address: 104.22.45.11\nTime: 14:32 UTC\nPlatform: Windows 10\n\nIf this was you, you can safely ignore this email.\nIf you do not recognize this activity, please review your recent activity immediately to secure your account.\n\n[Review Recent Activity](https://account.microsoft.com/security/activity)\n\nThanks,\nThe Microsoft Account Team",
      hoverUrl: "https://account.microsoft.com/security/activity",
      context: "You are currently working in New York. You used your corporate VPN earlier today which may route traffic through different hubs."
    },
    correctAnswer: "Legitimate",
    explanation: "The sender address is the official Microsoft domain and the URL leads to the legitimate account management portal. This is a valid security alert."
  },
  {
    id: 13,
    category: Category.PHISHING,
    emailData: {
      senderName: "CFO Office",
      senderAddress: "cfo.office@ourcompany-finance.com",
      subject: "RE: Overdue Invoice - Alpha Project",
      body: "Hi,\n\nI'm currently in a meeting with external partners and cannot take calls, but I noticed the vendor payment for the Alpha Project hasn't been processed yet. This is critical for closing the deal today.\n\nPlease process the wire transfer immediately using the updated account details in the secure portal below. I need the confirmation number within the hour.\n\n[View Invoice & Pay](https://secure-finance-portal.net/auth/payment)\n\nDo not delay this. I will check the status as soon as I step out.\n\nRegards,\n\nExecutive Name\nChief Financial Officer",
      hoverUrl: "https://secure-finance-portal.net/auth/payment",
      context: "Your company domain is 'ourcompany.com'. You have never used 'secure-finance-portal.net' for internal payments before."
    },
    correctAnswer: "Phishing",
    explanation: "Domain spoofing via typosquatting ('ourcompany-finance.com') and high-pressure CEO fraud tactics typical of Business Email Compromise."
  },
  {
    id: 14,
    category: Category.PHISHING,
    emailData: {
      senderName: "Helpdesk Ticket #991",
      senderAddress: "tickets@servicedesk.com",
      subject: "Resolved: Access Issue for Project Gamma",
      body: "Hello,\n\nThis is an automated notification regarding Ticket #991: 'Unable to access Project Gamma folders'.\n\nOur technical team has adjusted your permission settings. You should now have full read/write access to the requested directories.\n\nPlease log in to the project portal to confirm access is working as expected.\n\n[Confirm Access](https://wiki.ourcompany.com/projects/gamma)\n\nIf you continue to experience issues, please reply to this email to reopen the ticket.\n\nThank you,\nIT Service Desk",
      hoverUrl: "https://wiki.ourcompany.com/projects/gamma",
      context: "You submitted a ticket yesterday because you couldn't open the Project Gamma files. The link points to your internal wiki."
    },
    correctAnswer: "Legitimate",
    explanation: "The email matches the context of your recent request, the sender is the standard helpdesk address, and the link points to the internal Wiki domain."
  },
  {
    id: 15,
    category: Category.PHISHING,
    emailData: {
      senderName: "DocuSign System",
      senderAddress: "dse_na2@docuslgn.com",
      subject: "Signature Requested: Q3 Compensation Adjustment",
      body: "Human Resources sent you a document to review and sign.\n\nREVIEW DOCUMENTS\n\nHuman Resources\nhr-confidential@company.com\n\nPlease review the attached Q3 Compensation Adjustment letter. This document outlines changes to your benefits package and requires your digital signature for our records.\n\n[Review Document](https://docusign.com/signing/auth?t=88219)\n\nPowered by DocuSign",
      hoverUrl: "https://docusign.com/signing/auth?t=88219",
      context: "HR usually sends compensation letters via the internal portal. You did not expect this document."
    },
    correctAnswer: "Phishing",
    explanation: "The sender address contains a subtle misspelling ('docuslgn.com' with an 'l' instead of an 'i'). This is a common impersonation tactic."
  }
];
