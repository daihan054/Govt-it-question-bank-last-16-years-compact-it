<!-- TOC START -->
**Table of Contents** — 12 subtopics · 70 questions

- [Artificial Intelligence & Machine Learning (23)](#artificial-intelligence--machine-learning-23)
  - [Cybersecurity & Information Security (6)](#cybersecurity--information-security-6)
  - [Machine Learning Concepts (4)](#machine-learning-concepts-4)
  - [Mathematics & Aptitude (3)](#mathematics--aptitude-3)
  - [Writing & Composition (3)](#writing--composition-3)
  - [Software Engineering & Programming Concepts (2)](#software-engineering--programming-concepts-2)
  - [Algorithms & Problem Solving (2)](#algorithms--problem-solving-2)
  - [Database Concepts (1)](#database-concepts-1)
  - [General Knowledge & Trivia (1)](#general-knowledge--trivia-1)
  - [Digital Communication & Modulation (1)](#digital-communication--modulation-1)
- [Artificial Intelligence & Expert Systems (8)](#artificial-intelligence--expert-systems-8)
- [Deep Learning & Neural Networks (ANN, CNN, RNN) (8)](#deep-learning--neural-networks-ann-cnn-rnn-8)
- [Machine Learning Paradigms (Supervised vs Unsupervised) (6)](#machine-learning-paradigms-supervised-vs-unsupervised-6)
- [Model Evaluation & Datasets (6)](#model-evaluation--datasets-6)
- [Generative AI & Explainable AI (XAI) (5)](#generative-ai--explainable-ai-xai-5)
- [Supervised Learning (Decision Trees) (4)](#supervised-learning-decision-trees-4)
- [Advanced Machine Learning & Deep Learning (RL, DL, Federated Learning) (3)](#advanced-machine-learning--deep-learning-rl-dl-federated-learning-3)
- [Overfitting, Underfitting & Model Generalization (3)](#overfitting-underfitting--model-generalization-3)
- [Search Algorithms (Informed vs Uninformed Search) (2)](#search-algorithms-informed-vs-uninformed-search-2)
- [Association Rule Learning (Market Basket Analysis) (1)](#association-rule-learning-market-basket-analysis-1)
- [Clustering & Unsupervised Learning (K-Means, Hierarchical) (1)](#clustering--unsupervised-learning-k-means-hierarchical-1)

<!-- TOC END -->

---

## Artificial Intelligence & Machine Learning (23)


### Cybersecurity & Information Security (6)

1. **Explain Different types of Cyber-attack.** *[Dhaka Power Distribution Company (DPDC) Post: Junior Assistant Manager Exam Taker: BUET Date: 27.06.2025 [bitbox it book 84-85]]*

   Answer: A cyber attack is an intentional malicious attempt to breach, compromise, or disrupt computer systems, networks, or digital data.

   Major Types of Cyber Attacks:
   - Malware Attacks: Malicious software—including Viruses, Worms, Trojan Horses, Spyware, and Ransomware—designed to damage, steal, or lock sensitive digital assets.
   - Phishing Attacks: Social engineering where attackers masquerade as trusted entities via email or websites to steal credentials, credit card details, or sensitive records.
   - Denial of Service (DoS / DDoS): Flooding target servers, services, or network links with overwhelming traffic from multiple compromised zombie systems (botnets), exhausting resources and denying service to legitimate users.
   - Man-in-the-Middle (MitM) Attacks: An attacker secretly intercepts, relays, and alters communication between two parties on an insecure network (e.g., via ARP spoofing or rogue Wi-Fi).
   - SQL Injection (SQLi): Injecting malicious SQL statements into web input fields to manipulate backend relational databases and bypass authentication or dump data.
   - Cross-Site Scripting (XSS): Injecting malicious client-side JavaScript scripts into trusted web applications viewed by other users to hijack sessions.

2. **What is the CIA Triad? Explain its three components with examples.** *[Senior Officer (IT) Date: 17 October 2015 Full Marks: 200 Time: 2 hours [bitbox it book 222]]*

   Answer: The CIA Triad is a foundational information security benchmark model designed to guide organizations in securing their data and computing assets.

   Three Components:
   - 1. Confidentiality:
     - Ensures that sensitive data is accessible only to authorized personnel and protected from unauthorized disclosure.
     - Mechanisms: Strong symmetric/asymmetric encryption (AES-256), multi-factor authentication (MFA), role-based access control (RBAC).
     - Example: Encrypting customer banking transaction records so unauthorized third parties cannot read them.
   - 2. Integrity:
     - Guarantees that data remains accurate, complete, and uncorrupted throughout its lifecycle, protected from unauthorized modification or tampering.
     - Mechanisms: Cryptographic hashing (SHA-256), digital signatures, message authentication codes (MAC), checksums.
     - Example: Ensuring a financial wire transfer amount of $1,000 cannot be tampered with or altered to $10,000 in transit.
   - 3. Availability:
     - Ensures that systems, networks, and applications are reliably accessible to authorized users whenever needed.
     - Mechanisms: Redundant hardware components, load balancers, regular data backups, disaster recovery sites, DDoS mitigation.
     - Example: A commercial banking website remaining operational 24/7 with 99.99% uptime during peak business hours.

3. **Write various types of information security against cyber threats.** *[ICB Asset Management Company Ltd Assistant Programmer; Date: 01 January 2024 Exam taker: FBS, DU; Marks: Non:50 Tech:50 [bitbox it book 321]]*

    Answer:
    - Network Security: Deploying firewalls, Next-Gen IPS/IDS, and VPNs to secure network boundaries from unauthorized intrusions.
    - Application Security: Adopting secure SDLC, input sanitization, vulnerability scanning, and Web Application Firewalls (WAF) to prevent SQLi and XSS.
    - Endpoint Security: Protecting client workstations and mobile devices using Antivirus/EDR, patch management, and full-disk encryption.
    - Cloud Security: Enforcing Zero Trust architecture, Identity and Access Management (IAM), and data isolation in cloud environments.
    - Cryptographic Security: Using strong encryption algorithms (AES, RSA) and TLS protocols to secure data-at-rest and data-in-transit.
    - Operational & Backup Security: Maintaining air-gapped immutable offline backups and regular disaster recovery audits.

4. **(b) An organization is planning to deploy a wireless network. Explain the security considerations for setting up a secure Wi-Fi network including the authentication methods, encryption protocols and best practices to prevent unauthorized access. [4 marks]** *[Bangladesh Public Service Commission Assistant Maintenance Engineer; Date: 09 February, 2024 Exam Taker: BPSC; Written [bitbox it book 331-332]]*

    Answer:

    Security Considerations for Enterprise Wi-Fi:
    - 1. Authentication Methods:
      - WPA3-Enterprise / 802.1X: Uses centralized RADIUS/EAP authentication with individual user credentials and digital certificates rather than shared passwords.
      - Captive Portals with MFA: Enforcing multi-factor authentication for guest and corporate users.
    - 2. Encryption Protocols:
      - WPA3 with 192-bit cryptographic suite (or WPA2-Enterprise with AES-CCMP) to ensure confidentiality and protect against dictionary and KRACK attacks.
    - 3. Best Practices to Prevent Unauthorized Access:
      - Network Segmentation: Separating corporate data, IoT hardware, and guest users into distinct isolated VLANs.
      - Rogue AP Detection: Enabling Wireless Intrusion Prevention Systems (WIPS) to detect unauthorized access points.
      - Disabling WPS and Legacy Protocols: Turning off WPS, WEP, and TKIP.
      - Changing Default Credentials & Firmware Patching: Enforcing complex administrative passwords and keeping AP firmware updated.

5. **(b) What are the main security vulnerabilities commonly found in web applications? How would you address them? [3 marks]** *[Bangladesh Public Service Commission Assistant Maintenance Engineer; Date: 09 February, 2024 Exam Taker: BPSC; Written [bitbox it book 332]]*

    Answer:

    Main Vulnerabilities (OWASP Top 10) & Remedies:
    - 1. SQL Injection (SQLi): Attackers insert malicious SQL queries via user inputs.
      - Remedy: Use Parameterized Queries (Prepared Statements) and Object-Relational Mapping (ORM).
    - 2. Cross-Site Scripting (XSS): Injecting malicious scripts into web pages viewed by other users.
      - Remedy: Context-aware output encoding, strict input sanitization, and Content Security Policy (CSP).
    - 3. Broken Authentication & Session Hijacking: Weak password policies and exposed session tokens.
      - Remedy: Enforce Multi-Factor Authentication (MFA), `HttpOnly` and `Secure` cookie flags, and short session timeouts.
    - 4. Cross-Site Request Forgery (CSRF): Forcing authenticated users to execute unintended actions.
      - Remedy: Use unique, cryptographically secure anti-CSRF tokens and `SameSite` cookies.

6. **(a) Explain the concept of social engineering. What are the common social engineering techniques? How can you define them? [5 marks]** *[Bangladesh Public Service Commission Assistant Maintenance Engineer; Date: 09 February, 2024 Exam Taker: BPSC; Written [bitbox it book 333]]*

    Answer: Social engineering is the psychological manipulation of people into performing actions or divulging confidential information (such as passwords and banking credentials) rather than hacking technical software vulnerabilities.

    Common Techniques:
    - Phishing: Sending deceptive emails mimicking legitimate organizations to lure victims into clicking malicious links or entering credentials.
    - Spear Phishing: Highly personalized phishing targeted at a specific individual or organization.
    - Pretexting: Fabricating an invented scenario (e.g., impersonating an IT technician) to manipulate the victim into disclosing sensitive access.
    - Baiting: Offering a false promise (e.g., leaving an infected USB drive labeled "Salary Bonuses" in a public hallway) to entice the victim into executing malware.
    - Vishing / Smishing: Voice phishing via phone calls or SMS phishing to extract sensitive data.
    - Shoulder Surfing: Directly observing a person entering passwords or PINs in public.

### Machine Learning Concepts (4)

1. **(a) Describe the following terms: 3** *[Bangladesh Public Service Commission Ministry of Power, Energy and Mineral Resources Assistant Maintenance Engineer; Date: 30 May, 2025 Exam Taker: BPSC; Written [bitbox it book 69]]*
(i) Supervised learning (ii) Unsupervised learning (iii) Reinforcement learning

   Answer:

   (i) Supervised Learning
   - The model learns from a labeled dataset where each training example is mapped to a known target output.
   - The goal is to learn a mapping function y = f(x) to predict outcomes for unseen data.
   - Key categories: Classification (predicting discrete classes, e.g., Spam vs Ham) and Regression (predicting continuous numerical values, e.g., house prices).
   - Common algorithms: Linear Regression, Logistic Regression, Decision Trees, SVM, Random Forest.

   (ii) Unsupervised Learning
   - The model is trained on unlabeled data without any predefined target outputs.
   - It discovers hidden patterns, underlying structures, or natural groupings in the data.
   - Key categories: Clustering (grouping similar items) and Dimensionality Reduction (compressing features while retaining variance).
   - Common algorithms: K-Means Clustering, Hierarchical Clustering, PCA, Apriori.

   (iii) Reinforcement Learning
   - An agent learns through trial and error by interacting with an environment to maximize cumulative numerical rewards.
   - It relies on feedback signals: rewards for desirable actions and penalties for sub-optimal actions.
   - Core components: Agent, Environment, State, Action, Reward, Policy.
   - Applications: Game playing (AlphaGo, Chess), autonomous robotics, self-driving navigation.

2. **(c) What is activation function in Deep Neural Network? What is the usability of this?** *[Bangladesh Public Service Commission Ministry of Power, Energy and Mineral Resources Assistant Maintenance Engineer; Date: 30 May, 2025 Exam Taker: BPSC; Written [bitbox it book 70]]*

   Answer: An activation function is applied to the weighted sum inside a neuron and decides the neuron's output. Its job is to introduce non-linearity so that the network can learn complex patterns.

   - For one neuron: `output = f(w1*x1 + w2*x2 + ... + b)`, where `f` is the activation function.

   Usability
   - Adds non-linearity. Without it, a network of any depth collapses into a single linear equation, and real-world data is rarely linearly separable.
   - Lets the network form curved decision boundaries instead of only straight ones.
   - Keeps outputs in a usable range, so values do not blow up layer after layer.
   - Must be differentiable, because backpropagation needs its derivative to update weights.

   Common activation functions

   | Function | Formula | Output range | Used in |
   |---|---|---|---|
   | Sigmoid | `s(x) = 1/(1 + e^(-x))` | (0, 1) | Binary classification output |
   | Tanh | `f(x) = (e^x - e^(-x))/(e^x + e^(-x))` | (-1, +1) | Hidden layers, zero-centred |
   | ReLU | `f(x) = max(0, x)` | [0, inf) | Hidden layers, the default |
   | Leaky ReLU | `f(x) = x if x>0, else ax` | (-inf, inf) | Fixes the dying ReLU problem |
   | Softmax | Converts scores to probabilities summing to 1 | (0, 1) | Multi-class output |

   - ReLU trains faster because it avoids the vanishing gradient problem, while sigmoid and tanh slow down convergence in deep networks.

3. **What is the difference between Supervised and Unsupervised learning?** *[Dhaka Power Distribution Company (DPDC) Post: Junior Assistant Manager Exam Taker: BUET Date: 27.06.2025 [bitbox it book 82]]*

   Answer:

   | Feature | Supervised Learning | Unsupervised Learning |
   |---|---|---|
   | Training Data | Labeled dataset (Inputs paired with known outputs) | Unlabeled dataset (Only raw input features provided) |
   | Goal | Predict target label or numerical value for new data | Discover hidden patterns, clusters, and structures |
   | Feedback | Direct feedback (Calculates loss against true ground truth) | No feedback (Evaluates cluster cohesion or density) |
   | Core Problem Types | Classification and Regression | Clustering and Dimensionality Reduction |
   | Algorithm Examples | Linear Regression, SVM, Decision Trees, Naive Bayes | K-Means, Hierarchical Clustering, PCA, Isolation Forest |
   | Real-World Use | Email spam detection, medical disease diagnosis | Customer market segmentation, anomaly detection |

4. **AI related Question [সম্পূর্ণ প্রশ্ন সংগ্রহ করা সম্ভব হয়নি]** *[Senior Officer (IT) Date: 17 October 2015 Full Marks: 200 Time: 2 hours [bitbox it book 229]]*

### Mathematics & Aptitude (3)

1. **Determine which pair of graphs are isomorphic. Justify your answer with reasoning or proof. [সম্পূর্ণ প্রশ্ন সংগ্রহ করা সম্ভব হয়নি]** *[Senior Officer (IT) Date: 17 October 2015 Full Marks: 200 Time: 2 hours [bitbox it book 229]]*

   Answer: Two graphs G1 = (V1, E1) and G2 = (V2, E2) are isomorphic if there exists a bijective mapping f: V1 -> V2 such that any two vertices u, v in V1 are adjacent in G1 if and only if f(u), f(v) are adjacent in G2.

   Necessary Invariant Conditions for Graph Isomorphism:
   - Equal Number of Vertices: |V1| = |V2|
   - Equal Number of Edges: |E1| = |E2|
   - Identical Degree Sequence: The sorted list of vertex degrees must match exactly in both graphs.
   - Cycle Structure Preservation: If G1 contains a cycle of length k, G2 must contain a corresponding cycle of length k.
   - Subgraph Isomorphism: Complement graphs must also be isomorphic.

2. **Three friends A, B, and C invest money in a business in the ratio 3:4:5. After 1 year, the profit is Tk36,000. How much profit gain by B?** *[Bankers' Selection Committee Secretariat Post: Assistant Programmer; Date: 15 Feb, 2024 Exam Taker: ANZA; Post: 35 [bitbox it book 356]]*

    Answer:
    - Given investment ratio of A : B : C = 3 : 4 : 5.
    - Sum of the ratio terms = 3 + 4 + 5 = 12.
    - Total annual profit = Tk 36,000.

    - Share of profit for B:
      Profit of B = (4 / 12) * 36,000 = (1 / 3) * 36,000 = Tk 12,000.

    - Result: B gains Tk 12,000.

3. **A box contains 10 red and 10 black marbles. If you close your eyes and pick 3 marbles, what is the probability that all 3 marbles will be black?** *[Jamuna Oil Company Ltd Post: Junior Officer (MIS & IT); Date: 23 May, 2024 Exam Taker: JOCL [compact it 441]]*

    Answer:
    - Total marbles in box = 10 Red + 10 Black = 20 marbles.
    - Number of ways to choose any 3 marbles from 20:
      C(20, 3) = (20 * 19 * 18) / (3 * 2 * 1) = 1140
    - Number of favorable ways to choose 3 black marbles from 10:
      C(10, 3) = (10 * 9 * 8) / (3 * 2 * 1) = 120

    - Probability:
      P(3 Black) = C(10, 3) / C(20, 3) = 120 / 1140 = 12 / 114 = 2 / 19 = 0.1053 (or 10.53%)

### Writing & Composition (3)

1. **Focus Witting: কৃত্রিম বুদ্ধিমত্তা (AI) দক্ষতা ও নৈতিকতা (বাংলা)** *[Senior Officer (IT) Date: 17 October 2015 Full Marks: 200 Time: 2 hours [bitbox it book 229]]*

   Answer:
   কৃত্রিম বুদ্ধিমত্তা (AI) একবিংশ শতাব্দীর চতুর্থ শিল্পবিপ্লবের চালিকাশক্তি। এটি ডেটা প্রক্রিয়াকরণ, অটোমেশন এবং প্যাটার্ন বিশ্লেষণের মাধ্যমে উৎপাদনশীলতা ও কর্মদক্ষতা অভাবনীয় হারে বৃদ্ধি করেছে। তবে AI এর সুবিধার পাশাপাশি ডেটা গোপনীয়তা, অ্যালগরিদমিক পক্ষপাত (bias) এবং কর্মসংস্থান হারানোর মতো নৈতিক চ্যালেঞ্জ তৈরি হয়েছে। দায়িত্বশীল AI ব্যবহারের জন্য আন্তর্জাতিক মানদণ্ড, ডেটা সুরক্ষা আইন এবং কঠোর নৈতিক নীতিমালা প্রণয়ন অপরিহার্য। দক্ষ মানবসম্পদ ও নীতিগত কাঠামোর সুষম সমন্বয়ই প্রযুক্তির নিরাপদ ও টেকসই বিকাশ নিশ্চিত করতে পারে।

2. **Children's addiction to smart mobile phones has become a concern in recent years. So write a letter to the editor of an English daily expressing your views on the responsible use of smart phones. (5 \times 1 = 5)** *[Bangladesh Public Service Commission Assistant Maintenance Engineer; Date: 09 February, 2024 Exam Taker: BPSC; Written [bitbox it book 329]]*

    Answer:
    To
    The Editor,
    The Daily Star, Dhaka.

    Subject: Growing concern over children's addiction to smartphones.

    Sir,
    Through your esteemed newspaper, I wish to voice concern over the alarming surge in smartphone addiction among children. Excessive screen time impairs cognitive growth, disrupts sleep cycles, causes eye strain, and restricts physical outdoor activities. While digital literacy is valuable, uncontrolled exposure to video games and social media hampers real-world social development.

    Parents must enforce strict screen-time limits, cultivate reading habits, and encourage outdoor sports. Simultaneously, academic institutions and media should promote responsible digital habits.

    Yours sincerely,
    A Concerned Citizen

3. **Letter your younger brother about the importance of vocational training.** *[Bankers' Selection Committee Secretariat Post: Assistant Programmer; Date: 15 Feb, 2024 Exam Taker: ANZA; Post: 35 [bitbox it book 357]]*

    Answer:
    Dhaka, Bangladesh
    Date: 15 February 2024

    Dear Brother,
    I hope you are doing well with your studies. Today I am writing to highlight the immense value of vocational and technical training in building a prosperous career.

    While traditional academic degrees provide theoretical knowledge, vocational training equips you with practical, industry-ready skills such as software development, electrical engineering, network administration, and graphic design. These specialized technical competencies lead to faster employment, self-reliance, and lucrative freelancing opportunities in the competitive modern job market.

    I encourage you to enroll in a practical vocational course alongside your regular education.

    With love and best wishes,
    Your elder brother

### Software Engineering & Programming Concepts (2)

1. **A banking application requires a 4-digit PIN fo. login. If a wrong PIN is entered, an error message should be displayed. Design a test case for this scenario and explain with examples. [সম্পূর্ণ প্রশ্ন সংগ্রহ করা সম্ভব হয়নি]** *[Senior Officer (IT) Date: 17 October 2015 Full Marks: 200 Time: 2 hours [bitbox it book 229]]*

   Answer:

   Test Case Design for 4-Digit PIN Authentication:

   | Test Case ID | Test Scenario | Input PIN | Expected Result | Pass/Fail Criteria |
   |---|---|---|---|---|
   | TC_PIN_01 | Valid PIN Entry | `1234` (Correct 4 digits) | Login successful; redirected to user dashboard | Pass |
   | TC_PIN_02 | Invalid PIN Value | `9999` (Incorrect 4 digits) | Error message: "Invalid PIN. Please try again." | Pass |
   | TC_PIN_03 | Short PIN Length | `123` (Only 3 digits) | Error message: "PIN must be exactly 4 digits." | Pass |
   | TC_PIN_04 | Long PIN Length | `12345` (5 digits) | Truncated to 4 digits or rejects input | Pass |
   | TC_PIN_05 | Non-Numeric Characters | `12A4` or `12#4` | Error message: "PIN must contain only numbers." | Pass |
   | TC_PIN_06 | Blank / Null Input | ` ` (Empty field) | Error message: "PIN is required." | Pass |
   | TC_PIN_07 | Account Lockout | 3 consecutive wrong attempts | Account locked: "Too many attempts. Account locked for 15 mins." | Pass |

2. **(c) What are the main components of flowchart? [5 marks]** *[Bangladesh Public Service Commission Assistant Maintenance Engineer; Date: 09 February, 2024 Exam Taker: BPSC; Written [bitbox it book 334]]*

    Answer: A flowchart is a graphical representation of an algorithm or stepwise process using standardized geometric symbols.

    Main Symbols and Components:
    - 1. Oval (Terminal): Represents the `Start` or `Stop` (End) of the program execution.
    - 2. Parallelogram (Input/Output): Represents data `Read` (input) or `Print`/Display (output) operations.
    - 3. Rectangle (Process): Represents computational calculations, arithmetic assignments, or data processing.
    - 4. Diamond (Decision): Represents a conditional branching statement (`True`/`False` or `Yes`/`No`).
    - 5. Flowlines (Arrows): Indicate the exact direction of the logical program flow.
    - 6. Circle (Connector): Connects overlapping or distant flow paths on the same page.

### Algorithms & Problem Solving (2)

1. **The cost of a stock on each day is given in an array, find the max profit that you can make by buying and selling in those days For example, if the given array is \{100, 180, 260, 310, 40, 535, 695\}, the maximum profit can be earned by buying on day 0, and selling on day 3. Again buy on day 4 and sell on day 6. If the given array of prices is sorted in decreasing order, then profit cannot be earned at all.** *[ICB - Standard Aptitude Test (SAT) Post: Assistant Programmer; Date: 01 January 2024 Exam taker: FBS, DU; Time: 1.00 Hours [bitbox it book 323]]*

    Answer:

    Problem Breakdown and Transactions:
    - Transaction 1: Buy on Day 0 (price = 100) and Sell on Day 3 (price = 310) -> Profit = 310 - 100 = 210.
    - Transaction 2: Buy on Day 4 (price = 40) and Sell on Day 6 (price = 695) -> Profit = 695 - 40 = 655.
    - Total Maximum Profit = 210 + 655 = 865.

    Algorithm (Greedy Approach):
    - Whenever the stock price increases from day i-1 to day i, we accumulate the profit (price[i] - price[i-1]).

    ```c
    #include <stdio.h>

    int maxProfit(int price[], int n) {
        int profit = 0;
        for (int i = 1; i < n; i++) {
            if (price[i] > price[i - 1])
                profit += (price[i] - price[i - 1]);
        }
        return profit;
    }

    int main(void) {
        int prices[] = {100, 180, 260, 310, 40, 535, 695};
        printf("Max Profit = %d\n", maxProfit(prices, 7)); // Output: 865
        return 0;
    }
    ```
    - Time Complexity: O(n), Space Complexity: O(1).

2. **You have 1Gb data, but your computer can handle 64 kb data at a time. No how can you sort them. Explain your answer and write the pseudocode of the sorting code.** *[National Skills Development Authority – NSDA Post: Programmer; Date: 10 March, 2024 Exam Taker: NSDA; Total:90 GK:60, T:30 [bitbox it book 376]]*

    Answer: When dataset size (1 GB) exceeds available RAM (64 KB), **External Merge Sort** is used. It operates in two phases:

    1. Sorting Phase:
    - Read 64 KB chunks into RAM, sort each chunk using an in-memory sorting algorithm (e.g., QuickSort), and save it as a temporary sorted run on disk (giving 1 GB / 64 KB = 16,384 sorted files).

    2. Merge Phase:
    - Perform a K-way merge using a Min-Heap (priority queue) by reading input buffers from sorted runs and streaming the minimum elements to the final output file.

    Pseudocode:
    ```text
    function ExternalMergeSort(inputFile, runSize = 64KB):
        // Phase 1: Create sorted runs
        runs = []
        while not EOF(inputFile):
            chunk = readBytes(inputFile, runSize)
            sortInMemory(chunk) // QuickSort
            runFile = createTempFile(chunk)
            runs.append(runFile)

        // Phase 2: K-Way Merge
        minHeap = createMinHeap()
        for each runFile in runs:
            minHeap.insert(readNext(runFile), runFile)

        while not minHeap.isEmpty():
            minVal, runFile = minHeap.popMin()
            writeToFinalOutput(minVal)
            if not EOF(runFile):
                minHeap.insert(readNext(runFile), runFile)
    ```

### Database Concepts (1)

1. **What is trigger, explain with example. Why trigger needed?** *[ICB Asset Management Company Ltd Assistant Programmer; Date: 01 January 2024 Exam taker: FBS, DU; Marks: Non:50 Tech:50 [bitbox it book 322]]*

    Answer: A Database Trigger is a stored procedural code block in DBMS that automatically executes (fires) in response to specific events (such as `INSERT`, `UPDATE`, or `DELETE`) on a designated table or view.

    Why Triggers are Needed:
    - Enforcing Complex Business Rules: Validating conditions beyond simple SQL constraints.
    - Automated Audit Logging: Tracking historical changes and tracking who modified records.
    - Data Synchronization: Automatically updating related tables (e.g., maintaining denormalized total columns).
    - Preventing Invalid Transactions: Aborting operations when business thresholds are violated.

    Example (Audit Log Trigger):
    ```sql
    CREATE TRIGGER trg_employee_audit
    AFTER UPDATE ON Employee
    FOR EACH ROW
    BEGIN
        INSERT INTO Employee_Audit (emp_id, old_salary, new_salary, change_date)
        VALUES (OLD.emp_id, OLD.salary, NEW.salary, NOW());
    END;
    ```

### General Knowledge & Trivia (1)

1. **ক) Deep Blue কী?** *[Bangladesh Public Service Commission Assistant Maintenance Engineer; Date: 09 February, 2024 Exam Taker: BPSC; Written [bitbox it book 331]]*
খ) Android কী? __(Bangladesh Public Service Commission Assistant Maintenance Engineer; Date: 09 February, 2024 Exam Taker: BPSC; Written) [bitbox it book 331]__

গ) Vitamin D এর ঘাটতি মানবদেহে কী ধরনের প্রভাব ফেলে? __(Bangladesh Public Service Commission Assistant Maintenance Engineer; Date: 09 February, 2024 Exam Taker: BPSC; Written) [bitbox it book 331]__

    Answer:
    - (a) Deep Blue: Deep Blue was an advanced chess-playing supercomputer developed by IBM. In May 1997, it made history by becoming the first computer system to defeat a reigning world chess champion, Garry Kasparov, in a six-game match under tournament conditions.
    - (b) Android: Android is a Linux kernel-based, open-source operating system primarily designed for touchscreen mobile devices such as smartphones and tablets, developed by the Open Handset Alliance and commercially sponsored by Google.
    - (c) Effects of Vitamin D Deficiency: Vitamin D deficiency impairs calcium absorption, leading to Rickets in children (soft, weak, and deformed bones) and Osteomalacia / Osteoporosis in adults (bone pain, reduced bone density, and higher fracture risk), alongside weakened immune defense.

### Digital Communication & Modulation (1)

1. **Draw bit error rate curve and comparison between BER and SNR and QPSK with explained.** *[North-West Power Generation Company Limited Assistant Manager (ICT); Date: 24 Feburary, 2024 Exam taker: BUET; GK:60, Written:40 [bitbox it book 373-374]]*

    Answer: Bit Error Rate (BER) represents the ratio of errored bits received to total bits transmitted: BER = (Number of Error Bits) / (Total Bits).

    BER vs SNR (Signal-to-Noise Ratio, Eb/N0):
    - As SNR increases, signal clarity improves over background noise, causing the Bit Error Rate (BER) to decrease exponentially (waterfall curve).

    ```
    BER (log scale)
    10^0  |\
    10^-2 | \
    10^-4 |  \    QPSK Waterfall Curve
    10^-6 |   \
          +------------------------- SNR (Eb/N0 in dB)
    ```

    QPSK (Quadrature Phase Shift Keying) Characteristics:
    - Transmits 2 bits per symbol across 4 distinct carrier phases (45 deg, 135 deg, 225 deg, 315 deg).
    - Theoretical BER formula: `Pb = Q(sqrt(2*Eb/N0))`.
    - Offers double the bandwidth efficiency of BPSK while maintaining the exact same bit error rate performance for a given Eb/N0.

## Artificial Intelligence & Expert Systems (8)

1. **What is Artificial Intelligence?** *[Mongla Port Authority Assistant Programmer 2023 compact it 573 (ET: N/A)]*

Answer: Artificial Intelligence (AI) is the technology that lets machines perform tasks which normally need human intelligence — learning, reasoning, understanding language and making decisions.

   How an AI system works
   - Data collection — a large dataset of images, text or sensor readings is gathered.
   - Processing and learning — algorithms find patterns inside that data.
   - Model training — the system adjusts its internal settings to improve its predictions.
   - Decision making — the learned pattern is applied to a new, unseen situation.
   - Feedback — results are checked and the model is refined.

   Types by capability
   - Narrow AI (Weak AI) — does one fixed task, such as Siri, Alexa or a Netflix recommender. All AI in use today is of this kind.
   - General AI (Strong AI) — could do any intellectual task a human can. Still theoretical.
   - Super AI — would exceed human ability in every field. Hypothetical.

   Types by functionality
   - Reactive machines, Limited memory, Theory of mind, Self-aware AI.

   - Main branches: machine learning, natural language processing (NLP), computer vision, robotics, expert systems, generative AI.
   - Applications: healthcare diagnosis, bank fraud detection, retail recommendation, chatbots, predictive maintenance in factories.

2. **An artificial intelligence is an agent is an entity that continuously revious its enviornment.....** *[BPDB Assistant Engineer (CSE) 24.02.2023 compact it 449 (ET: BUET)]*

Answer: The question is `incomplete` — the sentence was cut off in the paper. It is the standard definition of an `intelligent agent` (Russell & Norvig), given below with a short explanation.

   The complete definition
   ```
      "An intelligent agent is an entity that continuously PERCEIVES its
       environment through SENSORS and ACTS upon that environment through
       ACTUATORS, so as to achieve its goal."
   ```

   Structure of an agent
   ```mermaid
   flowchart LR
       E[ENVIRONMENT] -->|percepts| S[Sensors]
       S --> A[Agent function<br/>decides what to do]
       A --> AC[Actuators]
       AC -->|actions| E
   ```
   - PERCEPT SEQUENCE — everything perceived so far; AGENT FUNCTION — maps it to an action; ACTUATOR — how the agent acts on the environment.

   PEAS (used to specify any agent): **P**erformance measure, **E**nvironment, **A**ctuators, **S**ensors.
   ```
      Self-driving taxi :
         P: safety, speed, legality, comfort   E: roads, traffic, weather
         A: steering, brake, accelerator       S: camera, LIDAR, GPS
   ```

   Types of agent (increasing capability)
   ```
      1. Simple reflex     - acts on current percept only (condition-action rule)
      2. Model-based       - keeps internal state of the unseen world
      3. Goal-based        - also holds a goal; needs search/planning
      4. Utility-based     - has a utility function to rank competing goals
      5. Learning agent    - improves via learning + performance + critic + problem generator
   ```

   Environment properties: fully/partially observable, deterministic/stochastic, episodic/sequential, static/dynamic, discrete/continuous, single/multi-agent.

   **Rationality**: a rational agent picks, for every percept sequence, the action expected to maximise its performance measure given what it knows — rational is not the same as omniscient.

   Examples: `thermostat` (simple reflex), `robot vacuum` (model-based), `chess program` (goal-based), `route planner` (utility-based), `spam filter` (learning agent).

3. **Write PEAS for (a) Auto taxi (b) Automatic clinical test.** *[BIWTA Assistant Engineer (CSE) 24.02.2023 compact it 457 (ET: BUET)]*

Answer: PEAS is the standard way to describe the task environment of a rational agent. It stands for Performance measure, Environment, Actuators and Sensors — set these four and the agent's job is fully specified.

   | PEAS | (a) Auto taxi | (b) Automatic clinical test |
   |---|---|---|
   | Performance measure | Safe, fast, legal and comfortable trip; maximise profit | Healthy patient, correct diagnosis, minimum cost, no lawsuits |
   | Environment | Roads, other traffic, pedestrians, customers, weather | Patient, hospital, staff, lab samples |
   | Actuators | Steering, accelerator, brake, gear, signal, horn, display | Screen display of questions, tests, diagnoses, treatments, referrals |
   | Sensors | Camera, sonar/LIDAR, speedometer, GPS, odometer, engine sensor, keyboard | Entry of symptoms, lab findings, patient's answers, test analyser readings |

   - Performance measure defines what "success" means, so it is fixed before anything else.
   - Environment is the world the agent operates in — for the taxi it is partially observable, stochastic and continuous.
   - Actuators are how the agent acts; sensors are how it perceives.

4. **Intelligence can not be measured only by intelligence test because it is related to other subjects. (True or False)** *[BCC Assistant Programmer 11.11.2023 compact it 545 (ET: N/A)]*

Answer: True.

   - An IQ test measures only a few abilities — logic, pattern recognition and memory. Intelligence also includes creativity, emotional intelligence, language skill and practical problem solving, so a single test cannot capture all of it.

5. **Machine learning is a subset of cloud computing that can be built AI-Based. (True or False).** *[BCC Assistant Programmer 11.11.2023 compact it 545 (ET: N/A)], [BCC Assistant Programmer 11.11.2023 compact it 548 (ET: N/A)]*

Answer: False.

   - Machine learning is a subset of Artificial Intelligence, not of cloud computing.
   - The correct nesting is `AI ⊃ Machine Learning ⊃ Deep Learning`.
   - Cloud computing is only a delivery platform. It supplies the GPUs and storage used to train and serve ML models, but ML does not sit inside it.

6. **What is the father of AI?** *[BARC Data Entry Officer 10.09.2022 compact it 703 (ET: N/A)]*

Answer: John McCarthy is known as the Father of Artificial Intelligence.

   - He coined the term "Artificial Intelligence" in the 1955 proposal for the Dartmouth Summer Research Project, held in 1956 — the event that founded AI as a field.
   - He also created the LISP programming language (1958), which became the standard language of AI research for decades.

7. **(i) ‘Knowledge’ কী? Human Knowledge কে Computer এ প্রকাশ করার একটি flow diagram দেখান।** *[BPSC Assistant Network Engineer 2020 compact it 952 (ET: N/A)]*

Answer: Knowledge is processed information along with the rules and relations that let a system reason and take a decision. Data is raw, information is data with meaning, and knowledge is information a system can actually act upon.

   Types of knowledge
   - Declarative — facts, "what is true" (Dhaka is the capital of Bangladesh).
   - Procedural — "how to do" a task (the steps of a sorting algorithm).
   - Meta knowledge — knowledge about knowledge, such as which rule to apply first.
   - Heuristic — rule of thumb built from an expert's experience.
   - Structural — how concepts relate to each other (a car is a vehicle).

   Storing human knowledge in a machine is called knowledge representation. The four standard techniques are logical representation (predicate logic), semantic networks (nodes and arcs), frames (slots and values) and production rules (IF-THEN).

   ```mermaid
   flowchart TD
       A[Human Expert Knowledge] --> B[Knowledge Acquisition]
       B --> C[Knowledge Representation<br/>logic, semantic net, frame, rules]
       C --> D[(Knowledge Base)]
       D --> E[Inference Engine]
       U[User Query] --> E
       E --> F[Decision / Answer]
   ```

   - Knowledge acquisition collects facts and rules from the expert or from documents.
   - Knowledge representation converts them into a machine-readable form.
   - The knowledge base stores them, and the inference engine applies the rules to a user query to produce the answer.

8. **Who is Largely credited for breaking the German Enigma codes that provided a foundation for artificial intelligence?** *[Sadharan Bima Corporation Programmer/ AP/AME 2020 compact it 1002 (ET: DU)]*

Answer: Alan Turing.

   - He led the team at Bletchley Park that broke the German Enigma cipher during World War II, building the electro-mechanical machine called the Bombe.
   - His Turing machine model and the Turing Test (1950) became a foundation of computer science and AI. He is called the Father of Computer Science, while John McCarthy is called the Father of AI.

## Deep Learning & Neural Networks (ANN, CNN, RNN) (8)

1. **(c) What is activation function in Deep Neural Network? What is the usability of this?** *[BPSC (Ministry of Power, Energy & Mineral Resources) Assistant Director (ICT) (CS/CSE) 29.05.2025 compact it 1353 (ET: N/A)]*

Answer: An activation function is applied to the weighted sum inside a neuron and decides the neuron's output. Its job is to introduce non-linearity so that the network can learn complex patterns.

   - For one neuron: `output = f(w₁x₁ + w₂x₂ + ... + b)`, where `f` is the activation function.

   Usability
   - Adds non-linearity. Without it, a network of any depth collapses into a single linear equation, and real-world data is rarely linearly separable.
   - Lets the network form curved decision boundaries instead of only straight ones.
   - Keeps outputs in a usable range, so values do not blow up layer after layer.
   - Must be differentiable, because backpropagation needs its derivative to update weights.

   Common activation functions

   | Function | Formula | Output range | Used in |
   |---|---|---|---|
   | Sigmoid | `σ(x) = 1/(1 + e⁻ˣ)` | (0, 1) | Binary classification output |
   | Tanh | `f(x) = 2/(1 + e⁻²ˣ) − 1` | (−1, +1) | Hidden layers, zero-centred |
   | ReLU | `f(x) = max(0, x)` | [0, ∞) | Hidden layers, the default |
   | Leaky ReLU | `f(x) = x if x>0, else αx` | (−∞, ∞) | Fixes the dying ReLU problem |
   | Softmax | Converts scores to probabilities summing to 1 | (0, 1) | Multi-class output |

   - ReLU trains faster because it avoids the vanishing gradient problem, while sigmoid and tanh slow down convergence in deep networks.
   - Dying ReLU means a neuron gets stuck outputting zero forever; Leaky ReLU solves it by allowing a small negative slope.

2. **What does the axon of neural network do?** *[BCC Assistant Programmer 11.11.2023 compact it 546 (ET: N/A)]*

Answer: The axon is the output line of a neuron. It carries the signal produced by the cell body away to other neurons.

   - A biological neuron has three parts: dendrites receive incoming impulses, the soma (cell body) sums them, and the axon transmits the result onward.
   - The junction where an axon meets the next dendrite is called a synapse.

   Mapping to an artificial neural network

   | Biological part | Artificial equivalent |
   |---|---|
   | Dendrite | Input connection |
   | Soma (cell body) | Summation function `Σ(wᵢxᵢ) + b` |
   | Axon | Output connection carrying the activation value |
   | Synapse strength | Weight `w` |
   | Firing threshold | Bias `b` and the activation function |

   - So in an ANN, the axon corresponds to the output link that passes a neuron's activation value, multiplied by the connection weight, to the neurons of the next layer.

3. **Write difference between machine learning and deep learning.** *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 compact it 681 (ET: N/A)]*

Answer: Deep learning is a subset of machine learning that uses multi-layer neural networks instead of statistical algorithms.

   | Point | Machine Learning | Deep Learning |
   |---|---|---|
   | Core method | Statistical algorithms (SVM, decision tree, KNN) | Artificial neural networks with many layers |
   | Feature extraction | Manual — a human selects the features | Automatic — the network learns them |
   | Data needed | Small to medium dataset | Very large dataset |
   | Hardware | CPU is enough | GPU or TPU required |
   | Training time | Short, minutes to hours | Long, hours to days |
   | Task suitability | Simple, structured, low-label tasks | Complex image, speech and text tasks |
   | Interpretability | Easy to explain the result | Black box |
   | Example | Loan default prediction, spam filter | Face recognition, machine translation |

4. **What is Deep learning?** *[BARC Data Entry Officer 10.09.2022 compact it 703 (ET: N/A)]*

Answer: Deep learning is a branch of machine learning that mimics the neural network of the human brain. It uses networks with many hidden layers to discover patterns directly from large amounts of unstructured data, without being told which features to look at.

   - "Deep" refers to the number of hidden layers stacked between input and output.
   - Each layer learns a higher-level feature — early layers find edges, middle layers find shapes, later layers find whole objects.
   - Feature extraction is automatic, so no manual feature engineering is needed.

   Main types
   - CNN — convolutional networks for images, detecting spatial patterns.
   - RNN — recurrent networks for sequential data such as time series and text.
   - LSTM and GRU — improved RNNs that solve the vanishing gradient problem.
   - GAN — a generator and a discriminator competing to create synthetic data.
   - Transformer — uses self-attention, the base of modern NLP and LLMs.

   - Applications: computer vision, speech to text, machine translation, medical imaging, self-driving cars, recommendation systems.
   - Requirements: very large datasets and GPU/TPU computing power.

5. **What is Artificial Neural Network (ANN)? Difference between deep learning technique and Traditional machine learning technique.** *[RAKUB Maintenance Engineer (PO) 05.10.2021 compact it 856 (ET: N/A)]*

Answer: An Artificial Neural Network (ANN) is a computing model built from layers of connected nodes called neurons, designed after the way the human brain processes signals.

   - Structure: input layer → one or more hidden layers → output layer.
   - Every connection carries a weight. A neuron computes `Σ(wᵢxᵢ) + b`, applies an activation function, and passes the result forward.
   - It learns by backpropagation — compare the output with the correct answer, then adjust weights by gradient descent to reduce the error.

   Deep learning vs traditional machine learning

   | Point | Traditional ML | Deep Learning |
   |---|---|---|
   | Features | Selected by a human expert | Learned by the model itself |
   | Data size | Good results on limited data | Needs a very large dataset |
   | Model depth | Shallow — none or one hidden layer | Many hidden layers |
   | Compute | CPU is enough | GPU or TPU needed |
   | Explainability | Result can be traced | Hard to explain |
   | Example | Logistic regression for credit scoring | CNN for X-ray image diagnosis |

6. **Write LSTM gates name in AI.** *[JGTDSL Assistant Engineer (CSE) 08.10.2021 compact it 858 (ET: N/A)]*

Answer: LSTM (Long Short-Term Memory) has three gates.

   - Forget gate — looks at the previous state and the new input and decides which parts of the old cell state are no longer relevant. Output near 0 means forget, near 1 means keep.
   - Input gate — acts as a filter on the new candidate memory, deciding which parts of the new information are worth storing in the cell state.
   - Output gate — decides which parts of the cell state to expose as the hidden state for the next time step. Not everything stored is needed right away.

   - All three use a sigmoid layer, which gives a value between 0 (block fully) and 1 (pass fully).
   - Together these gates let LSTM keep information across long sequences and solve the vanishing gradient problem of a plain RNN.
   - A GRU is a simpler variant with only two gates — reset and update.

7. **Draw the single layer of ANN.** *[NWPGCL Assistant Engineer (IT) 03.12.2021 compact it 880 (ET: BUET)]*

Answer: A single layer ANN, called a perceptron, is a feed-forward network with only an input layer and an output layer — no hidden layer.

   ```mermaid
   flowchart LR
       X1[Input x1] -->|w1| S((Sum + bias))
       X2[Input x2] -->|w2| S
       X3[Input x3] -->|w3| S
       S --> A[Activation f]
       A --> Y[Output y]
   ```

   - Each input `x` is multiplied by its weight `w`, and the products are added along with a bias `b`.
   - Net input: `net = w₁x₁ + w₂x₂ + w₃x₃ + b`
   - Output: `y = f(net)`, where `f` is a threshold (step) or sigmoid activation function.
   - Weights are the parameters adjusted during training; the bias plays the role of the firing threshold.
   - A single layer can separate only linearly separable data with a binary target, so it cannot solve the XOR problem. That needs a hidden layer.

8. **What is artificial Neural Network (ANN)? Based on ANN, describe input & hidden layer, weight and activation function.** *[ICT Ministry Assistant Programmer 2017 compact it 1237-1238 (ET: N/A)]*

Answer: An Artificial Neural Network is a model made of layers of connected neurons that learns a mapping from input to output by adjusting the weights on its connections.

   ```mermaid
   flowchart LR
       I1[Input layer] --> H1[Hidden layer 1]
       H1 --> H2[Hidden layer 2]
       H2 --> O[Output layer]
   ```

   (a) Input layer
   - Receives the raw features and passes them into the network. It does no calculation of its own.
   - Number of nodes equals the number of input features — for a 28×28 image, 784 nodes.

   (b) Hidden layer
   - Sits between input and output and performs the actual transformation through non-linear functions.
   - Each hidden neuron takes a weighted sum of the previous layer, applies an activation function and passes it on.
   - More hidden layers let the network learn more complex representations; a network with many of them is called deep.

   (c) Weight
   - A number on each connection showing how important that input is, the artificial equivalent of synapse strength.
   - Net input of a neuron: `net = Σ(wᵢ × xᵢ) + b`, where `b` is the bias.
   - Training means adjusting these weights by backpropagation and gradient descent until the error is small.

   (d) Activation function
   - Decides the neuron's output from its net input and adds non-linearity.
   - ReLU is used in hidden layers, sigmoid for binary output, softmax for multi-class output.
   - Without it, stacking layers would be pointless — the whole network would still behave like one linear equation.

## Machine Learning Paradigms (Supervised vs Unsupervised) (6)

1. **(a) Describe the following terms:** *[BPSC (Ministry of Power, Energy & Mineral Resources) Assistant Director (ICT) (CS/CSE) 29.05.2025 compact it 1353 (ET: N/A)]*
 * **(i) Supervised learning**
 * **(ii) Unsupervised learning**
 * **(iii) Reinforcement learning**

* **(i) Supervised learning**
 * **(ii) Unsupervised learning**
 * **(iii) Reinforcement learning**

   Answer:

   (i) Supervised learning
   - The model is trained on a labelled dataset — every input already carries its correct output.
   - It learns the mapping `input → output` and then predicts the label for new, unseen data.
   - Two sub-types: classification (output is a category, such as spam / not spam) and regression (output is a number, such as house price).
   - Algorithms: logistic regression, linear regression, decision tree, random forest, KNN, Naive Bayes, SVM.
   - Drawback: labelling large data is expensive and slow.

   (ii) Unsupervised learning
   - The data has no labels. The model discovers hidden structure on its own.
   - Three sub-types: clustering (K-Means, DBSCAN), association rule learning (Apriori, FP-Growth) and dimensionality reduction (PCA, ICA).
   - Advantage: no labelling cost, and it finds patterns nobody thought to look for.
   - Drawback: results are hard to evaluate objectively, since there is no correct answer to compare with.
   - Example: grouping bank customers into segments by spending behaviour.

   (iii) Reinforcement learning
   - An agent learns a sequence of decisions by trial and error, receiving a reward or a penalty after each action.
   - There is no labelled dataset; the agent generates its own experience by interacting with an environment.
   - Two forms: positive reinforcement (reward good behaviour) and negative reinforcement (remove a bad outcome).
   - Algorithms: Q-learning, SARSA, Deep Q-Network.
   - Example: game playing, robot walking, self-driving car decisions.

2. **a) Define the term "Data Mining". Explain supervised and unsupervised classification with suitable example.** *[BPSC (Ministry of Food) Network/Website Manager (ICT) 21.05.2025 compact it 1345 (ET: N/A)]*

Answer: Data mining is the process of discovering useful patterns, rules and relationships hidden inside a large dataset so that the result can support a business decision. It is often used as a synonym for KDD (Knowledge Discovery from Data), although strictly it is one step of the KDD process.

   KDD process steps
   - Selection — pick the relevant subset of data.
   - Pre-processing — clean it, handle missing values and remove noise.
   - Transformation — normalise and convert it into a suitable format.
   - Data mining — apply the actual technique to extract patterns.
   - Interpretation and evaluation — judge the patterns and turn them into knowledge.

   Supervised classification
   - Training data is labelled — each record already carries its class.
   - The model learns the relationship that defines each class, then labels new records.
   - Example: a bank has old loan records marked "defaulter" and "non-defaulter". A decision tree is trained on them and then predicts whether a new applicant will default.

   Unsupervised classification (clustering)
   - Data has no class labels. The algorithm groups records by similarity between the items themselves.
   - The analyst inspects the groups afterwards and decides what each one means.
   - Example: K-Means groups bank customers into three clusters by balance and transaction count, and the bank later names them high, medium and low value customers.

3. **Briefly explain supervised learning, unsupervised learning & reinforcement learning.** *[BPSC (Ministry of Food) Network/Website Manager (CSE) 21.05.2025 compact it 1341 (ET: N/A)]*

Answer:

   - Supervised learning — learns from labelled data where both input and correct output are given. The model learns to predict the output for new input. Used for classification and regression. Example: predicting whether an email is spam.
   - Unsupervised learning — learns from unlabelled data and finds hidden groups or patterns by itself. Used for clustering, association and dimensionality reduction. Example: grouping customers by buying habit.
   - Reinforcement learning — an agent learns by doing. Each action returns a reward or a penalty, and the agent changes its policy to collect the most reward over time. Example: a robot learning to walk, or a program learning to play chess.

   | Type | Data needed | Feedback | Goal |
   |---|---|---|---|
   | Supervised | Labelled | Correct answer given | Predict the output |
   | Unsupervised | Unlabelled | None | Find hidden structure |
   | Reinforcement | Interaction with environment | Reward or penalty | Learn the best actions |

   - A fourth type, semi-supervised learning, mixes a small labelled set with a large unlabelled one, and is used when labelling is costly.

4. **(b) What is the difference between supervised and unsupervised learning? Explain with examples.** *[BPSC (Security Services Division) Assistant Programmer 13.12.2021 compact it 887 (ET: N/A)], [SGFL Assistant General Engineer 2021 compact it 936 (ET: BUET)], [DPDC Junior Assistant Manager (JAM) 27.06.2025 compact it 1440 (ET: BUET)]*

Answer:

   | Point | Supervised learning | Unsupervised learning |
   |---|---|---|
   | Input data | Labelled — correct output is given | Unlabelled — no output given |
   | Goal | Predict the output for new data | Find hidden structure in the data |
   | Sub-types | Classification, regression | Clustering, association, dimensionality reduction |
   | Algorithms | Decision tree, SVM, KNN, linear regression | K-Means, DBSCAN, PCA, Apriori |
   | Accuracy check | Easy — compare prediction with the true label | Hard — there is no true label to compare with |
   | Human effort | High, labelling costs time and money | Low, raw data is used directly |
   | Data volume | Usually high | Medium |

   Examples
   - Supervised: a dataset of 10,000 emails already marked spam or not spam. The model learns from them and classifies a new email. Accuracy can be measured directly.
   - Unsupervised: the same 10,000 emails with no labels. K-Means splits them into groups of similar wording, and a human decides afterwards what each group represents.

5. **Given some features of diabetic patient dataset with some labeled data. From this it can be predict whether this patient is diabetic or not. Is this supervised learning or unsupervised learning problem. Explain in one sentence.** *[Bangladesh Submarine Cables PLC (BSCPLC) Assistant Manager (Engineering) 13.12.2024 compact it 433 (ET: BUET)]*

Answer: It is a supervised learning problem — the dataset already carries the correct label (diabetic / not diabetic), so the model learns from those labelled examples to predict the class of a new patient.

   - More precisely it is binary classification, because the output has only two possible classes.
   - Suitable algorithms: logistic regression, decision tree, random forest, SVM, KNN.

6. **What do you mean by machine learning? Name three machine learning application in our daily life?** *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 compact it 680 (ET: N/A)]*

Answer: Machine learning is a branch of Artificial Intelligence in which a computer learns patterns from data and improves its performance with experience, instead of being programmed with a fixed rule for every case.

   - The algorithm is given training data, it builds a model from that data, and the model then makes predictions on new data.
   - Main types: supervised, unsupervised and reinforcement learning.

   Three daily-life applications
   - Email spam filtering — Gmail classifies an incoming mail as spam or inbox using a trained classifier.
   - Product and video recommendation — Daraz, YouTube and Netflix suggest items learned from past behaviour.
   - Bank fraud detection — a card transaction that does not match the customer's usual pattern is flagged and blocked in real time.

## Model Evaluation & Datasets (6)

1. **Write down the Role of Validation set in ML.** *[National Legal Aid Services Organization Assistant Maintenance Engineer 18.10.2025 compact it 1448 (ET: N/A)]*

Answer: The validation set is the part of the data kept aside to tune the model and to judge its performance on data it did not train on — all before the final test.

   - Hyperparameter tuning — choose the learning rate, number of layers, tree depth, value of K, and so on.
   - Model selection — compare several trained models and keep the one that scores best on validation.
   - Detects overfitting — if training accuracy keeps rising while validation accuracy falls, the model is memorising the training data.
   - Early stopping — training is halted at the epoch where validation error is lowest.
   - Keeps the test set untouched, so the final test score stays an honest estimate of real-world performance.

   - Usual split: 70% train, 15% validation, 15% test.
   - When data is small, k-fold cross-validation is used instead. The training data is split into `k` groups, and each group takes a turn as the validation set, so every record is used for both training and validation without overlap.

2. **(b) Given following values:** *[BPSC (Ministry of Power, Energy & Mineral Resources) Assistant Director (ICT) (CS/CSE) 29.05.2025 compact it 1353 (ET: N/A)]*
 * **True Positive \text{(TP)} = 560**
 * **True Negative \text{(TN)} = 330**
 * **False Positive \text{(FP)} = 60**
 * **False Negative \text{(FN)} = 50**
**Calculate the following: (i) Accuracy (ii) Precision (iii) Recall (iv) F1 Score**

* **True Positive \text{(TP)} = 560**
 * **True Negative \text{(TN)} = 330**
 * **False Positive \text{(FP)} = 60**
 * **False Negative \text{(FN)} = 50**
**Calculate the following: (i) Accuracy (ii) Precision (iii) Recall (iv) F1 Score**

   Answer:

   Given: TP = 560, TN = 330, FP = 60, FN = 50
   Total samples = 560 + 330 + 60 + 50 = 1000

   (i) Accuracy
   - Formula: `Accuracy = (TP + TN) / (TP + TN + FP + FN)`
   - `= (560 + 330) / 1000 = 890 / 1000 = 0.89`
   - Accuracy = 0.89 = 89%

   (ii) Precision
   - Formula: `Precision = TP / (TP + FP)`
   - `= 560 / (560 + 60) = 560 / 620 = 0.9032`
   - Precision = 0.9032 = 90.32%

   (iii) Recall
   - Formula: `Recall = TP / (TP + FN)`
   - `= 560 / (560 + 50) = 560 / 610 = 0.9180`
   - Recall = 0.9180 = 91.80%

   (iv) F1 Score
   - Formula: `F1 = 2 × (Precision × Recall) / (Precision + Recall)`
   - `= 2 × (0.9032 × 0.9180) / (0.9032 + 0.9180)`
   - `= 2 × 0.8292 / 1.8212 = 1.6584 / 1.8212 = 0.9106`
   - F1 Score = 0.9106 = 91.06%

   Final answer
   - Accuracy = 89%, Precision = 90.32%, Recall = 91.80%, F1 Score = 91.06%
   - Here FP is a Type I error (false alarm) and FN is a Type II error (missed case). Specificity could also be found as `TN / (TN + FP) = 330 / 390 = 0.846`.

3. **b) How can we validate and check reliability of a machine learning model?** *[BPSC (Ministry of Food) Network/Website Manager (ICT) 21.05.2025 compact it 1345 (ET: N/A)]*

Answer: A model is validated by testing it on data it has never seen, and by checking that the score stays stable across different splits of that data.

   (a) Data splitting
   - Hold-out method — split into train, validation and test sets, roughly 70:15:15.
   - K-fold cross-validation — divide the data into `k` parts, train on `k−1` and test on the remaining one, repeat `k` times and average the score. This removes the luck of a single split and is preferred on small datasets.
   - Stratified k-fold — keeps the class ratio the same in every fold, needed for imbalanced data.

   (b) Evaluation metrics
   - Classification: accuracy, precision, recall, F1 score, specificity, confusion matrix, ROC-AUC.
   - Regression: MAE, MSE, RMSE, R-squared.
   - On imbalanced data, accuracy is misleading — a model that always predicts the majority class can look accurate while catching none of the minority cases. Use precision, recall and F1 there.

   (c) Reliability checks
   - Compare training and validation error. A wide gap means overfitting; both high means underfitting.
   - Plot a learning curve to see whether adding more data would help.
   - Test on a fresh dataset from a different time period to confirm the model still holds.
   - Watch for data leakage, where test information reaches the training set and inflates the score.
   - After deployment, monitor for data drift and retrain when accuracy falls.

4. **You are a designing a machine learning model for a binary classification problem. The model has three features: f1, f2, f3. Derive the objective and loss function for this problem.** *[BDCCL Assistant Manager (Cloud) 14.10.2022 compact it 746 (ET: N/A)]*

Answer: For binary classification with three features, the standard model is logistic regression.

   Step 1 - linear combination of the features
   - `z = w₁·f₁ + w₂·f₂ + w₃·f₃ + b`
   - `w₁, w₂, w₃` are the weights and `b` is the bias.

   Step 2 - map z to a probability with the sigmoid function
   - `ŷ = σ(z) = 1 / (1 + e⁻ᶻ)`
   - `ŷ` is the predicted probability of class 1. Predict 1 if `ŷ ≥ 0.5`, else 0.

   Step 3 - why squared error is not used
   - Mean squared error works for regression, but with the sigmoid it produces a non-convex curve with many local minima, so gradient descent can get stuck.
   - Log loss gives a convex surface, so gradient descent reliably reaches the global minimum.

   Step 4 - loss function for one sample (binary cross-entropy / log loss)
   - If `y = 1`: `Loss = −log(ŷ)`
   - If `y = 0`: `Loss = −log(1 − ŷ)`
   - Combined into one line: `L(y, ŷ) = −[ y·log(ŷ) + (1 − y)·log(1 − ŷ) ]`
   - A confident wrong prediction is punished heavily, because `−log` of a small number is large.

   Step 5 - cost function over all m samples
   - `J(w, b) = −(1/m) · Σ [ yᵢ·log(ŷᵢ) + (1 − yᵢ)·log(1 − ŷᵢ) ]`, for `i = 1` to `m`

   Step 6 - the objective
   - Objective: find the weights and bias that minimise the cost.
   - `min J(w, b)` over `w₁, w₂, w₃, b`
   - With L2 regularization: `J(w, b) + (λ / 2m) · Σ wⱼ²`, which keeps the weights small and reduces overfitting.

   Step 7 - how the minimum is reached
   - Gradient descent updates each weight: `wⱼ := wⱼ − α · ∂J/∂wⱼ`
   - The gradient simplifies to `∂J/∂wⱼ = (1/m) · Σ (ŷᵢ − yᵢ)·fⱼᵢ`, where `α` is the learning rate.

5. **Write down the difference between test set and validation set.** *[Microcredit Regulatory Authority Assistant Maintenance Engineer 2020 compact it 1033 (ET: BUET)]*

Answer:

   | Point | Validation set | Test set |
   |---|---|---|
   | Purpose | Tune hyperparameters and compare models | Give the final, unbiased performance score |
   | When used | Repeatedly, during training | Once only, after training is finished |
   | Effect on model | Indirect — its result decides the settings we pick | None — the model is never changed from it |
   | Seen by developer | Yes, many times | Kept untouched until the very end |
   | Risk | Repeated use can overfit the model to this set | Stays a fair estimate as long as it is used once |
   | Typical share | About 15% of the data | About 15% of the data |

   - Both sets are held out of training, but they answer different questions. Validation asks "which settings are best?", test asks "how good is the finished model on data nobody tuned against?".
   - Cross-validation scores tend to be slightly optimistic, which is exactly why a separate untouched test set is still needed at the end.


6. **An engineering model is deployed to identify critical network hardware failures. Explain why an administrator must optimize for recall instead of precision if the business penalty for a missed failure is catastrophic.** *[RAKUB Assistant Network Engineer 05-06-2026]*

   Answer: An administrator must optimize for recall because recall measures the proportion of actual hardware failures correctly identified, minimizing False Negatives where a critical failure is missed.

   - Definition of Metrics:
     Recall = TP / (TP + FN). Measures ability to catch all true failure events.
     Precision = TP / (TP + FP). Measures how many predicted failures are actually true.
   - Cost of False Negative (FN):
     A False Negative means a critical hardware failure goes undetected, leading to severe network outage, business downtime, data loss, and catastrophic financial penalties.
   - Cost of False Positive (FP):
     A False Positive means a healthy device is flagged as failing, leading only to a routine inspection or redundant hardware check by network engineers, which carries negligible cost.
   - Conclusion:
     Because missing a failure (FN) is catastrophic while an extra check (FP) is harmless, the system must maximize Recall to ensure FN approaches zero.

## Generative AI & Explainable AI (XAI) (5)

1. **Imagine a government agency is developing an AI-based citizen service chatbot that can automatically generate responses, summarize documents, and provide policy information to citizens. Explain how Generative AI can be used to power such a system, and how Explainable AI (XAI) techniques can ensure that its responses are transparent, reliable, and accountable.** *[Combined Bank Senior Officer (IT) 17.10.2025 compact it 1428 (ET: E-Zone)]*

Answer:

   (a) How Generative AI powers the chatbot
   - A Large Language Model built on the Transformer architecture can write a fresh reply for each citizen question instead of picking from fixed templates.
   - Response generation — the model understands the query in Bangla or English and answers in natural language.
   - Document summarization — long circulars, gazettes and policy papers are compressed into short readable points.
   - RAG (Retrieval Augmented Generation) — before answering, the system searches the agency's own approved documents and feeds them to the model, so the answer stays inside official policy and hallucination drops sharply.
   - Fine-tuning on past citizen queries teaches the model the right tone and local terminology.
   - Multi-turn memory lets a citizen ask follow-up questions in the same conversation.

   (b) How XAI keeps it transparent and accountable
   - XAI is the set of techniques that make a model's decision understandable to a human, answering the black-box problem.
   - Its three pillars are transparency (show what influenced the output), interpretability (present it in a form a person can use) and accountability (leave a trail for regulatory and ethical review).
   - Source citation — every answer names the circular or clause it came from, so the citizen can verify it.
   - LIME explains a single answer by approximating the model locally; SHAP uses Shapley values from game theory to score how much each input contributed.
   - Attention visualisation shows which words of the query the model weighted most.
   - Confidence score — a low-confidence answer is routed to a human officer instead of being sent out.
   - Audit log — query, retrieved documents, generated answer and model version are stored for later review.
   - Bias and fairness testing before release, plus a feedback button so wrong answers get reported and corrected.

2. **b) Briefly discuss "Generative Artificial Intelligence (GAI)" & "Large Language Models (LLMs)".** *[BPSC (Ministry of Food) Network/Website Manager (ICT) 21.05.2025 compact it 1346 (ET: N/A)]*

Answer:

   Generative AI (GAI)
   - AI that creates original content — text, image, audio, video or code — in response to a user's prompt, rather than only classifying or predicting.
   - It learns the pattern and distribution of its training data, then produces new samples that follow the same distribution.
   - Main model families:
   - GAN — a generator and a discriminator compete; the generator makes fakes, the discriminator detects them. Gives sharp images but training can be unstable.
   - VAE — encodes data into a compressed latent space and decodes it back, good for smooth, controllable generation.
   - Diffusion model — starts from random noise and removes it step by step. Gives high quality and stable, diverse output.
   - Transformer — the base of text generation, using self-attention.
   - Examples: ChatGPT for text, DALL-E and Midjourney for images, GitHub Copilot for code.

   Large Language Models (LLMs)
   - A type of generative AI built for language, trained on a very large text corpus with billions of parameters.
   - Built on the Transformer architecture, whose self-attention mechanism weighs the importance of every word against all the others.
   - Trained by next-token prediction — repeatedly guessing the next word across huge amounts of text.
   - Abilities: answering, summarizing, translating, writing code, reasoning over text.
   - Examples: GPT, Claude, Gemini, LLaMA, BERT.
   - Limitations: can hallucinate false facts, carries bias from training data, has a knowledge cut-off date, and training costs are very high.

3. **LLM stands for __________.** *[BARI Assistant Maintenance Engineer 15.11.2025 compact it 1451 (ET: N/A)]*

Answer: Large Language Model.

4. **What is ChatGPT? Write down the Pros and cons of ChatGPT.** *[Combined Bank Senior Officer (IT) 13.10.2023 compact it 521 (ET: MIST)]*

Answer: ChatGPT is a conversational AI chatbot developed by OpenAI. It is built on the GPT (Generative Pre-trained Transformer) family of large language models and replies to questions in natural language.

   - It is pre-trained on a very large text corpus, then refined with RLHF (Reinforcement Learning from Human Feedback) so its replies stay helpful and safe.
   - It keeps conversation context, so follow-up questions work naturally.

   Pros
   - Instant answers, available round the clock, in many languages.
   - Helps with writing, summarizing, translation, coding and debugging.
   - Explains a difficult topic in simple words, which is useful for learning.
   - Cuts cost and time in customer support and routine drafting work.
   - Can generate ideas, outlines and first drafts very quickly.

   Cons
   - Can hallucinate — states wrong facts with full confidence.
   - Knowledge has a cut-off date, so recent events may be missing or wrong.
   - Reflects bias present in its training data.
   - Privacy risk if users paste confidential or personal data into it.
   - Encourages over-dependence and can be misused for plagiarism or exam cheating.
   - It predicts likely text rather than truly understanding meaning, so its reasoning can fail on unusual problems.

5. **What is Agentive AI? Compare Agentive AI with traditional Chatbot AI.** *[BUET Msc 03.10.2026 compact it 1465 (ET: BUET)]*

   Answer: Agentive (agentic) AI is an AI system that takes a goal, plans the steps, uses tools by itself, acts, checks the result and repeats until the goal is done.
   ```mermaid
   flowchart LR
       A["Goal"] --> B["Plan steps"]
       B --> C["Act with tools / APIs"]
       C --> D["Check result"]
       D -->|"not done"| B
       D -->|"done"| E["Report"]
   ```
   | Point | Agentic AI | Traditional chatbot / AI |
   |---|---|---|
   | Core function | Runs tasks on its own to reach a goal | Does specific pre-programmed tasks |
   | Output | Actions, decisions, multi-step workflows | Answers, classifications, predictions |
   | Autonomy | High: plans and decides with little human help | Low: needs clear instructions, stays inside set limits |
   | Learning | Learns from experience, adapts in real time | Learns from labeled data, needs retraining for new cases |
   | Adaptability | Handles changing situations | Struggles with unexpected changes |
   | Behaviour | Proactive | Reactive, replies to each prompt |
   | Tools | Calls APIs, databases, code, web | Mostly text replies |
   - Example: an agentic system watches servers and fixes problems by itself; a traditional chatbot gives preset replies such as "what is the refund policy?".

## Supervised Learning (Decision Trees) (4)

1. **What is Machine Learning? Mention some real-life applications.** *[Combined Bank Officer (IT) 09.05.2026 debug it (ET: N/A)]*

Answer: Machine learning is a field of Artificial Intelligence in which a computer learns rules from data and improves with experience, instead of being given a fixed rule for every case.

   - A learning algorithm is fed training data, builds a model from it, and the model then predicts results for new data.
   - Three types: supervised (labelled data), unsupervised (unlabelled data) and reinforcement (learning from reward).

   Real-life applications
   - Banking — credit scoring, loan default prediction, card fraud detection, anti-money-laundering alerts.
   - Email and messaging — spam filtering, smart reply suggestions.
   - E-commerce — product recommendation on Daraz or Amazon, demand forecasting.
   - Healthcare — disease prediction, cancer detection from X-ray and MRI images.
   - Speech and language — voice assistants, speech to text, Google Translate.
   - Security — face recognition, fingerprint matching, intrusion detection.
   - Transport — traffic and route prediction, self-driving cars.

2. **Decisiontree model in Machine Learning.** *[National Legal Aid Services Organization Assistant Maintenance Engineer 18.10.2025 compact it 1448 (ET: N/A)]*

Answer: A decision tree is a supervised learning model shaped like a tree, where each internal node tests one feature, each branch is an outcome of that test, and each leaf gives the final class or value.

   Structure
   - Root node — the starting point, holding the whole training set.
   - Internal node — a test on one attribute, such as "Income > 50,000?".
   - Branch — one possible value or outcome of that test.
   - Leaf node — the terminal node holding the predicted class or number.

   How the splitting attribute is chosen
   - Entropy measures the uncertainty in a set: `Entropy(S) = −Σ pᵢ·log₂(pᵢ)`
   - Information Gain: `Gain(S, A) = Entropy(S) − Σ (|Sᵥ|/|S|) × Entropy(Sᵥ)`. The attribute with the highest gain becomes the split. Used by ID3 and C4.5.
   - Gini Index: `Gini = 1 − Σ pᵢ²`. A lower Gini means a purer, more homogeneous node. Used by CART.
   - Splitting stops when a node is pure, a depth limit is reached, or too few samples remain.

   Advantages and drawbacks
   - Easy to read and explain, needs no feature scaling, handles both numeric and categorical data, and captures non-linear relations.
   - Overfits easily when the tree grows deep. This is controlled by pruning, by limiting depth, or by using Random Forest.
   - Becomes computationally heavy on very large datasets.

3. **What is machine learning? Differentiate among supervised learning vs unsupervised learning vs reinforcement learning.** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 339 (ET: BIBM)]*

Answer: Machine learning is the branch of AI in which a system learns patterns from data and improves its performance on a task without being explicitly programmed for every rule.

   | Point | Supervised | Unsupervised | Reinforcement |
   |---|---|---|---|
   | Data | Labelled input-output pairs | Unlabelled data only | No dataset; the agent explores an environment |
   | Feedback | Correct answer given for each sample | None at all | Reward or penalty after each action |
   | Goal | Predict the label of new data | Find hidden groups or structure | Choose actions that maximise total reward |
   | Sub-types | Classification, regression | Clustering, association, dimensionality reduction | Positive and negative reinforcement |
   | Algorithms | Decision tree, SVM, KNN, logistic regression | K-Means, DBSCAN, PCA, Apriori | Q-learning, SARSA, Deep Q-Network |
   | Data volume | High | Medium | High |
   | Example | Predicting loan default from past records | Segmenting bank customers by behaviour | A robot learning to walk, game playing |

4. **(ক) Decision Tree কী? উদাহরণসহ বর্ণনা করুন।** *[17th NTRCA Lecturer (ICT) (CSE): 2023 compact it 605 (ET: N/A)]*

Answer: A decision tree is a supervised learning model that reaches a decision by asking a series of questions about the features, one at a time, until it arrives at a leaf holding the answer.

   - Root node — the first and most informative question.
   - Internal node — a test on one feature.
   - Branch — one possible answer to that test.
   - Leaf node — the final class or predicted value.

   Example — a bank deciding whether to approve a loan:

   ```mermaid
   flowchart TD
       A{Income > 50,000?} -->|No| B[Reject]
       A -->|Yes| C{Credit history good?}
       C -->|No| D[Reject]
       C -->|Yes| E{Existing loan?}
       E -->|Yes| F[Approve with limit]
       E -->|No| G[Approve]
   ```

   - The tree first checks income, then credit history, then any existing loan.
   - An applicant earning 80,000 with a good credit history and no existing loan follows the right-hand path and reaches "Approve".
   - The feature at each node is picked by Information Gain or Gini Index, so the question that separates the classes best is always asked first.
   - If the tree is allowed to grow until every leaf is pure, it memorises the training data. Pruning removes weak branches and restores generalisation.

## Advanced Machine Learning & Deep Learning (RL, DL, Federated Learning) (3)

1. **Explain the concepts of Reinforcement Learning (RL), Deep Learning (DL), and Federated Learning (FL) in the context of Machine Learning. Briefly describe how each approach differs in its learning mechanism, data usage, and real-world applications.** *[Combined Bank Senior Officer (IT) 17.10.2025 compact it 1427 (ET: E-Zone)]*

Answer:

   Reinforcement Learning (RL)
   - An agent learns by acting inside an environment and receiving a reward or penalty for every action.
   - Learning mechanism — trial and error. The agent updates its policy to maximise total future reward, balancing exploration against exploitation.
   - Data usage — no fixed dataset. Experience is generated by the agent itself while interacting.
   - Applications — game playing (AlphaGo), robot control, dynamic pricing, traffic signal control, algorithmic trading.

   Deep Learning (DL)
   - A subset of ML that uses neural networks with many hidden layers.
   - Learning mechanism — forward pass, then backpropagation with gradient descent to reduce the loss.
   - Data usage — needs a very large labelled dataset held centrally, plus GPU or TPU power.
   - Applications — image recognition, speech to text, machine translation, medical imaging, cheque and signature verification.

   Federated Learning (FL)
   - Many devices train one shared model without ever sending their raw data to a central server.
   - Learning mechanism — the server sends the current global model to each device, each device trains on its own local data, only the weight updates are returned, and the server combines them by federated averaging into a new global model. The cycle repeats.
   - Data usage — data never leaves the device, so privacy and data-protection rules are respected.
   - Applications — mobile keyboard next-word prediction, hospital collaboration without sharing patient records, bank fraud models trained across branches without moving customer data.
   - Challenges — devices have unequal and non-identically distributed data, unreliable network connections, and communication cost.

   Key difference in one line
   - RL learns from reward, DL learns from large centralised labelled data, and FL learns from distributed data while keeping it private.

2. **Explain reinforcement learning in the field of Machine Learning?** *[BTCL Assistant Manager (Technical) 2023 compact it 593 (ET: BUET)]*

Answer: Reinforcement learning is a type of machine learning in which an agent learns a sequence of decisions by interacting with an environment, receiving a reward for good actions and a penalty for bad ones.

   Main elements
   - Agent — the learner or decision maker.
   - Environment — the world the agent acts in.
   - State (S) — the current situation of the environment.
   - Action (A) — a move the agent can make.
   - Reward (R) — the numeric feedback returned after an action.
   - Policy (π) — the rule that maps a state to an action.

   ```mermaid
   flowchart LR
       AG[Agent] -->|Action At| EN[Environment]
       EN -->|State St+1| AG
       EN -->|Reward Rt+1| AG
   ```

   - The agent observes the state, takes an action, receives a reward and the next state, then updates its policy.
   - Goal — maximise total reward over time, not just the immediate reward.
   - Exploration vs exploitation — it must sometimes try new actions and other times use the best known action.
   - Two forms: positive reinforcement (reward good behaviour) and negative reinforcement (remove an unpleasant outcome).
   - Algorithms: Q-learning, SARSA, Deep Q-Network, Policy Gradient.
   - Drawback: needs many training iterations, converges slowly, and is computationally expensive.

3. **Weak and strong learner ensemble learning in Machine learning.** *[GTCL Assistant Engineer (CSE) 2022 compact it 686 (ET: BUET)]*

Answer: Ensemble learning combines several base models so that the group performs better than any single model alone.

   Weak learner
   - A model that performs only slightly better than random guessing — just above 50% on a balanced binary problem.
   - Usually simple and fast, such as a decision stump (a tree with a single split).
   - Has high bias but low variance.

   Strong learner
   - A model with high accuracy that generalises well to new data.
   - Ensemble methods build a strong learner by combining many weak learners.

   Main ensemble techniques

   | Technique | How models are trained | What it reduces | Example |
   |---|---|---|---|
   | Bagging | In parallel, on random bootstrap samples, then majority vote or average | Variance | Random Forest |
   | Boosting | Sequentially, each model correcting the previous one's errors | Bias (and variance) | AdaBoost, Gradient Boosting, XGBoost |
   | Stacking | Several different models, combined by a meta learner | Both | Stacked ensemble |

   - Why it works: individual weak learners make different mistakes, so combining them cancels much of that error out.
   - Trade-off: an ensemble is slower to train and harder to interpret than a single model.

## Overfitting, Underfitting & Model Generalization (3)

1. **In machine learning. What will happen, when a machine is highly trained up a slight trained up?** *[BPDB Assistant Engineer (CSE) 10.05.2024 compact it 395 (ET: BUET)]*

Answer: Training a model too much causes overfitting, and training it too little causes underfitting. Both give poor results on new, unseen data.

   Highly trained — overfitting
   - The model learns the noise and quirks of the training data along with the real pattern.
   - Training accuracy is very high but test accuracy is low, leaving a wide gap between them.
   - It has low bias and high variance — the model is too flexible and reacts to every detail.
   - Causes: too complex a model, too many features, too little training data, no regularization.
   - Fixes: collect more data, simplify the model, apply L1/L2 regularization, use dropout in neural networks, prune decision trees, stop training early, and clean noisy data.

   Slightly trained — underfitting
   - The model has not learned the pattern at all.
   - Both training accuracy and test accuracy are low.
   - It has high bias and low variance — the model is too simple for the data.
   - Causes: too simple a model, too much regularization, weak or missing features, too few training epochs.
   - Fixes: use a more complex model, add better features, reduce regularization, train longer, scale the features properly.

   Good fit
   - The target is the balance in the middle — complex enough to capture the real pattern, but not so complex that it memorises noise.
   - Training error and validation error are both low and close to each other.
   - This balance is known as the bias-variance trade-off.

2. **What causes high training accuracy but low testing accuracy in a machine learning model, and what are its reasons and mitigation techniques?** *[BUET Msc 03.10.2026 compact it 1465 (ET: BUET)]*

   Answer: This is overfitting. The model memorizes the training data, noise included, so it does very well on training data but badly on new data. It means low bias and high variance.
   - Reasons:
     - Model is too complex (too many layers, parameters or features) for the data
     - Too little training data
     - Noisy or irrelevant features and wrong labels
     - Training for too many epochs
     - No regularization
   - Mitigation:
     - Collect more data or use data augmentation
     - Use a simpler model, feature selection, pruning (for trees)
     - Regularization: L1 (Lasso) and L2 (Ridge)
     - Dropout (neural networks)
     - Early stopping when validation error starts to rise
     - k-fold cross-validation to check generalization

3. **Define overfitting in machine learning. Explain the ways of reducing training dataset in prediction model.** *[BPDB Assistant Engineer (CSE) 09.10.2026 (ET: N/A)]*

   Answer: Overfitting happens when a model learns the training data too well. It memorises the noise and the random details instead of the general pattern, so it gives very high training accuracy but poor accuracy on new (test) data.

   How to spot it
   ```
      Error
        |  \                       validation error (rises again)
        |   \                  ___/
        |    \________________/
        |             \_________   training error (keeps falling)
        +------------------------------- model complexity
                  best fit point
   ```

   Ways of reducing / reshaping the training data
   - Feature selection: keep only the relevant attributes and drop the noisy ones, so the model has fewer things to memorise.
   - Dimensionality reduction (PCA): compress many correlated features into a few principal components; the dataset becomes smaller but keeps most of the information.
   - Sampling: train on a representative sample (random or stratified) instead of the full dataset when it is very large.
   - Data cleaning: remove duplicate rows, outliers and mislabelled records, because these are exactly what the model memorises.
   - Train-validation-test split or k-fold cross-validation: part of the data is held back, so the model is always judged on unseen data.

   Other ways to control overfitting
   - More or augmented data: add real samples, or create new ones by rotation, flip, crop or adding noise.
   - Regularization: L1 (Lasso) pushes weak weights to zero, L2 (Ridge) shrinks them, so the model stays simple.
   - Early stopping: stop training as soon as the validation error starts rising.
   - Pruning in decision trees and Dropout in neural networks: cut branches or switch off neurons to reduce model complexity.
   - Ensemble methods (bagging, random forest): average many models so individual errors cancel out.

## Search Algorithms (Informed vs Uninformed Search) (2)

1. **Write down the difference between informed and uninformed search algorithm.** *[DPDC Junior Assistant Manager (JAM) 27.06.2025 compact it 1440 (ET: BUET)]*

Answer: Uninformed search explores the state space blindly using only the problem definition, while informed search uses extra domain knowledge — a heuristic — to move towards the goal faster.

   | Point | Uninformed (Blind) Search | Informed (Heuristic) Search |
   |---|---|---|
   | Domain knowledge | None beyond the problem definition | Uses a heuristic function `h(n)` |
   | Direction | Explores in a fixed pattern | Explores towards the goal |
   | Efficiency | Slow, expands many nodes | Faster, expands far fewer nodes |
   | Time and space cost | High | Comparatively low |
   | Optimality | BFS and UCS give an optimal path | A* is optimal if `h(n)` is admissible |
   | Examples | BFS, DFS, Uniform Cost Search, Depth Limited Search, Iterative Deepening | Greedy Best First Search, A*, AO* |

   - In A*, `f(n) = g(n) + h(n)`, where `g(n)` is the cost already spent and `h(n)` is the estimated cost still to go.
   - A heuristic is admissible when it never overestimates the true remaining cost. Only then is A* guaranteed optimal.
   - Example: finding a route from Dhaka to Chittagong. BFS checks roads in every direction blindly; A* uses straight-line distance as `h(n)` and heads south-east from the start.

2. **How $\alpha$-$\beta$ pruning is better than minimax search in game planning?** *[ICT Ministry Assistant Programmer 2017 compact it 1243 (ET: N/A)]*

Answer: Alpha-beta pruning is minimax with a cut-off rule. It returns exactly the same move as minimax but skips branches that cannot change the result.

   How it works
   - Alpha (α) — the best score the Maximizer can guarantee so far. Starts at `−∞`.
   - Beta (β) — the best score the Minimizer can guarantee so far. Starts at `+∞`.
   - When `α ≥ β` at a node, the remaining children of that node are pruned, because neither player would ever allow that line to be reached.
   - A cut at a MAX node is a beta-cutoff; a cut at a MIN node is an alpha-cutoff.

   Why it is better than plain minimax
   - Minimax must evaluate every node of the game tree; alpha-beta skips large parts of it.
   - Time complexity drops from `O(b^d)` to `O(b^(d/2))` in the best case, where `b` is the branching factor and `d` the depth.
   - That effectively doubles the search depth reachable in the same time, so the engine looks further ahead and plays stronger.
   - Fewer nodes are stored, so memory use also falls.
   - Accuracy is not lost — the chosen move is identical to plain minimax, since only branches that cannot affect the decision are removed.

   - Its gain depends on move ordering. If the best move is examined first, pruning is maximum; with the worst ordering it degrades to plain minimax. Engines therefore use heuristics to try promising moves first.

## Association Rule Learning (Market Basket Analysis) (1)

1. **Which Machine Learning Algorithm is suitable for the case of Market - Basket Analysis? Explain the steps involved.** *[DPDC Assistant Manager (ICT) 27.06.2025 compact it 1364 (ET: BUET)]*

Answer: The Apriori algorithm is used for market basket analysis. It is an unsupervised association rule mining algorithm that finds which items customers buy together. FP-Growth is a faster alternative on very large datasets.

   Three measures used
   - Support — how often an itemset appears: `Support(X) = (transactions containing X) / (total transactions)`
   - Confidence — how often Y is bought when X is bought: `Confidence(X → Y) = Support(X ∪ Y) / Support(X)`
   - Lift — how much stronger the rule is than chance: `Lift(X → Y) = Confidence(X → Y) / Support(Y)`. A lift above 1 means a genuine positive association.

   Steps of the Apriori algorithm
   - Step 1 — fix a minimum support and a minimum confidence threshold.
   - Step 2 — scan the transaction database and count the support of every single item, giving the candidate 1-itemsets.
   - Step 3 — prune the items whose support falls below the threshold. The rest are the frequent 1-itemsets.
   - Step 4 — join the frequent 1-itemsets to form candidate 2-itemsets, count their support and prune the weak ones.
   - Step 5 — repeat this join-and-prune step for 3-itemsets, 4-itemsets and so on, until no new frequent itemset is found.
   - Step 6 — from each frequent itemset generate association rules, and keep only those meeting the minimum confidence.
   - Step 7 — rank the surviving rules by lift and act on the strong ones.

   Apriori property used for pruning
   - If an itemset is not frequent, then no superset of it can be frequent either.
   - This single rule removes a huge number of candidates without counting them, which is what makes the algorithm practical.

   Example
   - From 5 transactions with 50% minimum support, suppose only `{Bread, Milk}` clears the threshold among pairs.
   - The rule `Bread → Milk` has confidence 75%, which passes a 70% threshold, so the shop places milk near bread or offers a combo discount.

## Clustering & Unsupervised Learning (K-Means, Hierarchical) (1)

1. **Consider the five points: P1 (0.07, 0.83), P2 (0.85, 0.14), P3 (0.66, 0.89), P4 (0.49, 0.64), and P5 (0.80, 0.46). Group first two points considering single-linkage hierarchical clustering technique.** *[Milk Vita Assistant Manager (CSE/MIS) 2023 compact it 473 (ET: N/A)]*

Answer: In agglomerative hierarchical clustering every point starts as its own cluster, and the two closest clusters are merged first. Single linkage means the distance between two clusters is the shortest distance between any of their members. So the first merge is simply the closest pair of points.

   Formula: `d(A, B) = √[(x₂ − x₁)² + (y₂ − y₁)²]`

   Step 1 - build the proximity (distance) matrix

   | Pair | (dx)² + (dy)² | Distance |
   |---|---|---|
   | P1-P2 | (0.78)² + (0.69)² = 1.0845 | 1.0414 |
   | P1-P3 | (0.59)² + (0.06)² = 0.3517 | 0.5930 |
   | P1-P4 | (0.42)² + (0.19)² = 0.2125 | 0.4610 |
   | P1-P5 | (0.73)² + (0.37)² = 0.6698 | 0.8184 |
   | P2-P3 | (0.19)² + (0.75)² = 0.5986 | 0.7737 |
   | P2-P4 | (0.36)² + (0.50)² = 0.3796 | 0.6161 |
   | P2-P5 | (0.05)² + (0.32)² = 0.1049 | 0.3239 |
   | P3-P4 | (0.17)² + (0.25)² = 0.0914 | 0.3023 |
   | P3-P5 | (0.14)² + (0.43)² = 0.2045 | 0.4522 |
   | P4-P5 | (0.31)² + (0.18)² = 0.1285 | 0.3585 |

   Step 2 - sample calculation for the smallest pair
   - `d(P3, P4) = √[(0.66 − 0.49)² + (0.89 − 0.64)²]`
   - `= √[(0.17)² + (0.25)²] = √[0.0289 + 0.0625] = √0.0914`
   - `= 0.3023`

   Step 3 - pick the minimum
   - The smallest value in the matrix is 0.3023, between P3 and P4.
   - The next smallest is P2-P5 at 0.3239, so it is not the first merge.

   Final answer
   - The first two points grouped are P3 (0.66, 0.89) and P4 (0.49, 0.64), merging at a distance of 0.3023.
   - The new cluster is {P3, P4}. In the next round, single linkage takes the shortest distance from either P3 or P4 to each remaining point, and the process repeats until one cluster is left.
   - On a dendrogram this merge appears at height 0.3023 — the lowest join, showing these two points are the most similar.
