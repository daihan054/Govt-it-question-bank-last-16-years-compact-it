# Banking Related ICT Topics — Short Suggestion Hand-Note

> **Petrobangla Short Suggestion & AD (ICT) Course Fast Revision Note**

### Course Outline Coverage:
- **Banking Related Topics Lec-01:** BACH, BEFTN, RTGS, NPSB, MFS, Core Banking Solutions (CBS)

---

## Table of Contents

- [Digital Banking, Electronic Payment Systems & Banking Software (BACH, BEFTN, RTGS, NPSB, MFS) (Source: `computer-fundamental.md`)](#digital-banking-electronic-payment-systems-banking-software-bach-beftn-rtgs-npsb-mfs)

---

## Digital Banking, Electronic Payment Systems & Banking Software (BACH, BEFTN, RTGS, NPSB, MFS)

### Digital / electronic banking
- **E-banking** = banking through electronic channels instead of paper and branch visits.
- **Types:** **internet/online banking, mobile banking, ATM, direct deposit, EFT (electronic funds transfer), electronic bill payment, online investing**; also cards, wallets, POS.

- **Simple idea:** your bank comes into your phone. Instead of standing in a queue with a deposit slip, you tap a button and the computer system moves the money.
- **GfG definition:** "Electronic banking is a banking method that relies on electronic technology to conduct financial transactions, replacing traditional paper-based processes."

#### The 7 types of e-banking (GfG) — one line each
| # | Type | What it means | Example |
|---|---|---|---|
| 1 | **Online (internet) banking** | Manage the account from a website: balance, statements, bill pay, transfer | Log in to the bank's web portal |
| 2 | **Mobile banking** | Same services on a smartphone app; often biometric login | Bank app with fingerprint login |
| 3 | **ATM banking** | 24/7 cash withdrawal, deposit, balance enquiry; newer cardless withdrawal | Withdraw cash at midnight |
| 4 | **Direct deposit** | Salary or government benefit is put straight into the account, no cheque | Monthly salary credit |
| 5 | **EFT (Electronic Funds Transfer)** | Move money between accounts/banks electronically using cards or codes | NPSB, BEFTN, RTGS transfers |
| 6 | **Electronic bill payment** | Pay utility bills online; schedule or repeat payments | Electricity bill every month |
| 7 | **Online investing** | Buy shares, bonds, mutual funds online | Online brokerage account |

#### Features of e-banking (GfG)
| Feature | Meaning |
|---|---|
| Convenience | Anytime, anywhere access; no branch visit |
| Cost-effectiveness | Lower transaction and travel cost |
| Accessibility | No geographic limit |
| Efficiency | Automatic scheduled payments and recurring transfers |
| Security | Encryption, multi-factor authentication (MFA), real-time fraud monitoring |
| Enhanced services | Bill pay, loans, transfers and investment in one platform |
| Fewer errors and fraud | Automation cuts human error; alerts expose suspicious activity |

#### Advantages and disadvantages of e-banking (GfG)
| Advantages | Disadvantages |
|---|---|
| Access to money and account information any time | **No personal relationship** with bank staff |
| **Equity** — reaches underserved people (financial inclusion) | Less flexibility for complex or sensitive matters |
| **Paperless** — online statements, eco-friendly | **Tech disruptions** — maintenance, cyberattacks, internet outage |
| Better rates, lower fees (low overhead) | **Identity theft** — phishing, malware, data breaches |
| Better online experience (good apps/tools) | Needs digital literacy and a device |

(last disadvantage row not from GfG)

### Digital vs traditional banking (written)
| Point | Traditional | Digital |
|---|---|---|
| Access | Branch hours | 24/7 anywhere |
| Cost | Higher | Lower per transaction |
| Speed | Slow | Instant |
| Paper | Much | Little |
| Personal touch | High | Low |
| Risk | Cash/branch | Cyber fraud, phishing |

### How digital banking promotes financial inclusion
- Reaches **rural/underserved people** without branches (mobile banking, agent banking), lets people with small balances open accounts, gives safe savings and payment tools, cuts travel cost, and brings women and small businesses into the formal system.

### Electronic Payment System (EPS) (written)
- **EPS** = moving money from **payer to payee electronically** without cash or cheque.
- **Parties:** customer, merchant, **issuing bank**, **acquiring bank**, **payment gateway**.
- **Flow of an online card payment:** customer pays on the merchant site → gateway collects details → sent to bank → bank checks balance and approves → merchant accepts → bank settles with the gateway and merchant → confirmation shown. (gateway steps: GfG)
```
Customer -> Merchant site -> Payment gateway -> Issuing bank
   ^                                                |
   +----------- approval / receipt <----------------+
```
- **Five types of EPS:** (1) **Credit/debit cards**, (2) **Mobile financial services / wallets** (bKash, Nagad, Rocket), (3) **Internet/net banking and EFT**, (4) **Payment gateways / online payment**, (5) **UPI/QR and POS**; also e-cheque, e-cash, ATM. (Bangladesh examples are not from GfG; UPI is a GfG example from India.)
- **Security of gateways:** SSL/TLS, **PCI DSS**, tokenization, AVS, 3-D Secure.

### Payment gateway in more detail (GfG)
- **Definition:** a **merchant service and interface** that collects the customer's payment information and **authorizes card or direct payments** for online shops. Example: **PayPal** (Bangladesh example: SSLCOMMERZ — not from GfG).
- **How it works in 3 phases:**
  1. **Collect** — at checkout the customer is sent to the gateway, which takes card / UPI / bank details.
  2. **Verify** — the gateway checks with the customer's bank that the account is valid and the balance is enough.
  3. **Settle** — the bank approves or declines; the merchant accepts or rejects the order; on approval the bank settles with the gateway, the gateway settles with the merchant, and the customer gets a confirmation.

| Type (by provider) | Idea |
|---|---|
| Third-party gateway | Private operator, many payment options, easy integration |
| Bank payment gateway | Run by a bank; high trust and security |

| Type (by payment flow) | Idea |
|---|---|
| **Hosted** | Customer is redirected to the provider's page; provider handles everything (most secure for the merchant) |
| **Self-hosted** | Merchant collects card details on its own page, then sends them to the gateway (faster checkout) |
| **API-hosted** | Merchant collects and processes via the gateway's API |
| Local bank integration | Entry-level, basic features |
| Off-website | Alternative methods such as UPI and wallets |

- **Security features:** **SSL/TLS** (encrypts data in transit), **PCI DSS** (card-data security standard), **tokenization** (replace card number with a surrogate token), **AVS** (Address Verification Service, checks the cardholder), **3-D Secure** (extra step with three domains: acquirer, issuer, interoperability — e.g. OTP).
- **Cost:** the seller pays a percentage of each sale called **MDR (Merchant Discount Rate)** or **TDR (Transaction Discount Rate)**; GfG gives a general average around **2.8%**.
- **Benefits:** high success rate, security, customer trust, speed and simplicity.

### Worked examples — which channel to use (not from GfG)
- **Case 1 (online purchase, Tk 2,000):** customer pays by debit card on a shop's site → gateway (hosted page) encrypts with TLS → issuing bank checks balance, sends OTP (3-D Secure) → approved → acquiring bank credits the merchant later (minus MDR). If MDR = 2%, merchant receives 2,000 − 40 = **Tk 1,960**.
- **Case 2 (urgent Tk 50 lakh to a supplier):** use **RTGS** — gross, real-time, high value.
- **Case 3 (salary to 500 staff):** use **BEFTN** — batch, cheap, bulk.
- **Case 4 (Tk 5,000 to a friend in another bank at 11 pm Friday):** use **NPSB** — instant, 24/7.

### Common exam traps & quick MCQ facts
- **EFT** = Electronic Funds Transfer; **EPS** = Electronic Payment System.
- **RTGS** = Real Time **Gross** Settlement — each transaction settled individually, not netted.
- **BEFTN** works in **batches** → not instant; **NPSB** is instant and 24/7.
- **NPSB** = National Payment Switch Bangladesh, run by **Bangladesh Bank**.
- **CBS** = Core Banking System → "Anywhere Banking"; one central database.
- **ATM** = Automated Teller Machine; **POS** = Point of Sale.
- **PCI DSS** = Payment Card Industry Data Security Standard.
- **3-D Secure** adds an extra authentication step (OTP/password) for card-not-present payments.
- **Tokenization** replaces the card number with a token; **encryption** scrambles it.
- **MDR / TDR** = fee the merchant pays per transaction.
- **Issuing bank** = customer's bank (issues the card); **acquiring bank** = merchant's bank.
- Mobile financial services in Bangladesh: **bKash, Nagad, Rocket** (not from GfG).
- Three CRM types: **operational, analytical, collaborative**.
- e-Banking's biggest disadvantage in MCQs: **security risk (phishing, identity theft)**.

### How to answer the previous questions
- **"Transformative power of ICT with ten innovative applications for online banking"** → 2-line intro (24/7, paperless, inclusion) + the 10-point list (mobile app, QR payment, e-KYC, chatbot, biometric login, instant transfer via NPSB, online loan, card controls, AI fraud detection, open APIs) + 2-line conclusion.
- **"List banking software used in Bangladesh + essential features"** → names (Flora, T24, Finacle, FLEXCUBE, BankUltimus) + features list (security, availability, real-time, audit trail, reporting, integration, scalability, UI, backup).
- **"What is digital banking? How does it differ from traditional? How does it promote financial inclusion?"** → GfG definition + 7 types table + the digital vs traditional table + the inclusion bullet (equity advantage).
- **"Define EPS with diagram; name 5 types"** → definition + parties + the flow diagram (ASCII or mermaid) + the five types list; add the security line for extra marks.

### Banking software and features (written)
- **Software in Bangladesh (bank answer, not from GfG):** Flora Bank, Temenos T24, Finacle, Oracle FLEXCUBE, BankUltimus, local core-banking suites.
- **Essential features:** security (encryption, MFA), high availability, real-time processing, audit trail, regulatory reporting, integration (ATM, POS, mobile), scalability, easy UI, backup/disaster recovery.
- **Ten innovative uses of ICT in online banking (bank answer):** mobile app, QR payment, e-KYC, chatbot, biometric login, instant fund transfer, online loan application, card controls, AI fraud detection, open APIs/fintech.

### Cashless payment types (GfG)
- **Mobile banking, digital banking, payment gateways (PayPal, Paytm, RazorPay), UPI, digital wallets, Point of Sale (PoS).**

| Step | Who | What moves |
|---|---|---|
| 1 | **Customer → Merchant** | card or wallet details entered at checkout |
| 2 | **Merchant → Payment gateway** | the encrypted authorisation request |
| 3 | **Gateway → card network → Issuing bank** | "does this customer have the funds, and is this card valid?" |
| 4 | **Issuing bank → Gateway** | **approved** or **declined** (this is the **authorisation**) |
| 5 | **Gateway → Acquiring bank → Merchant** | the merchant is told, and the money is **settled** into their account later (usually T+1 to T+3) |

**The two banks are the part people confuse:** the **issuing bank** is the **customer's**
bank, which issued the card and actually holds the money; the **acquiring bank** is the
**merchant's** bank, which receives it. Note also that **authorisation and settlement are
separate events** — the approval is instant, the money moves later.

**In Bangladesh:** **MFS (Mobile Financial Services)** — **bKash, Nagad, Rocket, Upay** —
dominate retail payments; the interbank infrastructure run by **Bangladesh Bank** is
**BACH** (cheque clearing), **BEFTN** (bulk electronic fund transfer, next-day), **RTGS**
(real-time gross settlement, used for large-value and instant transfers) and **NPSB**
(the National Payment Switch, which is what lets one bank's card work in another bank's ATM).
Card security terms worth knowing: **EMV chip**, **3-D Secure / OTP**, **PCI-DSS** compliance,
and **tokenisation**, which replaces the real card number with a substitute.
The gateway carries the request to the customer's bank and brings back approval.

### RTGS (Real Time Gross Settlement) (Huo Academy)
- **RTGS** = electronic funds transfer system used by banks to transfer money **instantly and individually** from one bank account to another. Used mainly for **high-value transfers**.
- **Key features:** **Real time** (no waiting for batch processing); **Gross settlement** (each transaction settled one-to-one, not grouped); **high-value transfers**; **safe and secure** (operated through central banking systems).
- **How it works:** (1) sender requests transfer through bank branch or online banking → (2) bank sends instruction to the central payment system → (3) amount is transferred instantly to the beneficiary bank → (4) receiver gets funds, usually within minutes.
- **Advantages:** fast transfer; secure; suitable for urgent/high-value transactions; available through internet banking.
- **Disadvantages:** high minimum transfer amount; transaction charges (vary by bank); needs accurate information (account number / IFSC / SWIFT code); limited banking hours in some cases; no easy cancellation once processed; needs internet/banking access; server or network problems may cause delay.
- **Example:** a company must pay 10 lakh BDT urgently to a supplier — RTGS is preferred because the money reaches the supplier's account almost immediately.

### NPSB (National Payment Switch Bangladesh) (Huo Academy)
- **NPSB** = centralized electronic payment network operated by **Bangladesh Bank**; it sits between the sender bank and the receiver bank.
- **How it works:** (1) customer gives a transfer request through mobile banking, internet banking or ATM/POS → (2) sender bank sends the request to the NPSB network → (3) NPSB checks account information, bank information and transaction validity → (4) NPSB forwards the request to the receiver bank → (5) receiver bank credits the beneficiary account instantly → (6) confirmation message goes to both parties.
- **Why used:** to provide fast interbank transactions; to connect all banks under one payment network; to support digital banking in Bangladesh.
- **Advantages:** instant fund transfer; available 24/7; easy ATM and POS transactions; supports online banking; fast and secure.
- **Disadvantages:** network/server issues may interrupt service; transfer limits may exist; requires internet or digital banking access; sometimes transaction charges apply.
- **Example:** a Dutch-Bangla Bank customer transfers money instantly to a BRAC Bank account using mobile banking through NPSB.

### BEFTN (Bangladesh Electronic Funds Transfer Network) (Huo Academy)
- **BEFTN** = electronic fund transfer system operated by **Bangladesh Bank**; it works in **batches**, so it is **not instant**.
- **How it works:** (1) customer or organization submits transfer instruction to the bank → (2) sender bank collects many transactions in a batch → (3) the batch file is sent to the BEFTN system → (4) BEFTN processes and sorts transactions bank-wise → (5) Bangladesh Bank settles the transactions → (6) receiver bank receives the instruction → (7) money is deposited into beneficiary accounts.
- **Why used:** salary payments; utility bill payments; government payments; bulk fund transfer.
- **Advantages:** low transaction cost; safe and reliable; good for bulk payments; reduces paper cheque usage.
- **Disadvantages:** not instant; takes several hours or one business day; depends on banking schedule; delays may occur during holidays.
- **Example:** a company sends salaries to 500 employees' bank accounts through BEFTN.

| Point | RTGS | NPSB | BEFTN |
|---|---|---|---|
| Processing | Real time, one-by-one (gross) | Instant switch between banks | Batch processing |
| Speed | Within minutes | Instant, 24/7 | Several hours to one business day |
| Typical use | High-value, urgent transfers | Everyday interbank, ATM/POS, mobile/internet banking | Salary, bills, government and bulk payments |
| Operated by | Central banking system | Bangladesh Bank | Bangladesh Bank |

### HRMS (Human Resource Management System) in Banking (Huo Academy)
- **HRMS** = software system used by banks to manage employee-related activities digitally and efficiently.
- **How it works:** (1) employee information is stored in the HRMS database → (2) employees log in to the HRMS portal/app to apply for leave, check salary slips, view attendance and update personal information → (3) the HR department monitors and manages recruitment, promotions, payroll, performance evaluation and training → (4) the system automatically generates reports and updates records.
- **Why used in banking:** to automate HR activities; to reduce paperwork; to manage thousands of employees efficiently; to improve employee monitoring and performance management.
- **Main functions:** payroll management, attendance management, leave management, recruitment, performance evaluation, training management.
- **Advantages:** saves time and cost; reduces manual paperwork; fast payroll processing; easy attendance and leave management; improves data accuracy; better performance tracking; secure employee database.
- **Disadvantages:** high installation and maintenance cost; requires technical knowledge; system failure may disrupt operations; data security risks if poorly managed; employee training is needed.
- **Example:** a Pubali Bank PLC employee applies for leave through the bank's HRMS portal; the manager approves it online and the leave record updates automatically.

### Core Banking System (CBS) (Huo Academy)
- **CBS** = centralized banking system that lets customers access banking services from **any branch** of the bank ("Anywhere Banking"). All branches, ATM, internet banking and mobile banking connect to one **central server/database**.
- **How it works:** (1) all branches connect to a central server/database → (2) customer account information is stored centrally → (3) a transaction request (deposit, withdrawal, fund transfer, loan payment) goes to the CBS server → (4) CBS processes and updates the transaction instantly → (5) updated information is available in all branches and digital channels.
- **Why used:** to centralize banking operations; to provide "Anywhere Banking"; to improve transaction speed and accuracy; to support ATM, internet banking and mobile banking.
- **Main functions:**

| Function | Purpose |
|---|---|
| Account Management | Maintain customer accounts |
| Deposit & Withdrawal | Process transactions |
| Fund Transfer | Transfer money between accounts |
| Loan Management | Handle loans and installments |
| ATM Integration | Support ATM services |
| Online Banking | Support internet/mobile banking |

- **Advantages:** banking from any branch; faster transactions; real-time account update; better customer service; supports online and mobile banking; reduces paperwork; centralized data management.
- **Disadvantages:** high setup and maintenance cost; server/network failure can affect all branches; cybersecurity risks; requires skilled IT support; system upgrade can be complex.
- **Example:** a customer opens an account at the Janata Bank PLC Dhaka branch but withdraws money from the Chattogram branch using the same account through CBS.

### Customer Relationship Management (CRM) in Banking (Huo Academy)
- **CRM** = system used by banks to manage customer information, communication, services and relationships effectively.
- **Three types of CRM:**

| Type | Purpose | Key activities | How it helps | Example |
|---|---|---|---|---|
| **Operational CRM** | Manages daily customer operations | Sales automation, customer service, marketing automation | Better communication with customers | Auto SMS alerts and loan offers |
| **Analytical CRM** | Analyzes customer data and behavior | Data analysis, behavior tracking, market trend analysis | Better decisions and personalized offers | Offer suitable credit cards or loans |
| **Collaborative CRM** | Shares customer info across departments | Information sharing, customer communication, department coordination | Faster and better customer service | Share complaint info for quick solution |

- **How CRM works:** (1) collect customer information (name, contact details, account history, transaction behavior, loan and service records) → (2) store data in a centralized CRM system → (3) employees use CRM to provide support, track activities and offer suitable products → (4) analyze customer behavior and preferences → (5) send personalized offers (loan offers, credit card offers, SMS/email notifications, personalized services).
- **Why used in banking:** to improve customer satisfaction; to build long-term relationships; to increase sales of banking products; to provide personalized services.
- **Main functions:**

| Function | Purpose |
|---|---|
| Customer Data Management | Store customer information |
| Customer Support | Handle complaints and queries |
| Marketing | Promote banking products |
| Sales Management | Increase product sales |
| Customer Analysis | Understand customer behavior |

- **Advantages:** better customer service; faster problem resolution; personalized product offers; improves customer retention; centralized customer information; helps marketing and sales.
- **Disadvantages:** high implementation cost; requires employee training; data privacy and security risks; system complexity; wrong data may affect service.
- **Example:** a customer of Eastern Bank PLC frequently uses credit card services; the bank's CRM analyzes the behavior and automatically offers a premium credit card and loan package.

*Source (Huo Academy, huoacademy.com): Digital Banking notes — RTGS, NPSB, BEFTN, HRMS, CBS, CRM (pages 1–6).*

*Source (GfG): Electronic Banking (e-Banking); Payment Gateway; What is Cashless Payment System — https://www.geeksforgeeks.org/finance/electronic-banking-e-banking-types-features-advantages/ ; https://www.geeksforgeeks.org/blogs/payment-gateway/ ; https://www.geeksforgeeks.org/blogs/what-is-cashless-payment-system/ ; https://www.geeksforgeeks.org/computer-networks/e-commerce/. The worked channel examples and SSLCOMMERZ are the writer's own (not from GfG). Bangladesh-specific software/EPS types and the ten ICT innovations come from the question bank, not GfG.*

**Previous Written questions:**
- **Describe the transformative power of ICT with ten innovative applications for the online banking system.** *[Combined Bank Assistant Maintenance Engineer/ Assistant Engineer (IT) 24.02.2024 compact it 304 (ET: BIBM)]*
- **Make a list of banking software used in Bangladesh. List the essential features for successful Banking Software and Apps.** *[Sonali & Janata Bank Officer (IT) 2020 compact it 986-987 (ET: DU)]* *[Bangladesh Bank Recruitment Test 2020 (ET: N/A)]*
- **What is digital banking and how does it differ from traditional banking? How can digital banking promote financial inclusion?** *[Combined Bank Assistant Maintenance Engineer/ Assistant Hardware Engineer 23.11.2023 compact it 554 (ET: BIBM)]*
- **(a) Define Electronic Payment System (EPS) with necessary diagram. Name 5 types of EPS.** *[BPSC (Multiple Ministry) Assistant Programmer (CSE) 19.07.2023 compact it 486 (ET: N/A)]*
The gateway carries the request to the customer's bank and brings back approval.

### RTGS (Real Time Gross Settlement) (Huo Academy)
- **RTGS** = electronic funds transfer system used by banks to transfer money **instantly and individually** from one bank account to another. Used mainly for **high-value transfers**.
- **Key features:** **Real time** (no waiting for batch processing); **Gross settlement** (each transaction settled one-to-one, not grouped); **high-value transfers**; **safe and secure** (operated through central banking systems).
- **How it works:** (1) sender requests transfer through bank branch or online banking → (2) bank sends instruction to the central payment system → (3) amount is transferred instantly to the beneficiary bank → (4) receiver gets funds, usually within minutes.
- **Advantages:** fast transfer; secure; suitable for urgent/high-value transactions; available through internet banking.
- **Disadvantages:** high minimum transfer amount; transaction charges (vary by bank); needs accurate information (account number / IFSC / SWIFT code); limited banking hours in some cases; no easy cancellation once processed; needs internet/banking access; server or network problems may cause delay.
- **Example:** a company must pay 10 lakh BDT urgently to a supplier — RTGS is preferred because the money reaches the supplier's account almost immediately.

### NPSB (National Payment Switch Bangladesh) (Huo Academy)
- **NPSB** = centralized electronic payment network operated by **Bangladesh Bank**; it sits between the sender bank and the receiver bank.
- **How it works:** (1) customer gives a transfer request through mobile banking, internet banking or ATM/POS → (2) sender bank sends the request to the NPSB network → (3) NPSB checks account information, bank information and transaction validity → (4) NPSB forwards the request to the receiver bank → (5) receiver bank credits the beneficiary account instantly → (6) confirmation message goes to both parties.
- **Why used:** to provide fast interbank transactions; to connect all banks under one payment network; to support digital banking in Bangladesh.
- **Advantages:** instant fund transfer; available 24/7; easy ATM and POS transactions; supports online banking; fast and secure.
- **Disadvantages:** network/server issues may interrupt service; transfer limits may exist; requires internet or digital banking access; sometimes transaction charges apply.
- **Example:** a Dutch-Bangla Bank customer transfers money instantly to a BRAC Bank account using mobile banking through NPSB.

### BEFTN (Bangladesh Electronic Funds Transfer Network) (Huo Academy)
- **BEFTN** = electronic fund transfer system operated by **Bangladesh Bank**; it works in **batches**, so it is **not instant**.
- **How it works:** (1) customer or organization submits transfer instruction to the bank → (2) sender bank collects many transactions in a batch → (3) the batch file is sent to the BEFTN system → (4) BEFTN processes and sorts transactions bank-wise → (5) Bangladesh Bank settles the transactions → (6) receiver bank receives the instruction → (7) money is deposited into beneficiary accounts.
- **Why used:** salary payments; utility bill payments; government payments; bulk fund transfer.
- **Advantages:** low transaction cost; safe and reliable; good for bulk payments; reduces paper cheque usage.
- **Disadvantages:** not instant; takes several hours or one business day; depends on banking schedule; delays may occur during holidays.
- **Example:** a company sends salaries to 500 employees' bank accounts through BEFTN.

| Point | RTGS | NPSB | BEFTN |
|---|---|---|---|
| Processing | Real time, one-by-one (gross) | Instant switch between banks | Batch processing |
| Speed | Within minutes | Instant, 24/7 | Several hours to one business day |
| Typical use | High-value, urgent transfers | Everyday interbank, ATM/POS, mobile/internet banking | Salary, bills, government and bulk payments |
| Operated by | Central banking system | Bangladesh Bank | Bangladesh Bank |

### HRMS (Human Resource Management System) in Banking (Huo Academy)
- **HRMS** = software system used by banks to manage employee-related activities digitally and efficiently.
- **How it works:** (1) employee information is stored in the HRMS database → (2) employees log in to the HRMS portal/app to apply for leave, check salary slips, view attendance and update personal information → (3) the HR department monitors and manages recruitment, promotions, payroll, performance evaluation and training → (4) the system automatically generates reports and updates records.
- **Why used in banking:** to automate HR activities; to reduce paperwork; to manage thousands of employees efficiently; to improve employee monitoring and performance management.
- **Main functions:** payroll management, attendance management, leave management, recruitment, performance evaluation, training management.
- **Advantages:** saves time and cost; reduces manual paperwork; fast payroll processing; easy attendance and leave management; improves data accuracy; better performance tracking; secure employee database.
- **Disadvantages:** high installation and maintenance cost; requires technical knowledge; system failure may disrupt operations; data security risks if poorly managed; employee training is needed.
- **Example:** a Pubali Bank PLC employee applies for leave through the bank's HRMS portal; the manager approves it online and the leave record updates automatically.

### Core Banking System (CBS) (Huo Academy)
- **CBS** = centralized banking system that lets customers access banking services from **any branch** of the bank ("Anywhere Banking"). All branches, ATM, internet banking and mobile banking connect to one **central server/database**.
- **How it works:** (1) all branches connect to a central server/database → (2) customer account information is stored centrally → (3) a transaction request (deposit, withdrawal, fund transfer, loan payment) goes to the CBS server → (4) CBS processes and updates the transaction instantly → (5) updated information is available in all branches and digital channels.
- **Why used:** to centralize banking operations; to provide "Anywhere Banking"; to improve transaction speed and accuracy; to support ATM, internet banking and mobile banking.
- **Main functions:**

| Function | Purpose |
|---|---|
| Account Management | Maintain customer accounts |
| Deposit & Withdrawal | Process transactions |
| Fund Transfer | Transfer money between accounts |
| Loan Management | Handle loans and installments |
| ATM Integration | Support ATM services |
| Online Banking | Support internet/mobile banking |

- **Advantages:** banking from any branch; faster transactions; real-time account update; better customer service; supports online and mobile banking; reduces paperwork; centralized data management.
- **Disadvantages:** high setup and maintenance cost; server/network failure can affect all branches; cybersecurity risks; requires skilled IT support; system upgrade can be complex.
- **Example:** a customer opens an account at the Janata Bank PLC Dhaka branch but withdraws money from the Chattogram branch using the same account through CBS.

### Customer Relationship Management (CRM) in Banking (Huo Academy)
- **CRM** = system used by banks to manage customer information, communication, services and relationships effectively.
- **Three types of CRM:**

| Type | Purpose | Key activities | How it helps | Example |
|---|---|---|---|---|
| **Operational CRM** | Manages daily customer operations | Sales automation, customer service, marketing automation | Better communication with customers | Auto SMS alerts and loan offers |
| **Analytical CRM** | Analyzes customer data and behavior | Data analysis, behavior tracking, market trend analysis | Better decisions and personalized offers | Offer suitable credit cards or loans |
| **Collaborative CRM** | Shares customer info across departments | Information sharing, customer communication, department coordination | Faster and better customer service | Share complaint info for quick solution |

- **How CRM works:** (1) collect customer information (name, contact details, account history, transaction behavior, loan and service records) → (2) store data in a centralized CRM system → (3) employees use CRM to provide support, track activities and offer suitable products → (4) analyze customer behavior and preferences → (5) send personalized offers (loan offers, credit card offers, SMS/email notifications, personalized services).
- **Why used in banking:** to improve customer satisfaction; to build long-term relationships; to increase sales of banking products; to provide personalized services.
- **Main functions:**

| Function | Purpose |
|---|---|
| Customer Data Management | Store customer information |
| Customer Support | Handle complaints and queries |
| Marketing | Promote banking products |
| Sales Management | Increase product sales |
| Customer Analysis | Understand customer behavior |

- **Advantages:** better customer service; faster problem resolution; personalized product offers; improves customer retention; centralized customer information; helps marketing and sales.
- **Disadvantages:** high implementation cost; requires employee training; data privacy and security risks; system complexity; wrong data may affect service.
- **Example:** a customer of Eastern Bank PLC frequently uses credit card services; the bank's CRM analyzes the behavior and automatically offers a premium credit card and loan package.

*Source (Huo Academy, huoacademy.com): Digital Banking notes — RTGS, NPSB, BEFTN, HRMS, CBS, CRM (pages 1–6).*

*Source (GfG): Electronic Banking (e-Banking); Payment Gateway; What is Cashless Payment System — https://www.geeksforgeeks.org/finance/electronic-banking-e-banking-types-features-advantages/ ; https://www.geeksforgeeks.org/blogs/payment-gateway/ ; https://www.geeksforgeeks.org/blogs/what-is-cashless-payment-system/ ; https://www.geeksforgeeks.org/computer-networks/e-commerce/. The worked channel examples and SSLCOMMERZ are the writer's own (not from GfG). Bangladesh-specific software/EPS types and the ten ICT innovations come from the question bank, not GfG.*

**Previous Written questions:**
- **Describe the transformative power of ICT with ten innovative applications for the online banking system.** *[Combined Bank Assistant Maintenance Engineer/ Assistant Engineer (IT) 24.02.2024 compact it 304 (ET: BIBM)]*
- **Make a list of banking software used in Bangladesh. List the essential features for successful Banking Software and Apps.** *[Sonali & Janata Bank Officer (IT) 2020 compact it 986-987 (ET: DU)]* *[Bangladesh Bank Recruitment Test 2020 (ET: N/A)]*
- **What is digital banking and how does it differ from traditional banking? How can digital banking promote financial inclusion?** *[Combined Bank Assistant Maintenance Engineer/ Assistant Hardware Engineer 23.11.2023 compact it 554 (ET: BIBM)]*
- **(a) Define Electronic Payment System (EPS) with necessary diagram. Name 5 types of EPS.** *[BPSC (Multiple Ministry) Assistant Programmer (CSE) 19.07.2023 compact it 486 (ET: N/A)]*
