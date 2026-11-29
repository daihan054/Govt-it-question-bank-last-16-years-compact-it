<!-- TOC START -->
**Table of Contents** — 12 subtopics · 75 questions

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
- [Artificial Intelligence & Expert Systems (9)](#artificial-intelligence--expert-systems-9)
- [Deep Learning & Neural Networks (ANN, CNN, RNN) (8)](#deep-learning--neural-networks-ann-cnn-rnn-8)
- [Machine Learning Paradigms (Supervised vs Unsupervised) (6)](#machine-learning-paradigms-supervised-vs-unsupervised-6)
- [Model Evaluation & Datasets (6)](#model-evaluation--datasets-6)
- [Generative AI & Explainable AI (XAI) (9)](#generative-ai--explainable-ai-xai-9)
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

   Answer: A `cyber attack` is a deliberate attempt to break into, damage or take control of a computer, a network or the data inside it. The attacker uses different techniques to compromise computer systems, networks, applications and digital assets.

   ![Major cyber attacks listed with one-line descriptions: malware attacks damage the system, phishing attacks steal information with fake messages, ransomware locks data for money, DDoS attacks flood with traffic, SQL injection misuses database commands, and zero-day exploits use unknown weaknesses](images/cyber-attacks-types-gfg.webp)

   *The main attack types an exam answer should cover. (Diagram: GeeksforGeeks, "Types of Cyber Attacks".)*

   1 — Malware
   - `Malware` is harmful software. It damages a system, disturbs it, gets in without permission, or takes control — all without the user knowing.
   - It spreads through infected files, software downloads and email attachments. It can steal personal information, passwords or bank details.
   - Example: a Trojan hidden inside a cracked software installer quietly steals the passwords saved in your browser.

   2 — Phishing
   - The attacker pretends to be a trusted company and sends a fake email, SMS or message. The link opens a fake login page that captures whatever you type.
   - Example: a page that looks exactly like the Microsoft 365 login, but the password goes to the attacker.

   3 — Ransomware
   - Malware that locks your files with encryption, or locks the whole system, and then demands money to give access back.
   - It usually arrives through phishing or a bad download.
   - Example: `WannaCry`, which locked computers worldwide and asked for payment in Bitcoin.

   4 — DDoS (Distributed Denial of Service)
   - Many computers at once flood a website with traffic until it runs out of capacity, so real users cannot get in.
   - The flood usually comes from a `botnet` — thousands of already-infected machines under the attacker's control.
   - Example: a botnet sending millions of page requests every second.

   5 — SQL Injection
   - The attacker types SQL commands into a normal input box. If the application passes that text straight to the database, the database runs the attacker's command.
   - It can show, change or delete database data, and can expose usernames and passwords.
   - Example: typing `' OR '1'='1` into a login form makes the condition always true, so the attacker gets in without a password.

   6 — Zero-Day
   - An attack that uses a software weakness nobody knows about yet. The developers are unaware of the flaw, so no fix exists on the day it is used.
   - This is why it is dangerous: there is no patch to install.

   7 — Man-in-the-Middle (MITM)
   - The attacker secretly sits between two people who are talking and watches, steals or changes what they send. Neither side notices.
   - It often happens on open public Wi-Fi.
   - Example: capturing login details by sniffing packets on a free hotspot.

   8 — Password Attack
   - The attacker tries to guess or crack a password using automatic tools.
   - `Brute force` tries every possible combination; a `dictionary attack` tries common words and known passwords.
   - Example: a tool trying combination after combination to get into an SSH login.

   Points to note
   - Many attacks are combined. A phishing email delivers the malware, and that malware turns the machine into part of a botnet used for a DDoS attack.
   - The fastest protections are the simple ones: do not click unknown links, keep software updated so zero-day fixes reach you, and turn on multi-factor authentication so a stolen password alone is not enough.

2. **What is the CIA Triad? Explain its three components with examples.** *[Senior Officer (IT) Date: 17 October 2015 Full Marks: 200 Time: 2 hours [bitbox it book 222]]*

   Answer: The `CIA Triad` is the basic framework of information security. It guides the rules that keep data **private**, **accurate**, and **reachable by the people who need it**. The three letters stand for Confidentiality, Integrity and Availability.

   ![The CIA triad drawn as a triangle with three labelled sides: 01 Confidentiality, 02 Integrity and 03 Availability](images/cia-triad-gfg.webp)

   *All three sides must hold for a system to be secure. (Diagram: GeeksforGeeks, "The CIA Triad in Cryptography".)*

   (i) Confidentiality — only the right people can see the data
   - Sensitive data should be visible only to people or systems that are allowed to see it, and protected from being viewed, accessed or misused by anyone else.
   - **What can go wrong:** an attacker getting in through a weakness, weak or old encryption that can be broken, or an insider who leaks data (sometimes by accident).
   - **How it is protected:**
     - `Encryption` with strong algorithms such as **AES** or **RSA**. Old ones like **DES** should not be used, because they can be broken.
     - `VPN` — an encrypted tunnel so internet traffic cannot be read on the way.
     - `Access control` — authentication and authorisation rules so only approved users reach the data.
   - **Example:** if a bank still used an old cipher, an attacker who breaks it could read all the stored customer records.
   - **If it fails:** private information is exposed or misused.

   (ii) Integrity — the data stays correct and unchanged
   - Data must stay accurate, genuine and unchanged, both while stored and while being sent.
   - **What can go wrong:** an attacker deliberately changing or corrupting data, or malware and ransomware that modify, encrypt or destroy it.
   - **How it is protected — hash functions.** Common ones are `MD5` (128-bit output) and the `SHA` family (SHA-1, SHA-2, SHA-3). The check works like this:
   ```
      1. Sender computes a hash H1 of the data
      2. H1 is sent along with the data
      3. Receiver computes a new hash H2 from what arrived
      4. H1 = H2  -> the data is intact
         H1 ≠ H2  -> the data was changed or corrupted
   ```
   - **Example:** changing even one character in a message produces a completely different hash, so the mismatch immediately reveals the change.
   - **If it fails:** the data can no longer be trusted, and corruption or loss can break the whole system.

   (iii) Availability — the data is there when it is needed
   - Systems, networks and data must be reachable by authorised users whenever they need them.
   - **What can go wrong:** DoS and DDoS attacks that flood the service with traffic until real users are blocked out.
   - **How it is protected:**
     - Hardware maintenance, so parts do not fail unexpectedly.
     - Regular software and system upgrades.
     - `Failover` systems — a backup takes over the moment one part dies.
     - Traffic monitoring, to stop congestion and bottlenecks before they block users.
   - **Example:** a flood of malicious traffic takes a website offline, so genuine customers cannot reach it.
   - **If it fails:** services stop, work halts, and the company can lose a lot of money.

   Points to note
   - The three pull against each other. More encryption and more access checks raise confidentiality, but each extra check is one more way a genuine user can be locked out, which lowers availability. Good security balances all three instead of maximising one.

3. **Write various types of information security against cyber threats.** *[ICB Asset Management Company Ltd Assistant Programmer; Date: 01 January 2024 Exam taker: FBS, DU; Marks: Non:50 Tech:50 [bitbox it book 321]]*

    Answer: `Information security` is the practice of protecting information by reducing information risks. It covers the systems that process, store and send information, and guards against unauthorised access, use, disclosure, disruption, modification or destruction. The information can be digital or physical — personal, financial or confidential data. Good security always needs three things together: **people, processes and technology**.

    The principles it is built on
    - `Confidentiality` — information is not shown to any unauthorised person, system or process. If someone standing behind you sees your Gmail password while you log in, confidentiality has already been broken.
    - `Integrity` — data stays accurate and complete, and only authorised people can change it. Example: when an employee leaves, their status must be updated across every department, or the records disagree.
    - `Availability` — authorised users can get the information when they need it. A denial-of-service attack is a direct threat to this.
    - `Non-repudiation` — neither side can later deny having sent or received a message or transaction. It depends on integrity and authenticity.
    - `Authenticity` — users really are who they claim to be, and the input really comes from a trusted source.
    - `Accountability` — every action can be traced back to exactly who did it.

    Types of information security

    **1 — Network security**
    - Protects the network from attacks and unauthorised entry.
    - Tools: `firewall`, `IDS` (Intrusion Detection System), `VPN`.

    **2 — Application security**
    - Keeps software safe by finding and fixing weaknesses in it, through code review and security patches.
    - Tool example: a `WAF` (Web Application Firewall) sitting in front of a website.

    **3 — Data security**
    - Protects the data itself, both where it is stored and while it travels.
    - Tools: `encryption` and `data masking` (hiding part of a value, such as showing only the last 4 digits of a card).

    **4 — Endpoint security**
    - Protects the individual devices — computers, smartphones, tablets — where most infections actually start.
    - Tools: antivirus software and `EDR` (Endpoint Detection and Response).

    **5 — Cloud security**
    - Protects data and applications kept with a cloud provider.
    - Tools: secure configuration and `IAM` (Identity and Access Management), with multi-factor authentication as a common example.

    Points to note
    - Security is only as strong as its weakest layer. The best firewall is useless if one employee gives a password away on the phone — which is why staff training counts as a real security control, not an extra.

4. **(b) An organization is planning to deploy a wireless network. Explain the security considerations for setting up a secure Wi-Fi network including the authentication methods, encryption protocols and best practices to prevent unauthorized access. [4 marks]** *[Bangladesh Public Service Commission Assistant Maintenance Engineer; Date: 09 February, 2024 Exam Taker: BPSC; Written [bitbox it book 331-332]]*

    Answer: A wireless network sends data through the air, so anyone standing nearby can pick up the signal. A cable network does not have that problem. This is why Wi-Fi needs extra care in three areas: **who is allowed in, how the data is hidden, and how the network is set up.**

    (a) Authentication methods — proving who the user is
    - `WPA3-Enterprise` with `802.1X / EAP` is the right choice for an organisation. Every user logs in with their own username, password or certificate, which a central `RADIUS` server checks. Because nobody shares one key, a single employee leaving does not force a password change for the whole office.
    - `WPA3-Personal` uses one shared passphrase for everyone. It is fine for a home or a very small office, but not for a company — the passphrase spreads, and you cannot tell who used it.
    - A `captive portal` with multi-factor authentication suits guest users and keeps them separate from staff accounts.
    - `MAC address filtering` can be added, but never alone — a MAC address is easy to copy.

    (b) Encryption protocols — hiding what is sent
    There are four Wi-Fi security protocols, oldest to newest:

    | Protocol | Status | Notes |
    |---|---|---|
    | `WEP` | **Do not use** | The oldest. Its weaknesses are so serious it can be broken in minutes. |
    | `WPA` | **Do not use** | Came in 2003 as a temporary fix while something better was built. Because it had to run on old WEP-era hardware, much of its design is still WEP's. |
    | `WPA2` | Acceptable | Came in 2004, based on the IEEE `802.11i` standard. Uses `AES` encryption and is still considered solid. |
    | `WPA3` | **Best choice** | The newest. Stronger protection against unauthorised access, resists password-guessing (dictionary) attacks, and adds forward secrecy. |

    - In short: **use WPA3 if the hardware supports it, WPA2 if it does not, and never WEP or WPA.**

    (c) Best practices to prevent unauthorised access
    - Change the default administrator username and password on every access point, and keep the firmware updated.
    - Turn off `WPS` — its PIN can be guessed by brute force.
    - Put staff, guests and IoT devices on separate `VLANs`, so a compromised guest laptop can never reach the finance server.
    - Use a `WIPS` (Wireless Intrusion Prevention System) to spot rogue access points — an attacker's own AP broadcasting your company's network name.
    - Reduce transmit power and place access points away from outer walls, so the signal does not spill into the street.
    - Keep logs, review who connected, and run wireless security audits from time to time.

    Points to note
    - Hiding the network name (SSID) is often listed as a best practice, but it gives almost no real protection — the name still appears in the traffic of any connected device. Treat it as tidiness, not security.

5. **(b) What are the main security vulnerabilities commonly found in web applications? How would you address them? [3 marks]** *[Bangladesh Public Service Commission Assistant Maintenance Engineer; Date: 09 February, 2024 Exam Taker: BPSC; Written [bitbox it book 332]]*

    Answer: Web applications are open to everyone on the internet, so they are attacked constantly. The standard list of the most serious weaknesses is the `OWASP Top 10`. The current list, with how to fix each one, is below.

    **1 — Broken Access Control**
    - Authorisation is not checked properly, so a user can reach or change things beyond their permission.
    - Examples: missing access checks on `PUT`, `POST` and `DELETE` API calls; editing the role inside a `JWT` token to become admin; changing an object id in the URL to open another user's data.
    - **Fix:** check authorisation on the **server** for every single request. Never trust a hidden field or a disabled button. Deny by default.

    **2 — Cryptographic Failures**
    - Sensitive data is poorly protected because the cryptography is weak, missing, or badly implemented.
    - Examples: old default crypto still in use; data sent unencrypted over `HTTP`, `SMTP` or `FTP`; server certificates and trust chains not properly verified.
    - **Fix:** use `TLS` everywhere, strong modern algorithms, and verify certificates properly. Do not store what you do not need.

    **3 — Injection**
    - Untrusted input is executed as a command or query.
    - Examples: putting user input straight into an SQL string or a system command; using it unsafely inside an ORM query.
    - **Fix:** use `parameterised queries` (prepared statements), so input is always treated as a value and never as code. Validate input, and give the database account the least privilege it needs.

    **4 — Insecure Design**
    - The flaw is in the architecture itself — it exists before a single line of code is written.
    - **Fix:** threat modelling and a secure development lifecycle, with defence in depth. You cannot patch a bad design later.

    **5 — Security Misconfiguration**
    - Insecure default settings, wrong configuration, or missing security controls.
    - Examples: default credentials left in place, outdated software, weak settings in libraries, databases or frameworks.
    - **Fix:** harden the system — remove default accounts and unused features, hide detailed error pages from users.

    **6 — Vulnerable and Outdated Components**
    - A library or dependency with a publicly known weakness is still in use. Teams often cannot even see all their dependencies, because libraries pull in other libraries across the client, server, database, OS and runtime.
    - **Fix:** keep an inventory of dependencies, patch them, and remove the ones you do not use.

    **7 — Identification and Authentication Failures**
    - Weak login or session handling lets an attacker take over an account.
    - Examples: credential stuffing, brute-force attacks, default or weak passwords, no multi-factor authentication.
    - **Fix:** enforce strong passwords and `MFA`, create a fresh session id on login, set `Secure` and `HttpOnly` cookie flags, and lock the account after repeated failures.

    **8 — Software and Data Integrity Failures**
    - Software, updates or data are used without being verified, which allows tampering or a supply-chain compromise.
    - Examples: pulling dependencies from untrusted sources; an insecure CI/CD pipeline.
    - **Fix:** verify signatures on updates and packages, and secure the build pipeline.

    **9 — Security Logging and Monitoring Failures**
    - Not enough logging, monitoring or alerting, so an attack is noticed far too late.
    - **Fix:** collect logs from applications, servers, databases and network devices into one `SIEM` so they can be correlated. Set real-time alerts for login failures, privilege escalation, configuration changes and log tampering.

    **10 — Server-Side Request Forgery (SSRF)**
    - The application fetches a URL supplied by the user without checking it, letting the attacker reach internal systems the user should never touch.
    - **Fix:** validate outbound requests with an allowlist and proper URL validation, plus network filtering. Watch outbound traffic for odd requests to internal IP ranges or cloud metadata services.

    Points to note
    - One idea runs through all ten: **never trust anything that came from the client, and always re-check on the server.** Validation done only in JavaScript protects nobody, because an attacker can simply skip the browser.

6. **(a) Explain the concept of social engineering. What are the common social engineering techniques? How can you define them? [5 marks]** *[Bangladesh Public Service Commission Assistant Maintenance Engineer; Date: 09 February, 2024 Exam Taker: BPSC; Written [bitbox it book 333]]*

    Answer: `Social engineering` is a cyber attack that tricks **people** into giving away sensitive information or doing something that breaks security. It attacks human behaviour instead of a technical weakness. Rather than breaking the encryption, the attacker simply persuades someone to hand over the password.

    ![Phishing methods listed: a malicious file carries fake attachment malware risk, free Wi-Fi allows data interception through a fake hotspot, a fake social profile gains trust to collect information, and a fake link leads to a phishing website for credential theft](images/phishing-gfg.webp)

    *Phishing, the most common form of social engineering, and the shapes it takes. (Diagram: GeeksforGeeks, "What is Phishing?".)*

    Why it works
    - These attacks target human psychology. They create a feeling of `urgency`, `trust` or `fear`, so the victim acts quickly instead of stopping to check.

    How the attack happens, step by step
    ```
       1. Planning and research  - the attacker collects information from
                                   social media and public records such as
                                   employee directories
       2. Creating a pretext     - builds a believable story, often posing as
                                   an executive, IT support or a colleague,
                                   and adds urgency
       3. Engaging the victim    - reaches them by phishing email, phone or SMS
       4. Exploiting trust       - once the victim responds, gets them to click
                                   a link, download malware or type credentials
       5. Taking advantage       - uses that access to reach sensitive systems,
                                   possibly installing ransomware
       6. Covering tracks        - deletes or edits logs, sometimes encrypts
                                   data, to stay hidden longer
    ```

    Common techniques, defined
    - `Phishing` — a message that looks like it came from a real organisation, such as a bank, sent to steal login details.
    - `Baiting` — leaving something tempting for the victim to pick up, such as a USB drive in a public place. Plugging it in installs the malware.
    - `Pretexting` — inventing a false identity or situation to pull sensitive information out of someone. For example, calling the help desk as a "new employee" locked out of their account.
    - `Tailgating` — physically following an authorised person into a secure area without permission, often while carrying boxes so someone holds the door.
    - `Scareware` — false warnings that the computer is infected or out of date, pushing the victim to download "fixing" software that is actually malware.
    - `Phone calls (vishing)` — the attacker telephones while pretending to be IT support or a trusted institution.
    - `SMS messages (smishing)` — a text imitating a real service, with a link to a fake login page.

    How to prevent it
    - Do not open emails and attachments from suspicious sources, especially ones that ask for data or urgent action without warning.
    - Turn on `multi-factor authentication`, so a stolen password alone is not enough to get in.
    - Be careful with anything that looks "too good to be true".
    - Verify any unusual request through a second, known channel — call the person back on the official number, never the number given in the message.

    Points to note
    - Social engineering attacks the `human layer`, which is why it is called the weakest link in security. Technical controls reduce the damage, but only training and good process reduce the chance of the trick working at all.

### Machine Learning Concepts (4)

1. **(a) Describe the following terms: 3** *[Bangladesh Public Service Commission Ministry of Power, Energy and Mineral Resources Assistant Maintenance Engineer; Date: 30 May, 2025 Exam Taker: BPSC; Written [bitbox it book 69]]*
(i) Supervised learning (ii) Unsupervised learning (iii) Reinforcement learning

   Answer: These are the three main types of machine learning. They differ in one thing above all — **what kind of data the model is given to learn from.**

   ![Types of machine learning: supervised learning splits into classification and regression, unsupervised learning splits into clustering, dimension reduction and association rule learning, and reinforcement learning stands on its own](images/ml-types-gfg.webp)

   *The three types and the problem kinds under each. (Diagram: GeeksforGeeks, "Types of Machine Learning".)*

   (i) Supervised Learning
   - The model trains on a **labelled dataset**, where every example has both the input and the correct output. The model learns to map inputs to outputs, and is then checked against labelled training and validation data.
   - **Example:** a model trained on labelled pictures of cats and dogs learns each animal's features, and can then predict the label of a new picture.
   - It splits into two kinds:
     - `Classification` predicts a **category** — spam or not spam, high or low disease risk. Algorithms: Logistic Regression, Decision Tree, Random Forest, KNN, Naive Bayes, SVM.
     - `Regression` predicts a **continuous number** — a house price, next month's sales. Algorithms: Linear, Polynomial, Ridge and Lasso Regression, plus Decision Tree and Random Forest.
   - **Where it is used:** image, speech and text processing; predicting sales, churn, stock prices and weather; recommendations; healthcare and finance (diagnosis, fraud detection, credit scoring); automation such as self-driving cars and factory quality checks.

   (ii) Unsupervised Learning
   - The model works with **unlabelled data**. There are no given outputs, so it must find hidden patterns, groups or relationships on its own.
   - **Example:** grouping unlabelled customers by their buying behaviour, so the company can market to each group differently.
   - It splits into three kinds:
     - `Clustering` groups data points that are similar. Algorithms: K-Means, DBSCAN, Mean-shift.
     - `Dimensionality reduction` cuts down the number of features while keeping the important information. Algorithms: PCA, ICA.
     - `Association rule learning` finds rules saying that when one item appears, another is likely to appear too — the classic shopping-basket pattern. Algorithms: Apriori, FP-Growth, Eclat.
   - **Where it is used:** customer segmentation, anomaly detection, dimensionality reduction, recommendations, and exploring a new dataset before any modelling.

   (iii) Reinforcement Learning
   - An `agent` learns a sequence of decisions by **trial and error** while interacting with an `environment`. After each action it gets a `reward` (good) or a penalty (bad), and over time it learns which actions work best.
   - **Example:** a chess-playing agent gets positive feedback for good moves and negative feedback for poor ones, and slowly learns winning strategies.
   - Two kinds of reinforcement:
     - `Positive` — reward the behaviour you want.
     - `Negative` — remove an unpleasant outcome to encourage the right action.
   - **Algorithms:** Q-learning, SARSA, and Deep Q-learning, which uses a neural network to handle complicated state-action relationships.
   - **Where it is used:** games and simulation, robotics, self-driving cars, healthcare and finance, recommendations, and managing industrial and energy systems.

   Quick comparison

   | Type | Data needed | Labels | Goal | Common use |
   |---|---|---|---|---|
   | Supervised | High | Labelled | Predict outputs | Spam detection, price prediction |
   | Unsupervised | Medium | Unlabelled | Find hidden patterns | Customer segmentation |
   | Reinforcement | High | Reward feedback | Learn the best actions | Robotics, games |

   Points to note
   - Two more types are worth naming if the examiner asks for more. `Semi-supervised learning` trains on a small labelled set plus a large unlabelled one, which helps when labelling is costly. `Self-supervised learning` makes its own labels from raw data by predicting one part of the data from another — this is how BERT and GPT are trained.

2. **(c) What is activation function in Deep Neural Network? What is the usability of this?** *[Bangladesh Public Service Commission Ministry of Power, Energy and Mineral Resources Assistant Maintenance Engineer; Date: 30 May, 2025 Exam Taker: BPSC; Written [bitbox it book 70]]*

   Answer: An `activation function` is applied to a neuron's weighted sum of inputs to produce its output. Its job is to put `non-linearity` into the network, which is what lets the network learn complex patterns.

   - For one neuron: `output = f(w₁x₁ + w₂x₂ + … + b)`, where `f` is the activation function.
   - Think of the weighted sum as "how strong is the evidence" and the activation function as "so what do I send on".

   Why non-linearity matters (the usability)
   - **Real data is rarely linearly separable.** A non-linear function lets the network draw a *curved* decision boundary instead of only a straight line.
   - **Without an activation function the whole network is just a linear model.** Stack as many layers as you like with no activation and they collapse back into one linear equation — so the extra depth adds nothing at all. This is the single most important point.
   - **It keeps the output in a usable range**, so values do not grow bigger and bigger layer after layer.
   - **It must be differentiable**, because `backpropagation` needs its derivative to adjust each weight.
   - **It gives the output layer its meaning** — sigmoid produces a probability for a yes/no answer, softmax produces probabilities across many classes.

   Common activation functions

   | Function | Formula | Output range | Typical use |
   |---|---|---|---|
   | Linear (identity) | `y = x` | (−∞, ∞) | Output layer for regression |
   | Sigmoid | `1 / (1 + e⁻ˣ)` | (0, 1) | Output for binary classification |
   | Tanh | `2 / (1 + e⁻²ˣ) − 1` | (−1, 1) | Hidden layers; zero-centred output |
   | ReLU | `max(0, x)` | [0, ∞) | Hidden layers; fast, gives sparse activations |
   | Leaky ReLU | `x if x > 0, else αx` (α ≈ 0.01) | (−∞, ∞) | Avoids dead neurons |
   | Softmax | turns scores into probabilities | (0, 1), sums to 1 | Output for multi-class classification |

   - `Softplus` = `log(1 + eˣ)`, range (0, ∞), plus `ELU` and `SELU`, are other options.

   Worked example
   ```
      inputs  : x1 = 2, x2 = 3
      weights : w1 = 0.5, w2 = -1,  bias b = 1

      net = (0.5 x 2) + (-1 x 3) + 1 = 1 - 3 + 1 = -1

      ReLU    : f(-1) = max(0, -1) = 0       -> neuron stays silent
      Sigmoid : f(-1) = 1/(1 + e^1) = 0.27   -> weak signal passed on
   ```

   Two problems worth knowing
   - `Vanishing gradient` — sigmoid can produce very small gradients, which slows learning badly in a deep network. ReLU avoids this, and ELU and SELU help reduce it. This is why ReLU is the default for hidden layers.
   - `Dying ReLU` — a neuron can get stuck giving zero output forever. `Leaky ReLU` fixes it, because its small negative slope keeps a little gradient flowing.

   How to choose
   ```
      hidden layers      -> ReLU or Leaky ReLU  (Tanh if you want zero-centred)
      binary output      -> Sigmoid
      multi-class output -> Softmax
      regression output  -> Linear
      deep networks      -> prefer the ReLU family over sigmoid and tanh
   ```

3. **What is the difference between Supervised and Unsupervised learning?** *[Dhaka Power Distribution Company (DPDC) Post: Junior Assistant Manager Exam Taker: BUET Date: 27.06.2025 [bitbox it book 82]]*

   Answer: The difference comes down to one question: **does the training data come with the correct answers attached?** In supervised learning it does; in unsupervised learning it does not.

   | Criteria | Supervised Learning | Unsupervised Learning |
   |---|---|---|
   | Definition | Learns from labelled data to make predictions | Identifies patterns in unlabelled data |
   | Input data | Labelled data | Unlabelled data |
   | Problem types | Classification, regression | Clustering, association |
   | Supervision | Needs external supervision | No supervision |
   | Algorithms | SVM, decision trees, neural networks | K-Means, PCA, autoencoders |
   | Goal | Predict outcomes accurately | Discover hidden patterns |
   | Accuracy check | Easy — compare with the true label | Hard — there is no true label |
   | Human effort | High — someone must label every example | Low — raw data is used as it is |
   | Applications | Medical diagnosis, fraud detection | Customer segmentation, anomaly detection |

   The same data, treated both ways
   ```
      Supervised  : 10,000 emails, each already marked SPAM or NOT SPAM
                    -> the model learns the pattern, then labels new mail
                       "this one is spam". Accuracy can be measured.

      Unsupervised: the same 10,000 emails with NO labels at all
                    -> the model finds two natural groups by word pattern,
                       but cannot name them. A human looks and says
                       "group 1 looks like spam".
   ```

   When to use which
   - Use **supervised** learning when labelled data is available and the task is prediction — spam filtering, stock price forecasting, medical diagnosis.
   - Use **unsupervised** learning when you want to explore the structure of data and have no labels — customer segmentation, anomaly detection.

   Points to note
   - Supervised learning answers **"which label?"**; unsupervised learning answers **"what groups exist?"**
   - A common exam trap: classification and clustering both put items into groups. The difference is that classification uses groups **fixed in advance by the labels**, while clustering **discovers** the groups from the data itself.
   - Labelling is the real-world bottleneck, which is why `semi-supervised learning` exists — a small labelled set plus a large unlabelled one.

4. **AI related Question [সম্পূর্ণ প্রশ্ন সংগ্রহ করা সম্ভব হয়নি]** *[Senior Officer (IT) Date: 17 October 2015 Full Marks: 200 Time: 2 hours [bitbox it book 229]]*

   Answer: *The full question was not recoverable from the question paper — only that it was an AI-related question in this section. A complete answer to the question most commonly asked in this form is given below: the relationship between Artificial Intelligence, Machine Learning and Deep Learning.*

   **The three terms are nested, not parallel**

```
   +---------------------------------------------------+
   |  ARTIFICIAL INTELLIGENCE                           |
   |  making machines behave intelligently              |
   |                                                    |
   |   +--------------------------------------------+   |
   |   |  MACHINE LEARNING                          |   |
   |   |  learning patterns from data, not rules    |   |
   |   |                                            |   |
   |   |   +------------------------------------+   |   |
   |   |   |  DEEP LEARNING                     |   |   |
   |   |   |  multi-layer neural networks       |   |   |
   |   |   +------------------------------------+   |   |
   |   +--------------------------------------------+   |
   +---------------------------------------------------+
```

   **Artificial Intelligence** is the widest field. Its goal is to make a machine do things that normally need human intelligence — reasoning, planning, understanding language, recognising objects, making decisions. Early AI systems were built mostly from **rules written by people**, worked on small or well-structured data, and used features a human had defined by hand.

   **Machine Learning** is a part of AI. Instead of being told the rules, the program is shown **examples** and works out the pattern itself using statistical models. A spam filter is a good illustration: nobody writes a rule for every spam message; the model is shown thousands of labelled emails and learns what spam tends to look like. ML needs a moderate amount of training data, and a human still does part of the work — choosing and preparing the **features** the model learns from, and tuning it.

   **Deep Learning** is a part of ML that uses **neural networks with many layers**. Its great advantage is that it **finds the useful features by itself**, with very little manual engineering. That is why it works so well on messy, complex data such as images, speech and natural language. The cost is that it needs **very large amounts of data** and much more computing power.

   **Comparison**

| Point | **AI** | **Machine Learning** | **Deep Learning** |
|---|---|---|---|
| Scope | the whole field | a subset of AI | a subset of ML |
| How it works | human-designed rules and logic | learns patterns from data | multi-layer neural networks |
| Data needed | small or structured | moderate | very large |
| Feature engineering | manual | partly manual | automatic |
| Typical methods | search, logic, expert systems | regression, decision trees, SVM | CNN, RNN, transformers |
| Strength | explainable, works with little data | good balance of accuracy and cost | highest accuracy on complex data |

   **Where they are used:** natural language processing, computer vision and image recognition, speech processing, generative AI, robotics, manufacturing and transport.

   **Points to note**

- **Every deep-learning system is machine learning, and every machine-learning system is AI — but not the reverse.** A rule-based expert system is AI without being ML.
- The trade-off runs in one direction: as you move inward from AI to DL, you need **more data and more computing power** but **less human feature engineering**, and the model becomes **harder to explain**.

### Mathematics & Aptitude (3)

1. **Determine which pair of graphs are isomorphic. Justify your answer with reasoning or proof. [সম্পূর্ণ প্রশ্ন সংগ্রহ করা সম্ভব হয়নি]** *[Senior Officer (IT) Date: 17 October 2015 Full Marks: 200 Time: 2 hours [bitbox it book 229]]*

   Answer: Two graphs are `isomorphic` when there is a **one-to-one correspondence (bijection) between their vertex sets** that preserves adjacency. In plain words: if you can rename the vertices of one graph and get exactly the other graph, the two are isomorphic. The picture may look completely different — vertices in other places, edges drawn curved instead of straight — but the pattern of connections is the same.

   The conditions to check
   1. The same number of vertices.
   2. The same number of edges.
   3. The same degree for corresponding vertices (that is, the two sorted lists of degrees match).
   4. The same pattern of connections, with only the labels allowed to differ.

   **These conditions are necessary, but not sufficient.** This is the most important point in the whole topic, and it is where most students lose marks. Two graphs can match on vertices, edges and degrees and still not be isomorphic:
   ```
      Graph A : one 6-vertex cycle          Graph B : two separate triangles

           1---2                                 1---2      4---5
          /     \                                  \ /        \ /
         6       3                                  3          6
          \     /
           5---4

      vertices : 6 = 6                 OK
      edges    : 6 = 6                 OK
      degrees  : (2,2,2,2,2,2) both    OK

      Yet they are NOT isomorphic - A is connected, B is in two pieces.
   ```
   So matching invariants can only ever **disprove** isomorphism quickly, or suggest it. Only an actual bijection that preserves every edge **proves** it.

   How to answer such a question
   ```
      Step 1 - check the quick invariants.
               If any one differs -> NOT isomorphic. Stop, you are done.

      Step 2 - if all match, BUILD the mapping f.
               Pair up vertices of equal degree, starting with the
               rarest degree (fewest choices).

      Step 3 - verify EVERY edge of G1 maps to a real edge of G2.
               Only then is it proved.
   ```

   Worked example
   ```
      G1 : vertices a, b, c, d        G2 : vertices 1, 2, 3, 4
           edges  a-b, b-c, c-d, d-a       edges  1-2, 2-3, 3-4, 4-1

      vertices : 4 = 4                 OK
      edges    : 4 = 4                 OK
      degrees  : (2,2,2,2) both        OK
      both are a single 4-cycle        OK

      Mapping  f : a->1, b->2, c->3, d->4

      Verify every edge:
         a-b -> 1-2   present in G2
         b-c -> 2-3   present in G2
         c-d -> 3-4   present in G2
         d-a -> 4-1   present in G2

      All four edges map onto edges -> G1 and G2 ARE isomorphic.
   ```

   Other useful invariants to check quickly
   - The number of cycles of each length (same number of triangles, of 4-cycles).
   - Connected or disconnected, and the number of components.
   - Whether both are bipartite.
   - Their complement graphs must also be isomorphic.

   Points to note
   - To **prove** isomorphism you must give the mapping. To **disprove** it, one failing invariant is enough — and that is far less work, so always check the invariants first.

2. **Three friends A, B, and C invest money in a business in the ratio 3:4:5. After 1 year, the profit is Tk36,000. How much profit gain by B?** *[Bankers' Selection Committee Secretariat Post: Assistant Programmer; Date: 15 Feb, 2024 Exam Taker: ANZA; Post: 35 [bitbox it book 356]]*

    Answer: This is a `simple partnership` — all three partners invested for the same length of time (one year). In a partnership, profit is directly proportional to both the capital and the time it stays invested:

    ```
       P1 : P2 : P3 = (C1 x T1) : (C2 x T2) : (C3 x T3)
    ```
    Here `T1 = T2 = T3 = 1 year`, so the time cancels out and the profit is simply divided **in the ratio of the capitals**, which is 3 : 4 : 5.

    Given
    - Investment ratio, A : B : C = 3 : 4 : 5
    - Total profit after 1 year = Tk 36,000
    - Asked: B's share

    Step 1 — add the ratio parts
    ```
       Total parts = 3 + 4 + 5 = 12
    ```

    Step 2 — find the value of one part
    ```
       1 part = 36,000 / 12 = Tk 3,000
    ```

    Step 3 — B holds 4 parts
    ```
       B's profit = 4 x 3,000 = Tk 12,000
    ```

    Or in one line, with the fraction method:
    ```
       B's profit = (4 / 12) x 36,000
                  = (1 / 3) x 36,000
                  = Tk 12,000
    ```

    **Answer: B gains Tk 12,000.**

    Check the whole division
    ```
       A = (3/12) x 36,000 = Tk  9,000
       B = (4/12) x 36,000 = Tk 12,000
       C = (5/12) x 36,000 = Tk 15,000
                             ----------
                      Total = Tk 36,000   correct
    ```

    The other case — when the time is NOT the same
    This shortcut works **only** because every partner invested for the same period. If the periods differ, it becomes a `compound partnership` and you must multiply each capital by its own number of months first:
    ```
       A invests 3 parts for 12 months -> 3 x 12 = 36
       B invests 4 parts for  6 months -> 4 x  6 = 24

       Ratio = 36 : 24 = 3 : 2      (NOT 3 : 4)
    ```

    Points to note
    - Always read the question for the time period before dividing. "After 1 year" applied to everyone is your signal that it is a simple partnership.
    - Verify by adding the individual shares back to the total — it catches an arithmetic slip immediately.

3. **A box contains 10 red and 10 black marbles. If you close your eyes and pick 3 marbles, what is the probability that all 3 marbles will be black?** *[Jamuna Oil Company Ltd Post: Junior Officer (MIS & IT); Date: 23 May, 2024 Exam Taker: JOCL [compact it 441]]*

    Answer: We are drawing 3 marbles together from a box of 20. The order they come out in does not matter, so this is a `combination` problem.

    ```
       P(A) = n(E) / n(S)

       n(E) = number of favourable outcomes
       n(S) = total number of possible outcomes
       The answer always lies between 0 and 1.
    ```
    The formula for choosing `r` items from `n` when order does not matter:
    ```
       nCr = n! / ( r! (n - r)! )
    ```

    Given
    - Red marbles = 10, Black marbles = 10, Total = 20
    - 3 marbles drawn at once (without replacement)
    - Asked: P(all 3 are black)

    Step 1 — total number of ways to pick any 3 from 20
    ```
       C(20, 3) = 20! / (3! x 17!)
                = (20 x 19 x 18) / (3 x 2 x 1)
                = 6840 / 6
                = 1140
    ```

    Step 2 — favourable ways: pick 3 black from the 10 black
    ```
       C(10, 3) = 10! / (3! x 7!)
                = (10 x 9 x 8) / (3 x 2 x 1)
                = 720 / 6
                = 120
    ```

    Step 3 — divide
    ```
       P(3 black) = 120 / 1140
                  = 12 / 114
                  = 2 / 19
                  = 0.1053  ->  about 10.53 %
    ```

    **Answer: 2/19, roughly 10.5%.**

    The same result the step-by-step way
    Because the marbles are **not** put back, the chance shrinks with each draw. This uses the dependent-events rule `P(A ∩ B) = P(A) · P(B|A)`:
    ```
       1st marble black : 10/20     (10 black out of 20)
       2nd marble black :  9/19     (9 black left out of 19)
       3rd marble black :  8/18     (8 black left out of 18)

       P = (10/20) x (9/19) x (8/18)
         = 720 / 6840
         = 2 / 19          the same answer
    ```

    Points to note
    - `Without replacement` is the key phrase. If each marble were put back before the next draw, every draw would stay at 10/20 = 1/2, and the answer would be `(1/2)³ = 1/8` — a different number.
    - By symmetry, P(all 3 red) is also 2/19, since there are equally many red marbles.
    - Use a **combination** when order does not matter, a **permutation** when it does. Each group of r items can be arranged in `r!` ways, which is why `nCr = nPr / r!`.

### Writing & Composition (3)

1. **Focus Witting: কৃত্রিম বুদ্ধিমত্তা (AI) দক্ষতা ও নৈতিকতা (বাংলা)** *[Senior Officer (IT) Date: 17 October 2015 Full Marks: 200 Time: 2 hours [bitbox it book 229]]*

   Answer:
   **কৃত্রিম বুদ্ধিমত্তা (AI): দক্ষতা ও নৈতিকতা**

   **ভূমিকা**
   কৃত্রিম বুদ্ধিমত্তা বা Artificial Intelligence (AI) হলো সেই প্রযুক্তি যা যন্ত্র ও কম্পিউটারকে এমন কাজ করতে দেয় যার জন্য সাধারণত মানুষের বুদ্ধি লাগে। AI ব্যবস্থা ডেটা থেকে শেখে, প্যাটার্ন চিনতে পারে এবং জটিল সমস্যার সমাধানে সিদ্ধান্ত নেয়। আজ এটি চতুর্থ শিল্পবিপ্লবের মূল চালিকাশক্তি।

   **AI কীভাবে কাজ করে**
   - **ডেটা সংগ্রহ:** বিপুল পরিমাণ ছবি, লেখা বা সেন্সরের তথ্য জোগাড় করা হয়।
   - **প্রক্রিয়াকরণ ও শেখা:** অ্যালগরিদম সেই ডেটা বিশ্লেষণ করে প্যাটার্ন খুঁজে বের করে।
   - **মডেল প্রশিক্ষণ:** মডেল নিজের ভেতরের সেটিংস ঠিক করে পূর্বাভাস উন্নত করে; ডেটা যত বেশি, নির্ভুলতা তত বেশি।
   - **সিদ্ধান্ত গ্রহণ:** শেখা জ্ঞান নতুন তথ্যের উপর প্রয়োগ করা হয়।
   - **প্রতিক্রিয়া ও উন্নতি:** ফলাফল যাচাই করে মডেল আরও ভালো হয়।

   **দক্ষতা — AI যেভাবে কাজ সহজ করে**
   - **পুনরাবৃত্তিমূলক কাজ স্বয়ংক্রিয় করে**, ফলে সময় ও শ্রম দুটোই বাঁচে।
   - **বিশাল ডেটা বিশ্লেষণ করে** দ্রুত ও তথ্যভিত্তিক সিদ্ধান্ত নিতে সাহায্য করে।
   - **ব্যক্তিভিত্তিক সেবা ও সুপারিশ** দিতে পারে।
   - **২৪ ঘণ্টা বিরতিহীনভাবে** কাজ করতে পারে।

   **প্রয়োগক্ষেত্র**
   - **স্বাস্থ্যসেবা:** রোগ শনাক্তকরণ, মেডিকেল ছবি বিশ্লেষণ ও চিকিৎসার পরামর্শ।
   - **ব্যাংকিং ও অর্থ:** প্রতারণা শনাক্তকরণ, ঝুঁকি বিশ্লেষণ ও ঋণ সিদ্ধান্তে সহায়তা।
   - **খুচরা ব্যবসা:** পণ্যের সুপারিশ ও মজুদ ব্যবস্থাপনা।
   - **গ্রাহকসেবা:** চ্যাটবট ও ভার্চুয়াল সহকারী।
   - **উৎপাদন:** যন্ত্রের সম্ভাব্য বিকল হওয়া আগেই আঁচ করা ও উৎপাদন সর্বোচ্চ করা।

   **নৈতিক চ্যালেঞ্জসমূহ**
   - **ডেটা ও গোপনীয়তা:** AI-এর জন্য বিপুল ডেটা দরকার, ফলে নিরাপত্তা ও ব্যক্তিগত গোপনীয়তা নিয়ে উদ্বেগ তৈরি হয়।
   - **পক্ষপাত (Bias):** প্রশিক্ষণ ডেটায় বৈষম্য থাকলে AI-ও অন্যায্য বা ভুল ফল দেয় — যেমন নির্দিষ্ট জনগোষ্ঠীর চাকরির আবেদন বাতিল করা।
   - **স্বচ্ছতার অভাব:** কিছু মডেলের সিদ্ধান্ত ব্যাখ্যা করা বা বোঝা কঠিন — একে "black box" সমস্যা বলা হয়।
   - **কর্মসংস্থান হ্রাস:** স্বয়ংক্রিয়করণে কিছু পেশা কমে যেতে পারে, আবার নতুন দক্ষতার চাহিদা তৈরি হয়।
   - **নৈতিক উদ্বেগ:** স্বাস্থ্য, বিচার বা নিরাপত্তার মতো সংবেদনশীল ক্ষেত্রে প্রয়োগের আগে প্রভাব ভালোভাবে বিবেচনা করতে হয়।
   - **ভুয়া তথ্য:** Generative AI দিয়ে বিশ্বাসযোগ্য ভুয়া ছবি, ভিডিও ও সংবাদ তৈরি করে বিভ্রান্তি ছড়ানো সম্ভব।

   **দায়িত্বশীল AI ব্যবহারের উপায়**
   - সুনির্দিষ্ট ডেটা সুরক্ষা আইন ও নীতিমালা প্রণয়ন এবং কঠোরভাবে তার প্রয়োগ।
   - AI ব্যবস্থায় স্বচ্ছতা ও ব্যাখ্যাযোগ্যতা (Explainable AI) নিশ্চিত করা।
   - গুরুত্বপূর্ণ সিদ্ধান্তে মানুষের তত্ত্বাবধান (human-in-the-loop) বাধ্যতামূলক রাখা।
   - প্রশিক্ষণ ডেটা থেকে পক্ষপাত দূর করা ও নিয়মিত নিরীক্ষা করা।
   - কর্মীদের পুনঃপ্রশিক্ষণ (reskilling) দিয়ে নতুন প্রযুক্তির সঙ্গে খাপ খাওয়ানো।

   **উপসংহার**
   AI নিজে ভালোও নয়, মন্দও নয় — এটি একটি শক্তিশালী হাতিয়ার মাত্র। এর সুফল নির্ভর করে আমরা কীভাবে ব্যবহার করছি তার উপর। প্রযুক্তিগত দক্ষতা ও নৈতিক মূল্যবোধের সুষম সমন্বয়ই কেবল AI-এর নিরাপদ, ন্যায়সঙ্গত ও টেকসই বিকাশ নিশ্চিত করতে পারে।

2. **Children's addiction to smart mobile phones has become a concern in recent years. So write a letter to the editor of an English daily expressing your views on the responsible use of smart phones. (5 \times 1 = 5)** *[Bangladesh Public Service Commission Assistant Maintenance Engineer; Date: 09 February, 2024 Exam Taker: BPSC; Written [bitbox it book 329]]*

    Answer:
    To
    The Editor,
    The Daily Star, Dhaka.

    Subject: Growing concern over children's addiction to smartphones.

    Sir,

    Through your esteemed newspaper, I would like to draw the attention of parents and policymakers to the alarming rise of smartphone addiction among our children.

    The scale of the problem is no longer a guess. A Bangladesh Bureau of Statistics report found that nearly 56 per cent of children aged 5 to 17 now own a mobile phone. A study by icddr,b found that children between six and fourteen spend about 4.6 hours every day in front of smartphones, computers, gaming devices and television screens, and among school children in Dhaka the figure is close to five hours. The World Health Organization, by contrast, advises no screen time at all for children under one year and not more than one hour a day for a two-year-old.

    The harm is already visible in our homes. Doctors report that long screen hours cause sleep disorders which leave children tired and irritable the next morning, because screens used at night overstimulate the brain and disturb the normal sleep cycle. Children complain of eye strain and headaches. Hours spent sitting instead of playing outdoors weakens the body. Just as worrying is the social cost — a child absorbed in a screen slowly loses the habit of talking to family, making friends and playing in the open field.

    The answer, however, is not to snatch the phone away. Researchers in our own country have said plainly that banning technology completely is not the solution; children need to build healthy and balanced digital habits, both at home and at school. Parents should set clear screen-time limits, keep phones out of the bedroom at night, and above all control their own screen use, because a child copies what the parent does. Schools can encourage sports, reading and group activities, and teach students how to use the internet safely. Experts have also called for a national guideline on children's screen time, which our policymakers should now seriously consider.

    If we act today, we can raise a generation that uses technology wisely instead of being used by it.

    Yours sincerely,
    A Concerned Citizen
    Dhaka.

3. **Letter your younger brother about the importance of vocational training.** *[Bankers' Selection Committee Secretariat Post: Assistant Programmer; Date: 15 Feb, 2024 Exam Taker: ANZA; Post: 35 [bitbox it book 357]]*

    Answer:
    Dhaka, Bangladesh
    Date: 15 February 2024

    Dear Rafi,

    I hope this letter finds you in good health and that your studies are going well. For some time I have wanted to write to you about something that will matter a great deal to your future — vocational and technical training.

    You know that every year thousands of students finish a general degree and then wait a long time for a job. The reason is simple. A general degree gives theory, but employers today want people who can actually *do* the work from the first day. That is exactly what vocational training gives you.

    In a technical course you learn a real skill with your own hands — computer programming, electrical and electronic work, automobile mechanics, refrigeration and air conditioning, welding, garment technology, graphic design or networking. The training is practical, the course is shorter, and it costs far less than a four-year degree.

    The demand is real and it is growing. The Chairman of the Bangladesh Technical Education Board has said that the need for skilled manpower is rising in every sector, from government jobs to entrepreneurship, and that chances for higher study and for working abroad are increasing for technical graduates. At the same time our country still produces skilled workers far more slowly than industry needs, so a trained person is not competing against a crowd.

    There is also a national side to this. Most of our workers go abroad as unskilled or semi-skilled labour. The government has estimated that if each of them went as a *skilled* worker instead, our remittance earnings could rise from about ten billion US dollars a year to more than twenty billion. Your skill would not only change your own life — it would add to the country's strength.

    A technical skill also opens doors a certificate alone cannot. You can work abroad, where a skilled worker earns several times what an unskilled worker earns. You can take freelance work online. Or you can start your own small workshop and become an employer rather than a job seeker.

    My advice is simple: continue your regular studies, but join a practical vocational course alongside them. Polytechnic institutes and technical training centres across the country run courses approved by the Bangladesh Technical Education Board, and many of them offer stipends. A skill in your hands is a lifelong asset that nobody can take away from you.

    Convey my respect to our parents. Write back and let me know what you think.

    With love and best wishes,
    Your elder brother

### Software Engineering & Programming Concepts (2)

1. **A banking application requires a 4-digit PIN fo. login. If a wrong PIN is entered, an error message should be displayed. Design a test case for this scenario and explain with examples. [সম্পূর্ণ প্রশ্ন সংগ্রহ করা সম্ভব হয়নি]** *[Senior Officer (IT) Date: 17 October 2015 Full Marks: 200 Time: 2 hours [bitbox it book 229]]*

   Answer: A `test case` is a documented set of steps, inputs and expected outcomes used to check that software behaves as required. Good test cases catch defects early, when they are still cheap to fix, and they stay useful afterwards as documentation for future testing and maintenance.

   The standard fields of a test case
   - **Header:** tester name, description, prerequisites.
   - **Body:** test steps, test data, expected result, actual result.
   - **Key parameters:** Test Case ID, description, pre-condition and post-condition, test steps, test data, expected result, actual result, status (Pass/Fail), and comments.

   Test case design for a 4-digit PIN login

   | Test Case ID | Test Scenario | Input PIN | Expected Result | Status |
   |---|---|---|---|---|
   | TC_PIN_01 | Valid PIN entry | `1234` (correct) | Login successful; user dashboard opens | Pass |
   | TC_PIN_02 | Wrong PIN value | `9999` (incorrect) | Error message: "Invalid PIN. Please try again." | Pass |
   | TC_PIN_03 | Too short | `123` (3 digits) | Error message: "PIN must be exactly 4 digits." | Pass |
   | TC_PIN_04 | Too long | `12345` (5 digits) | Input rejected or limited to 4 digits | Pass |
   | TC_PIN_05 | Non-numeric characters | `12A4` or `12#4` | Error message: "PIN must contain only numbers." | Pass |
   | TC_PIN_06 | Blank input | (empty field) | Error message: "PIN is required." | Pass |
   | TC_PIN_07 | Account lockout | 3 wrong attempts in a row | "Too many attempts. Account locked for 15 minutes." | Pass |
   | TC_PIN_08 | PIN masking | any PIN typed | Digits shown as `****`, never in plain text | Pass |

   The thinking behind these cases
   The three standard design techniques explain why each row exists:
   - `Equivalence partitioning` — all wrong 4-digit PINs behave the same way, so one example (9999) stands for the whole group. Testing 9998 as well adds nothing.
   - `Boundary value analysis` — bugs hide at the edges. The valid length is exactly 4, so we test 3 (one below) and 5 (one above). That is why TC_PIN_03 and TC_PIN_04 exist.
   - `Decision table` — used when several conditions combine, for example PIN correctness together with the number of previous failed attempts.
   - Rows TC_PIN_01 is a **positive** test (valid input must succeed); the rest are **negative** tests (invalid input must be rejected cleanly, not crash).

   One case written out in full
   ```
      Test Case ID   : TC_PIN_02
      Description    : Verify that a wrong PIN is rejected
      Pre-condition  : User is on the login screen; account 0171234567 exists
      Test data      : account = 0171234567, PIN = 9999 (real PIN is 1234)
      Test steps     : 1. Enter the account number
                       2. Enter PIN 9999
                       3. Press Login
      Expected result: Login refused.
                       Message "Invalid PIN. Please try again." shown.
                       Failed-attempt counter goes from 0 to 1.
      Actual result  : (filled in by the tester during execution)
      Status         : Pass / Fail
      Comments       :
   ```

   Points to note
   - The error message must stay vague. "Invalid PIN" is fine; "this account number does not exist" would tell an attacker which account numbers are real.
   - A good test case is `repeatable` — any tester following the steps must get the same result, which is why the pre-condition and the exact test data are written down.

2. **(c) What are the main components of flowchart? [5 marks]** *[Bangladesh Public Service Commission Assistant Maintenance Engineer; Date: 09 February, 2024 Exam Taker: BPSC; Written [bitbox it book 334]]*

    Answer: A `flowchart` is a visual representation of an algorithm or process. It uses shapes and arrows to show the sequence of steps. Because the shapes are standard, anyone can read the logic without knowing the programming language. Flowcharts are used in software development, business process modelling and engineering.

    Main components (symbols)

    | Symbol | Name | Meaning |
    |---|---|---|
    | Oval | Terminal / Terminator | Marks `Start`, `Stop` or halt. It is the first and the last symbol of every flowchart. |
    | Parallelogram | Input / Output | Input taken from a device, or output displayed on a device. |
    | Rectangle | Action / Process | An arithmetic operation or some other specific action. |
    | Diamond | Decision | A yes/no or true/false branch point. |
    | Small circle | On-page connector | Continues the chart elsewhere on the **same** page, so long lines are avoided. |
    | Pentagon | Off-page connector | Continues the chart on a **different** page. |
    | Arrows | Flow lines | Show the order of execution and the direction of control. |

    Rules for drawing a correct flowchart
    ```
       1. Begin with a Start symbol.
       2. End with an End symbol.
       3. Connect every symbol with arrow lines.
       4. Give each decision two or more distinct outcomes.
       5. Flow generally runs top-to-bottom or left-to-right.
    ```

    Worked example — display the larger of two numbers
    ```
            ( Start )
                |
         / Input num1 /
                |
         / Input num2 /
                |
         +----------------+
         | Is num1 > num2?|------ False ------+
         +----------------+                   |
                | True                        |
       / Display num1 /              / Display num2 /
                |                            |
                +-------------+--------------+
                              |
                          ( Stop )
    ```
    Reading it: the program starts, reads two numbers, tests whether `num1` is bigger, prints whichever is larger, and stops.

    Advantages of a flowchart
    - **Simplifies complex processes and algorithms**, so other people can understand them easily.
    - **Acts as a universal visual language** across teams, which reduces miscommunication.
    - **Documents standard procedures and workflows**, which is very useful when training new employees.

    Points to note
    - A common exam mistake is putting a condition inside a rectangle. A condition always goes in a `diamond`, because only the diamond has more than one way out.
    - Flowcharts work well for small algorithms. For a large program they become too big to read, which is why `pseudocode` and `UML` diagrams are preferred at that scale.

### Algorithms & Problem Solving (2)

1. **The cost of a stock on each day is given in an array, find the max profit that you can make by buying and selling in those days For example, if the given array is \{100, 180, 260, 310, 40, 535, 695\}, the maximum profit can be earned by buying on day 0, and selling on day 3. Again buy on day 4 and sell on day 6. If the given array of prices is sorted in decreasing order, then profit cannot be earned at all.** *[ICB - Standard Aptitude Test (SAT) Post: Assistant Programmer; Date: 01 January 2024 Exam taker: FBS, DU; Time: 1.00 Hours [bitbox it book 323]]*

    Answer: The important words in the question are **"buying and selling in those days"** — any number of transactions is allowed, as long as you sell what you bought before buying again. You cannot hold two stocks at the same time. So we do not need to find one big rise; we can collect **every** rise.

    Understanding the example
    ```
       Day    :   0     1     2     3     4     5     6
       Price  : 100   180   260   310    40   535   695
                 \_____ rising _____/     \___ rising ___/
                     buy        sell       buy       sell
    ```
    - Transaction 1: buy on day 0 at 100, sell on day 3 at 310 -> profit = `310 - 100 = 210`
    - Transaction 2: buy on day 4 at 40, sell on day 6 at 695 -> profit = `695 - 40 = 655`
    - **Total maximum profit = 210 + 655 = 865**

    Approach 1 — valley and peak
    Scan from left to right. Find each `valley` (a local minimum, where prices start rising) and the `peak` that follows it (where prices stop rising). Add every peak minus its valley.
    ```
       valley 100 (day 0)  ->  peak 310 (day 3)   = 210
       valley  40 (day 4)  ->  peak 695 (day 6)   = 655
                                            total = 865
    ```

    Approach 2 — greedy one pass (simpler to code)
    **Key insight:** profit comes only from price increases. If the price rises from one day to the next, treat that as buying the day before and selling the day after. Adding up every small upward move gives exactly the same total as buying at each valley and selling at each peak, because every rise between a valley and its peak is counted.
    ```
       One long hold : 310 - 100 = 210
       Day by day    : (180-100) + (260-180) + (310-260)
                     =    80     +    80     +    50     = 210    same!
    ```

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

    Dry run

    | Day pair | Price change | Profit so far |
    |---|---|---|
    | 0 → 1 | 100 → 180 (+80) | 80 |
    | 1 → 2 | 180 → 260 (+80) | 160 |
    | 2 → 3 | 260 → 310 (+50) | 210 |
    | 3 → 4 | 310 → 40 (−270) | 210 (skipped) |
    | 4 → 5 | 40 → 535 (+495) | 705 |
    | 5 → 6 | 535 → 695 (+160) | **865** |

    Complexity
    - Time: `O(n)` — one pass through the array.
    - Space: `O(1)` — only one variable is kept.

    Points to note
    - If the prices are sorted in **decreasing** order, no `price[i] > price[i-1]` ever happens, so the loop adds nothing and the answer is `0` — exactly as the question states. For input `{4, 2}` the answer is 0.
    - This works **only** because unlimited transactions are allowed. If the question allowed just **one** buy and **one** sell, the greedy sum would be wrong; you would instead track the lowest price seen so far and the best single difference.
    - The brute-force method tries every valid buy-sell pair and recurses on the rest. It runs in `O(2ⁿ)`, so it is useless for large input.

2. **You have 1Gb data, but your computer can handle 64 kb data at a time. No how can you sort them. Explain your answer and write the pseudocode of the sorting code.** *[National Skills Development Authority – NSDA Post: Programmer; Date: 10 March, 2024 Exam Taker: NSDA; Total:90 GK:60, T:30 [bitbox it book 376]]*

    Answer: The data (1 GB) is far bigger than the memory available (64 KB), so no ordinary sorting algorithm will work — we cannot even load the array. The standard solution is `External Merge Sort`, used whenever data does not fit into the main memory of the computer and must stay on slower external storage such as a hard disk.

    Why normal sorting fails
    ```
       Data in file : 1 GB  = 1,048,576 KB
       RAM usable   :        64 KB
       Chunks       : 1,048,576 / 64 = 16,384 chunks
    ```
    QuickSort and MergeSort assume the whole array is in memory. Here only 1/16384 of it fits, so the algorithm must be rebuilt around reading and writing the disk.

    Phase 1 — sorting phase (creating runs)
    - Read at most `run_size` elements at a time — a chunk that fits in RAM, here 64 KB.
    - Sort that chunk in memory with any fast in-memory algorithm.
    - Write the sorted chunk back to disk as a temporary file called a `run`.
    - Repeat until the input is finished. We now have **16,384 sorted runs**, each 64 KB.

    Phase 2 — merge phase (k-way merge)
    - The runs are already sorted, so they can be merged by repeatedly taking the smallest front element across all of them.
    - A `min-heap` of size k holds one entry per run: a pair of `(value, run index)`.
    - Each step pops the smallest entry, writes it to the output, reads the next value from **that same run**, and pushes it back into the heap.
    - Each run needs only a small read buffer, so the merge never holds all the data in memory.
    - If there are more runs than can be opened at once, the merge runs in several passes: 100 runs become 10 larger runs, then those become one sorted file.

    Algorithm steps
    ```
       1. Read the input in chunks of run_size
       2. Sort each chunk in memory, write it to a temporary run file
       3. Open all run files
       4. Push the first element of each run into a min-heap, tagged with its run index
       5. While the heap is not empty:
             pop the minimum, write it to the output,
             read the next element from that run, push it if one exists
       6. Close all files
    ```

    Pseudocode
    ```text
    function ExternalMergeSort(inputFile, run_size = 64KB, k):
        // Phase 1 : create sorted runs
        runs = []
        while not EOF(inputFile):
            chunk = readElements(inputFile, run_size)
            sortInMemory(chunk)
            runs.append(writeToTempFile(chunk))

        // Phase 2 : k-way merge, repeated until one run is left
        while length(runs) > 1:
            newRuns = []
            for each group of k runs in runs:
                minHeap = createMinHeap()
                for each runFile in group:
                    minHeap.push(readNext(runFile), runFile)

                outFile = createTempFile()
                while not minHeap.isEmpty():
                    minVal, runFile = minHeap.popMin()
                    writeToBuffer(outFile, minVal)
                    if not EOF(runFile):
                        minHeap.push(readNext(runFile), runFile)
                flushBuffer(outFile)
                newRuns.append(outFile)
            runs = newRuns

        return runs[0]
    ```

    Small worked merge, by hand
    ```
       Run 1 : 2  7  9
       Run 2 : 1  5  8
       Run 3 : 3  4  6

       heap holds the front of each run -> {2, 1, 3}, smallest is 1
       output : 1          heap -> {2, 5, 3}, smallest is 2
       output : 1 2        heap -> {7, 5, 3}, smallest is 3
       output : 1 2 3      ... and so on

       final  : 1 2 3 4 5 6 7 8 9
    ```

    Complexity
    - Run creation costs about `N log(run_size)` comparisons; the k-way merge costs about `N log(k)`.
    - Total: `N log(run_size) + N log(k) = O(N log N)`.
    - Auxiliary memory: `O(run_size)` — only 64 KB, which is the whole point.

    Points to note
    - Disk access is thousands of times slower than RAM, so external sorting is really judged by the **number of disk passes**, not by comparisons. Raising `k` (merging more runs per pass) cuts the number of passes.
    - Always read and write in large blocks through buffers. Reading one record at a time would make it unusably slow.
    - This is exactly how a database sorts a table bigger than memory, for example to run `ORDER BY` on a huge table.

### Database Concepts (1)

1. **What is trigger, explain with example. Why trigger needed?** *[ICB Asset Management Company Ltd Assistant Programmer; Date: 01 January 2024 Exam taker: FBS, DU; Marks: Non:50 Tech:50 [bitbox it book 322]]*

    Answer: A `trigger` is a stored procedure that runs **automatically** when an `INSERT`, `UPDATE` or `DELETE` happens on a table. Nobody calls it — the database fires it by itself. It is used to automate actions and to help keep data consistent. That is the difference from an ordinary stored procedure, which must be called.

    The syntax names the trigger, sets the timing (`BEFORE` or `AFTER`), sets the event, names the target table, and runs its body `FOR EACH ROW`.
    ```
       CREATE TRIGGER <name>
       {BEFORE | AFTER} {INSERT | UPDATE | DELETE} ON <table>
       FOR EACH ROW
       BEGIN
           ... the action ...
       END;
    ```
    - `BEFORE` triggers suit **validation or changing a value** before it is stored.
    - `AFTER` triggers suit **logging, or updating another table**, once the row is already written.
    - Inside the body, `OLD.column` is the value before the change and `NEW.column` the value after.

    Types of trigger
    - `DML triggers` — fire on INSERT, UPDATE, DELETE. These are the common ones.
    - `DDL triggers` — fire on CREATE, ALTER, DROP, used to protect the schema.
    - `Logon triggers` — fire when a user connects, used for session auditing.

    Example 1 — stamp the update time automatically (BEFORE UPDATE)
    ```sql
    CREATE TRIGGER update_timestamp
    BEFORE UPDATE ON users
    FOR EACH ROW
    BEGIN
        SET NEW.updated_at = CURRENT_TIMESTAMP;
    END;
    ```
    The application never sets `updated_at`; the trigger fills it on every update.

    Example 2 — keep an audit history (AFTER UPDATE)
    ```sql
    CREATE TRIGGER trg_employee_audit
    AFTER UPDATE ON Employee
    FOR EACH ROW
    BEGIN
        INSERT INTO Employee_Audit(emp_id, old_salary, new_salary, changed_at)
        VALUES (OLD.emp_id, OLD.salary, NEW.salary, NOW());
    END;
    ```
    ```
       Employee before :  emp_id = 7,  salary = 50000

       Command         :  UPDATE Employee SET salary = 60000 WHERE emp_id = 7;

       Employee after  :  emp_id = 7,  salary = 60000
       Employee_Audit  :  emp_id = 7, old_salary = 50000,
                          new_salary = 60000, changed_at = 2025-01-01 10:30
    ```
    The user wrote **one** UPDATE, yet **two** tables changed. The second change was the trigger's work.

    Example 3 — reject invalid data (BEFORE INSERT, Oracle style)
    ```sql
    CREATE TRIGGER validate_grade
    BEFORE INSERT ON student_grades
    FOR EACH ROW
    BEGIN
       IF :new.grade < 0 OR :new.grade > 100 THEN
          RAISE_APPLICATION_ERROR(-20001, 'Invalid grade value.');
       END IF;
    END;
    ```

    Why triggers are needed
    - **Enforcing complex business rules** that a simple `CHECK` constraint cannot express — for example, "a new salary may not be more than double the old one".
    - **Automatic audit logging** — a permanent record of who changed what and when, without trusting every application to remember.
    - **Data synchronisation** — automatically updating a related table, such as reducing `stock_quantity` when a sale row is inserted.
    - **Preventing invalid transactions** — a `BEFORE` trigger can reject the operation outright.
    - **Guaranteed to run** — because the rule lives in the database, it applies to every application, every script and every manual query. An application-level check can be bypassed by connecting with a SQL client; a trigger cannot.

    Points to note
    - **The dialects differ.** MySQL writes `NEW.col` and `SET`; Oracle writes `:new.col` and raises errors with `RAISE_APPLICATION_ERROR`; SQL Server uses `RAISERROR` with `INSERTED`/`DELETED` tables. Always say which database you are writing for.
    - **Never let a trigger update the same table it fires on.** An `AFTER INSERT ON Student` that runs `UPDATE Student` causes recursion, and MySQL rejects it outright. Use a `BEFORE` trigger with `SET NEW.col` instead.
    - Triggers are invisible to someone reading only the application code, so document every one. They also slow down every INSERT, UPDATE and DELETE on that table.

### General Knowledge & Trivia (1)

1. **ক) Deep Blue কী?** *[Bangladesh Public Service Commission Assistant Maintenance Engineer; Date: 09 February, 2024 Exam Taker: BPSC; Written [bitbox it book 331]]*
খ) Android কী? __(Bangladesh Public Service Commission Assistant Maintenance Engineer; Date: 09 February, 2024 Exam Taker: BPSC; Written) [bitbox it book 331]__

গ) Vitamin D এর ঘাটতি মানবদেহে কী ধরনের প্রভাব ফেলে? __(Bangladesh Public Service Commission Assistant Maintenance Engineer; Date: 09 February, 2024 Exam Taker: BPSC; Written) [bitbox it book 331]__

    Answer:
    **(ক) Deep Blue**
    - Deep Blue ছিল `IBM`-এর তৈরি একটি দাবা খেলার সুপারকম্পিউটার — কৃত্রিম বুদ্ধিমত্তার ইতিহাসে একটি মাইলফলক।
    - It worked by `brute-force search`: it examined roughly 200 million chess positions per second, looked many moves ahead using the minimax algorithm with alpha-beta pruning, and scored each position with a hand-tuned evaluation function. It did **not** learn from data the way modern AI does.
    - ১৯৯৬ সালে ফিলাডেলফিয়ায় প্রথম ম্যাচে বিশ্বচ্যাম্পিয়ন `Garry Kasparov` ৪–২ ব্যবধানে Deep Blue-কে হারিয়ে দেন।
    - পরের বছর, **মে ১৯৯৭**-এ নিউইয়র্কে উন্নত সংস্করণ Deep Blue ছয় খেলার ম্যাচে Kasparov-কে **৩½–২½** ব্যবধানে হারায়। (Kasparov প্রথম খেলা জেতেন, Deep Blue দ্বিতীয় ও ষষ্ঠ খেলা জেতে, বাকি তিনটি ড্র হয়।)
    - **তাৎপর্য:** টুর্নামেন্টের নিয়মে অনুষ্ঠিত ম্যাচে এটিই ছিল প্রথমবার যখন কোনো কম্পিউটার কোনো বর্তমান বিশ্বচ্যাম্পিয়নকে হারাল। এটি দেখিয়ে দিল, নির্দিষ্ট একটি কাজে যন্ত্র মানুষের চেয়েও ভালো করতে পারে।

    **(খ) Android**
    - Android হলো `Linux kernel`-ভিত্তিক একটি ওপেন সোর্স মোবাইল অপারেটিং সিস্টেম, যা মূলত টাচস্ক্রিন ডিভাইস — স্মার্টফোন ও ট্যাবলেটের জন্য তৈরি।
    - এটি প্রথমে তৈরি করে `Android Inc.`, এবং **২০০৫ সালে Google** প্রতিষ্ঠানটি কিনে নেয়।
    - ২০০৭ সালের শেষ দিকে `Open Handset Alliance` গঠনের ঘোষণা আসে — হার্ডওয়্যার ও সফটওয়্যার কোম্পানিগুলোর একটি জোট। এই জোটের প্রথম পণ্যই ছিল Android, যা Linux kernel version 2.6-এর উপর তৈরি।
    - **মূল বৈশিষ্ট্য:** ওপেন অ্যাপ্লিকেশন ফ্রেমওয়ার্ক, `Dalvik` virtual machine, ইন্টিগ্রেটেড ব্রাউজার, ডেটা রাখার জন্য `SQLite`, এবং multi-touch সুবিধা।
    - অ্যাপ সাধারণত `Java` (এবং বর্তমানে `Kotlin`) ভাষায় লেখা হয় এবং Google Play Store থেকে বিতরণ করা হয়।
    - ওপেন সোর্স হওয়ায় যেকোনো নির্মাতা এটি ব্যবহার করতে পারে — এ কারণেই এটি বিশ্বে সবচেয়ে বেশি ব্যবহৃত মোবাইল অপারেটিং সিস্টেম। স্মার্ট টিভি, স্মার্টওয়াচ ও গাড়ির সিস্টেমেও এর সংস্করণ চলে।

    **(গ) Vitamin D-এর ঘাটতির প্রভাব**
    - ভিটামিন D-এর প্রধান কাজ হলো অন্ত্র থেকে `ক্যালসিয়াম` শোষণে সাহায্য করা। ঘাটতি হলে ক্যালসিয়াম শোষণ **প্রায় ৩৫% থেকে কমে ১৫%-এ** নেমে আসে। তখন শরীর হাড় থেকে ক্যালসিয়াম টেনে নেয়, ফলে হাড় নরম ও দুর্বল হয়ে পড়ে এবং ভাঙার ঝুঁকি বাড়ে।
    - **শিশুদের ক্ষেত্রে — Rickets (রিকেটস):** হাড়ে ব্যথা, দাঁড়ানো ও হাঁটতে দেরি হওয়া, ঘন ঘন পড়ে যাওয়া, বৃদ্ধি ব্যাহত হওয়া। পরে পায়ের হাড় ধনুকের মতো বেঁকে যায় (bow legs), পিঠে ব্যথা হয় এবং শিশুর মাথার পেছনের খুলি নরম থাকে, চাপ দিলে দেবে যায়। এই বিকৃতি অনেক সময় **স্থায়ী** হয়ে যায়।
    - **বয়স্কদের ক্ষেত্রে — Osteomalacia:** হাড়ে ও মাংসপেশিতে ব্যথা, মাংসপেশি দুর্বল হয়ে যাওয়া, এবং সামান্য আঘাতেই হাড় ভেঙে যাওয়ার ঝুঁকি। লক্ষণগুলো অস্পষ্ট হওয়ায় একে `Osteoporosis` থেকে আলাদা করা কঠিন হয়।
    - **অন্যান্য প্রভাব:** রক্তে ক্যালসিয়ামের মাত্রা কমে যাওয়া (hypocalcaemia), রোগ প্রতিরোধ ক্ষমতা হ্রাস, অবসাদ ও ক্লান্তি, এবং পড়ে যাওয়ার ঝুঁকি বৃদ্ধি।
    - **উৎস ও প্রতিরোধ:** সূর্যের আলো (ত্বকে সরাসরি রোদ লাগলে শরীর নিজেই ভিটামিন D তৈরি করে — তাই একে "sunshine vitamin" বলা হয়), চর্বিযুক্ত মাছ, ডিমের কুসুম, কলিজা ও ভিটামিন D-সমৃদ্ধ দুধ। প্রয়োজনে চিকিৎসকের পরামর্শে সাপ্লিমেন্ট নেওয়া যায়।

### Digital Communication & Modulation (1)

1. **Draw bit error rate curve and comparison between BER and SNR and QPSK with explained.** *[North-West Power Generation Company Limited Assistant Manager (ICT); Date: 24 Feburary, 2024 Exam taker: BUET; GK:60, Written:40 [bitbox it book 373-374]]*

    Answer: `Bit Error Rate (BER)` is the simplest way to measure how good a digital link is. It is the fraction of bits that arrive wrong:
    ```
       BER = (number of bits received in error) / (total number of bits sent)
    ```
    If 1,000,000 bits are sent and 10 arrive wrong, BER = 10 / 1,000,000 = `10⁻⁵`. **Lower is better.** Voice calls can tolerate about 10⁻³, while data links usually need 10⁻⁶ or better.

    `SNR (Signal-to-Noise Ratio)` is how strong the wanted signal is compared with the background noise, measured in dB. In digital communication the more precise quantity is `Eb/N0` — energy per bit divided by noise power density.

    The BER curve, and how BER relates to SNR
    - The two move in **opposite directions**. As `Eb/N0` rises, the receiver can tell a 0 from a 1 more easily, so BER falls.
    - The fall is not gradual but very steep, which is why the curve is called a `waterfall curve`. Near the knee of the curve a gain of only a few dB improves BER by whole orders of magnitude.
    ```
       BER (log scale)
       10^-1 |*                 <- about 7.9 x 10^-2 at 0 dB
             | *
       10^-2 |  *
             |   *
       10^-3 |    *
             |     *     <- waterfall region: a few dB of Eb/N0
       10^-4 |      *        changes BER enormously
             |       *
       10^-5 |        *
             |         *
       10^-6 |          *      <- about 3.9 x 10^-6 at 10 dB
             +----------------------------- Eb/N0 (dB)
             0   2   4   6   8   10   12
    ```
    Reading the curve for QPSK: at 0 dB the bit error probability is roughly `7.9 × 10⁻²` (about 1 bit in 13 is wrong — unusable). By 10 dB it has fallen to about `3.9 × 10⁻⁶`. Below roughly 6 dB the link is too noisy to be useful; far above the knee, extra transmit power buys very little.

    QPSK (Quadrature Phase Shift Keying)
    - In QPSK the carrier takes **four different phases**, usually 45°, 135°, 225° and 315°. Each phase stands for a different **pair** of bits, so **one symbol carries 2 bits**.
    ```
                      Q
                      |
            01  *     |     *  00
                      |
         -------------+-------------  I
                      |
            11  *     |     *  10
                      |
         four constellation points, each a 2-bit symbol
    ```
    - Bit error probability in an AWGN channel, with Gray coding: `Pb = Q(√(2·Eb/N0))`
    - Symbol error probability: `Ps = 2·Q(√(2·Eb/N0))` — twice the bit error rate.

    Comparison with BPSK

    | Point | BPSK | QPSK |
    |---|---|---|
    | Phases used | 2 | 4 |
    | Bits per symbol | 1 | 2 |
    | Bandwidth efficiency | 1 bit/s/Hz | 2 bit/s/Hz |
    | BER for the same Eb/N0 | Same | Same |
    | Receiver complexity | Simpler | More complex |

    Points to note
    - The headline result: **QPSK sends twice the data of BPSK in the same bandwidth, with no loss in bit error rate for a given Eb/N0.** With Gray-coded mapping the QPSK and BPSK BER curves lie exactly on top of each other. This is why QPSK is used in satellite links, LTE and cable systems.
    - The catch is in the *symbol* error rate, not the bit error rate. QPSK's four points sit closer together, so symbol errors are twice as likely. The **bit** error rate stays equal only because of `Gray coding` — neighbouring constellation points differ by just one bit, so a typical symbol mistake costs only one wrong bit.
    - Going further to 8-PSK or 16-QAM packs more bits into each symbol but needs a higher Eb/N0 for the same BER. This is the permanent trade-off in digital modulation: **bandwidth efficiency versus power efficiency.**

## Artificial Intelligence & Expert Systems (9)

1. **What is Artificial Intelligence?** *[Mongla Port Authority Assistant Programmer 2023 compact it 573 (ET: N/A)]*

Answer: `Artificial Intelligence (AI)` is technology that lets machines and computers perform tasks that normally need human intelligence. AI systems learn from data, recognise patterns, and make decisions to solve complex problems.

   ![A layered diagram showing artificial intelligence as the outermost circle, machine learning inside it, and deep learning as the innermost circle](images/ai-ml-dl-gfg.webp)

   *AI is the whole field; machine learning and deep learning sit inside it. (Diagram: GeeksforGeeks, "AI vs Machine Learning vs Deep Learning".)*

   How an AI system works
   - **Data collection** — the system gathers large datasets such as images, text or sensor readings. A cat-recognition system starts with labelled cat photos.
   - **Processing and learning** — algorithms analyse the data and find the patterns, such as which features make a cat a cat.
   - **Model training** — the model adjusts its internal settings to improve its predictions. More data generally makes it more accurate.
   - **Decision making** — the trained model applies what it learned to new input, such as deciding whether an unseen photo contains a cat.
   - **Feedback and improvement** — the system refines itself from feedback. In reinforcement learning this takes the form of rewards and penalties.

   Types of AI — **by capability**
   - `Narrow AI` — built for one specific task, such as speech recognition or a recommendation system. **All AI in use today is of this kind.**
   - `General AI` — a theoretical system that could do human-like intellectual work across many different areas.
   - `Superintelligent AI` — a hypothetical system that would go beyond humans in reasoning and decision making.

   Types of AI — **by functionality**
   - `Reactive machines` — respond only to the current input and store no past experience.
   - `Limited memory` — use past data and observations to inform future decisions. Most modern AI sits here.
   - `Theory of mind` — a theoretical system that could understand emotions, beliefs and intentions.
   - `Self-aware AI` — a hypothetical system conscious of its own existence.

   Main branches
   - `Machine learning (ML)` — systems learn from data and improve without being explicitly programmed.
   - `Generative AI` — creates new text, images, audio and video from patterns learned in huge datasets.
   - `Natural language processing (NLP)` — understands, interprets and generates human language. It powers translation, sentiment analysis, chatbots and voice assistants.
   - Common model types: neural networks (image, speech and pattern recognition), decision trees (classification and prediction), and large language models (generating and summarising text).

   Real-world applications
   - **Healthcare** — disease detection, medical image analysis, treatment recommendations.
   - **Retail** — product recommendations and stock management.
   - **Customer service** — chatbots and virtual assistants.
   - **Manufacturing** — predicting equipment failure and improving production.
   - **Finance** — fraud detection, risk analysis and decision support.
   - A simple everyday example is a spam filter: it reads an incoming email, compares it with the patterns learned from earlier emails, and decides inbox or spam.

   Advantages and disadvantages

   | Advantages | Disadvantages |
   |---|---|
   | Automates repetitive work, saving time and effort | Needs huge data, raising privacy and security concerns |
   | Analyses large data for faster, better decisions | Biased training data gives unfair or wrong results |
   | Personalises recommendations and services | Some models are hard to interpret or explain |
   | Can work continuously, round the clock | Automation may remove some jobs |

   Points to note
   - AI is the **widest** term. Machine learning is one way of achieving AI (learning from data), and deep learning is one way of doing machine learning (many-layered neural networks). Examiners often want this nesting: `AI ⊃ ML ⊃ DL`.

   Where AI, ML and DL sit
   ![Three nested circles: artificial intelligence as the outermost, machine learning inside it, and deep learning inside that](images/ai-ml-dl-gfg.webp)

   *Artificial intelligence is the broad goal of making machines behave intelligently — reasoning, planning, perceiving, understanding language. **Machine learning** is the subset that gets there by learning from data, and **deep learning** is the subset of machine learning that uses multi-layer neural networks. (Diagram: GeeksforGeeks, "AI vs Machine Learning vs Deep Learning".)*

2. **An artificial intelligence is an agent is an entity that continuously revious its enviornment.....** *[BPDB Assistant Engineer (CSE) 24.02.2023 compact it 449 (ET: BUET)]*

Answer: The question is `incomplete` — the sentence was cut off in the paper. It is the standard definition of an `intelligent agent`, given below with an explanation.

   The complete definition
   ```
      An AI agent is a software system that PERCEIVES its environment,
      PROCESSES the information, and TAKES ACTIONS to achieve specific
      goals. It operates with some degree of autonomy.
   ```
   The agent gathers information through `sensors`, inputs or APIs, and an action module carries the decision out in the real world — for example a robot vacuum moving to clean an area.

   Structure of an agent

   ![A simple reflex agent: the environment supplies percepts to the agent's sensors, the agent works out what the world is like now, condition-action rules decide what action to do now, and actuators carry the action back out into the environment](images/ai-agent-gfg.webp)

   *The perceive–decide–act loop every intelligent agent runs. (Diagram: GeeksforGeeks, "Agents in Artificial Intelligence".)*

   - `Percept` — what the agent senses at one moment. `Percept sequence` — everything it has sensed so far.
   - `Agent function` — the rule that maps that percept sequence to an action.
   - `Actuator` — the part through which the agent acts on the environment.
   - The loop never stops: sense, decide, act, sense again.

   **Rationality**: a rational agent chooses actions that maximise the expected outcome, using both current and past information. Rational is **not** the same as all-knowing — an agent that does the best it can with the information available is rational even if the result turns out badly.

   Types of agent (increasing capability)
   - `Simple reflex agents` — act only on the current perception, using condition-action rules. No memory, no internal model. They work best in fully observable, predictable environments. **Example:** traffic lights on a fixed timer.
   - `Model-based reflex agents` — keep an internal model of the environment, work out missing details from partial observations, and combine the current input with stored context. **Example:** a robot vacuum that maps rooms and tracks which areas it has cleaned.
   - `Goal-based agents` — choose actions by judging how well each one moves them towards a goal. They use search and planning, think about future consequences, and explore several routes. **Example:** a logistics agent working out the best delivery path.
   - `Utility-based agents` — use a `utility function` to measure how good each outcome is, and pick the action with the best expected result. This matters under uncertainty and trade-offs. **Example:** a portfolio agent weighing risk against return.
   - `Learning agents` — improve over time using feedback from past actions to update their internal model. They can build new knowledge instead of relying on fixed rules. **Example:** a customer-service chatbot that gets better with experience.
   - Two more are worth naming: `hierarchical agents` (planning at a high level, executing at a low level) and `multi-agent systems` (several agents cooperating or competing).

   PEAS — how any agent is specified
   ```
      Self-driving taxi :
         P: safety, speed, legality, comfort   E: roads, traffic, weather
         A: steering, brake, accelerator       S: camera, LIDAR, GPS
   ```

   Points to note
   - Complex or unpredictable environments are the general weakness of agents. A simple reflex agent in particular fails as soon as the environment stops being fully observable.

3. **Write PEAS for (a) Auto taxi (b) Automatic clinical test.** *[BIWTA Assistant Engineer (CSE) 24.02.2023 compact it 457 (ET: BUET)]*

Answer: `PEAS` is the standard way to describe the `task environment` of an agent. It states what success means, what the agent interacts with, and how it perceives and acts. It is always the first step in designing an agent, because you cannot build one before you know what counts as success.

   What each letter means
   - `Performance measure` — the criteria for judging how well the agent carries out its task.
   - `Environment` — the setting the agent operates in. The agent takes perceptual input from it and acts upon it.
   - `Actuators` — the means by which the agent acts on the environment. For a human being, the hands and legs.
   - `Sensors` — the means by which the agent takes input from the environment. For a human being, the eyes, ears and nose.

   | PEAS | (a) Auto taxi | (b) Automatic clinical test |
   |---|---|---|
   | Performance measure | Safe, fast, legal and comfortable trip; maximise profit | Healthy patient, correct diagnosis, minimum cost, no lawsuits |
   | Environment | Roads, other traffic, pedestrians, customers, weather | Patient, hospital, staff, lab samples |
   | Actuators | Steering, accelerator, brake, gear, signal, horn, display | Screen display of questions, tests, diagnoses, treatments, referrals |
   | Sensors | Camera, sonar/LIDAR, speedometer, GPS, odometer, engine sensor, keyboard | Entry of symptoms, lab findings, patient's answers, test analyser readings |

   Reading the two cases
   - For the **auto taxi**, the performance measure is not one thing but several that pull against each other — driving fast cuts trip time but lowers safety and comfort. The designer must decide how to weigh them. Its environment is `partially observable` (it cannot see round a corner), `stochastic` (another driver may do anything), `sequential`, `dynamic` and `continuous` — the hardest class of environment, which is why self-driving is so difficult.
   - For the **automatic clinical test**, notice that the actuators are only a screen. The system advises; it does not operate on anyone. And an agent can never act on information its sensors cannot supply, so the choice of sensors limits everything else.

   Points to note
   - A common exam mistake is swapping actuators and sensors. Remember: **sensors take information IN, actuators push action OUT.**
   - The performance measure should be set on the **state of the environment**, not on how the agent feels about itself. Judging the taxi by "the agent is satisfied" would be useless; judging it by "passengers arrived safely and on time" is correct.

4. **Intelligence can not be measured only by intelligence test because it is related to other subjects. (True or False)** *[BCC Assistant Programmer 11.11.2023 compact it 545 (ET: N/A)]*

Answer: **True.**

   An `IQ test` measures only a narrow set of abilities — logical reasoning, pattern recognition, numerical ability, vocabulary and short-term memory. Human intelligence is far wider than that, which is why no single test can capture it.

   What an IQ test leaves out
   - `Creativity` — producing genuinely new ideas, which no multiple-choice paper can score.
   - `Emotional intelligence (EQ)` — understanding your own and other people's feelings, and handling relationships.
   - `Practical intelligence` — common sense, and solving a real problem in a messy situation.
   - `Social intelligence` — leadership, teamwork and communication.
   - `Motivation and persistence` — often a better predictor of success in life than IQ.

   Why the statement is true
   - Howard Gardner's theory of `multiple intelligences` lists several independent kinds — linguistic, logical-mathematical, spatial, musical, bodily-kinaesthetic, interpersonal, intrapersonal and naturalistic. A standard IQ test touches only the first two or three.
   - A score also depends on language, schooling and culture, so it partly measures opportunity rather than ability.
   - Intelligence shows itself differently in different fields: a brilliant musician, a gifted surgeon and a skilled negotiator may all score quite ordinarily on an IQ test.

   The same problem appears in AI
   - A machine can beat any human at chess yet fail at something a five-year-old finds easy, such as understanding a joke.
   - This is exactly why `Alan Turing` proposed judging a machine by **conversation** rather than by a numeric score. The `Turing Test` asks whether a human judge, using text only, can tell the machine from a person — a test of behaviour, not of marks.
   - It also shows why one number cannot measure intelligence in people or in machines.

5. **Machine learning is a subset of cloud computing that can be built AI-Based. (True or False).** *[BCC Assistant Programmer 11.11.2023 compact it 545 (ET: N/A)], [BCC Assistant Programmer 11.11.2023 compact it 548 (ET: N/A)]*

Answer: **False.**

   - Machine learning is a subset of `Artificial Intelligence`, **not** of cloud computing.
   - The correct nesting is `AI ⊃ Machine Learning ⊃ Deep Learning`.

   ![A layered diagram showing artificial intelligence as the outermost circle, machine learning inside it, and deep learning as the innermost circle](images/ai-ml-dl-gfg.webp)

   *The correct relationship. Cloud computing appears nowhere in this picture. (Diagram: GeeksforGeeks, "AI vs Machine Learning vs Deep Learning".)*

   Why the statement is wrong
   - `Artificial Intelligence` is the whole field of making machines behave intelligently. It includes rule-based expert systems and search algorithms that involve no learning at all.
   - `Machine Learning` is one approach **inside** AI: instead of being programmed with rules, the system learns patterns from data.
   - `Deep Learning` is one approach inside ML, using neural networks with many layers.
   - `Cloud computing` is a completely different thing — a way of **delivering** computing resources (servers, storage, GPUs) over the internet, on rent.

   The real relationship between ML and the cloud
   - The cloud is a `platform`, not a parent category. Training a large model needs expensive GPUs, so many organisations rent them from AWS, Azure or Google Cloud instead of buying them.
   - But machine learning does not **require** the cloud at all. A model can be trained on a laptop, and many models run directly on a phone or an embedded device — this is called `edge AI`.
   - So the honest version of the sentence would be: *"Cloud computing is often used to train and deploy machine learning models."* That is a relationship of convenience, not of containment.

   Points to note
   - The second half of the statement, "can be built AI-based", is fine — ML is indeed used to build AI systems. Only the words "subset of cloud computing" make the whole statement false.

   Why the statement is false
   ![Artificial intelligence, machine learning and deep learning drawn as nested subsets](images/ai-ml-dl-gfg.webp)

   ***False.** Machine learning is a subset of **artificial intelligence**, not of cloud computing. Cloud computing is a delivery model for computing resources — it is where ML is often **run**, not what ML is **part of**. (Diagram: GeeksforGeeks, "AI vs Machine Learning vs Deep Learning".)*

6. **What is the father of AI?** *[BARC Data Entry Officer 10.09.2022 compact it 703 (ET: N/A)]*

Answer: **John McCarthy** is known as the `Father of Artificial Intelligence`.

   Why he is given this title
   - In **1956** he **coined the term "Artificial Intelligence"** at the `Dartmouth Conference`, the event that officially established AI as a research field.
   - He created the `LISP` programming language in 1958. LISP handled symbols and lists rather than only numbers, which suited AI problems, and it stayed the standard AI research language for decades.
   - He developed early ideas on `time-sharing`, letting many users share one computer, and worked on formal logic for commonsense reasoning.
   - He received the `Turing Award` in 1971 for his contributions to AI.

   Do not confuse these names

   | Person | Known as | Main contribution |
   |---|---|---|
   | John McCarthy | Father of **Artificial Intelligence** | Coined the term "AI" in 1956; created LISP |
   | Alan Turing | Father of **Computer Science / AI theory** | Turing machine; the 1950 paper proposing the Turing Test; broke the Enigma cipher |
   | Charles Babbage | Father of the **Computer** | Designed the Analytical Engine |
   | Marvin Minsky | Co-founder of the MIT AI Lab | Early work on neural networks and frames |

   A short timeline to place him
   ```
      1950       Alan Turing publishes "Computing Machinery and
                 Intelligence", introducing machine intelligence
                 and the Turing Test
      1956       John McCarthy coins "Artificial Intelligence"
                 at the Dartmouth Conference -> AI becomes a field
      1950s-60s  Symbolic reasoning, logic and rule-based systems
      1970s-80s  Expert systems; then the "AI Winter" as funding
                 and expectations collapse
      1990s      Machine learning takes over - decision trees,
                 neural networks, SVMs
      2000s-10s  Deep learning breakthroughs in vision and speech
      Recent     Transformer-based GPT models, ChatGPT
   ```

   Points to note
   - Some exam papers accept Alan Turing as "the father of AI" because of the Turing Test. The safest answer is: **John McCarthy is the Father of AI; Alan Turing laid its theoretical foundation.** Writing both, with one line of reason each, protects the mark either way.

7. **(i) ‘Knowledge’ কী? Human Knowledge কে Computer এ প্রকাশ করার একটি flow diagram দেখান।** *[BPSC Assistant Network Engineer 2020 compact it 952 (ET: N/A)]*

Answer: `Knowledge` is processed information together with the rules and relationships that let a system reason about it and take a decision. `Knowledge representation (KR)` is how an AI system stores and organises real-world information so that it can reason, learn and decide. An agent can only act intelligently when it actually has relevant knowledge or prior experience.

   The usual ladder is: `data` is raw symbols, `information` is data with meaning, and `knowledge` is information a system can act upon.
   ```
      Data        : 38, 102
      Information : the patient's temperature is 102 degrees F
      Knowledge   : IF temperature > 100 THEN the patient has fever
                    -> now the system can DECIDE something
   ```

   Types of knowledge
   - `Declarative` — facts and concepts describing **what** something is. Example: the capital city of a country.
   - `Procedural` — step-by-step know-how for doing a task. Example: the steps of a sorting algorithm.
   - `Meta` — knowledge about knowledge, such as which rule tends to work best for a given kind of problem.
   - `Heuristic` — rules of thumb drawn from experience, such as a doctor narrowing down the likely diagnoses.
   - `Structural` — relationships between concepts, such as a car being a type of vehicle.

   Techniques for representing human knowledge in a computer

   | Technique | How it works | Strength | Weakness |
   |---|---|---|---|
   | `Logical representation` | Formal syntax and semantics; propositional and predicate logic draw conclusions from conditions | Precise; basis of many programming languages | Hard to use; reasoning can be slow |
   | `Semantic network` | A graph — nodes are concepts, arcs are relationships such as IS-A | Intuitive, easy to extend | Slow to search when large; no standard link names |
   | `Frame` | Slots (attributes) and their values for an object. A Book frame holds title, author, year, pages | Groups related information neatly; flexible | Inference can be inefficient; too general for complex reasoning |
   | `Production rules` | IF–THEN rules, with a rule set, a working memory of the current state, and a recognise-act cycle | Easy to read and modify | Usually does not learn from results; many active rules slow it down |

   Flow diagram — human knowledge into a computer

   ![Expert system architecture: knowledge from an expert user feeds the knowledge base, which exchanges information with the inference engine, which communicates through the user interface with a non-expert user](images/expert-system-arch-gfg.webp)

   *How an expert's knowledge becomes a machine that can answer questions. (Diagram: GeeksforGeeks, "Expert Systems".)*

   ```
      Human Expert Knowledge
               |
               v
      Knowledge Acquisition          <- interview the expert, read documents
               |                        (this work is called Knowledge Engineering)
               v
      Knowledge Representation       <- logic / semantic net / frame / rules
               |
               v
      [ Knowledge Base ]   <----->   Inference Engine   <----  User Query
                                            |
                                            v
                                     Decision / Answer
   ```

   - `Knowledge acquisition` collects facts and rules from the expert or from documents. This is usually the slowest step.
   - `Knowledge representation` converts them into a machine-readable form.
   - The `knowledge base` stores them permanently.
   - The `inference engine` applies the rules to a user query. It can work by `forward chaining` (start from known facts and move towards a conclusion — good when all the data is available at the start) or `backward chaining` (start from a hypothesis and look for facts that support it — often used in diagnosis).

8. **Who is Largely credited for breaking the German Enigma codes that provided a foundation for artificial intelligence?** *[Sadharan Bima Corporation Programmer/ AP/AME 2020 compact it 1002 (ET: DU)]*

Answer: **Alan Turing.**

   - He led the team at Bletchley Park, Britain's wartime code-breaking centre, that broke the German `Enigma` cipher during the Second World War.
   - He designed the electro-mechanical machine called the `Bombe`, which searched rapidly through possible Enigma settings and cut the time needed to read German messages from impossible to practical. Breaking Enigma is widely credited with shortening the war.
   - That work proved a machine could carry out reasoning tasks far beyond human speed, which helped lay the foundation for both computer science and artificial intelligence.

   His contributions to AI
   - The `Turing machine` (1936) — a simple mathematical model of computation that defines what a computer can and cannot compute. It is still the theoretical basis of computer science.
   - In **1950** he published *"Computing Machinery and Intelligence"*, introducing the idea of machine intelligence and proposing the `Turing Test` — also called the `imitation game`.

   How the Turing Test works
   ```
      Three take part : a human JUDGE, a human, and a MACHINE.
      The judge questions both, using TEXT ONLY, so that voice,
      face or handwriting cannot give the machine away.

      If the judge cannot reliably tell which is the machine,
      the machine passes the test.
   ```
   - The machine does **not** need to be correct — it needs to be convincing. So the test is really about imitation, not about knowledge.
   - Turing predicted that by the year 2000 a computer would fool an average interrogator for five minutes of questioning in no more than 70% of cases. No computer has met that standard.
   - To hold such a conversation a machine needs four abilities: `natural language processing`, `knowledge representation`, `reasoning` and `learning`.

   Criticisms worth knowing
   - `Chinese Room argument` — in 1980 the philosopher **John Searle** argued that a machine could pass by shuffling symbols without understanding any of them, so passing would not prove real thinking.
   - It focuses only on language and ignores perception, problem solving and decision making.
   - A judge's own bias can change the result.

   Points to note
   - Keep the two titles separate: **Alan Turing is the Father of Computer Science**, while **John McCarthy is the Father of Artificial Intelligence**. Exam questions often pair the two names to see if the candidate confuses them.

9. **What is Natural Language Processing (NLP)? Discuss its major techniques and applications.** *[Combined bank Assistant Programmer / Senior Officer (Assistant Programmer) 31-10-2026]*

   Answer: `Natural Language Processing (NLP)` is a branch of Artificial Intelligence that helps computers read, understand, interpret, and generate human language (text or speech). It combines computer science, linguistics, and machine learning.

   Major NLP Techniques
   - **Text Preprocessing:** Prepares raw text for analysis.
     - `Tokenization`: Splits text into smaller units like sentences, words, or subwords.
     - `Stop-word Removal`: Removes common low-meaning words such as "is", "the", and "and".
     - `Stemming and Lemmatization`: Reduces words to their base form (e.g., "running" $\rightarrow$ "run"; "better" $\rightarrow$ "good").
   - **Syntactic Analysis:** Checks grammar and sentence structure using `Part-of-Speech (POS) Tagging` (marking nouns, verbs, adjectives) and `Parsing` (building a grammar tree).
   - **Semantic and High-Level Analysis:**
     - `Named Entity Recognition (NER)`: Finds and labels real-world entities such as names of people, banks, dates, and places.
     - `Sentiment Analysis`: Detects whether text expresses a positive, negative, or neutral opinion.
     - `Word Embeddings & Transformers`: Converts words into numerical vectors that capture meaning and context (used in modern models like BERT and GPT).

   Major Applications
   - **Chatbots and Virtual Assistants:** Customer support bots and assistants like Siri or Alexa that understand user questions and reply naturally.
   - **Machine Translation:** Translating text or speech between languages (e.g., Google Translate).
   - **Sentiment Analysis:** Analyzing product reviews and social media posts to measure customer satisfaction.
   - **Text Summarization & Search:** Creating short summaries of long reports and improving search engines by matching meaning rather than exact keywords.
   - **Spam Filtering & Grammar Checkers:** Detecting spam emails and fixing spelling or grammar errors automatically.

## Deep Learning & Neural Networks (ANN, CNN, RNN) (8)

1. **(c) What is activation function in Deep Neural Network? What is the usability of this?** *[BPSC (Ministry of Power, Energy & Mineral Resources) Assistant Director (ICT) (CS/CSE) 29.05.2025 compact it 1353 (ET: N/A)]*

Answer: An `activation function` is applied to a neuron's weighted sum of inputs to produce its output. Its job is to introduce `non-linearity`, which is what lets the network learn complex patterns.

   - For one neuron: `output = f(w₁x₁ + w₂x₂ + ... + b)`, where `f` is the activation function.

   Usability — why a deep network cannot work without it
   - **It adds non-linearity.** This is the main reason. Without an activation function, stacked layers reduce to linear equations, so **extra depth adds nothing at all** — a 50-layer network would be no more powerful than a single layer.
   - **Real-world data is rarely linearly separable.** A non-linear function lets the network draw a *curved* decision boundary instead of only a straight line.
   - **It keeps the output in a usable range**, so values do not grow bigger and bigger layer after layer.
   - **It must be differentiable**, because backpropagation needs its derivative to adjust each weight.
   - **It gives the output layer its meaning** — sigmoid produces a probability for a yes/no answer, softmax produces probabilities across many classes.

   Common activation functions

   | Function | Formula | Output range | Typical use |
   |---|---|---|---|
   | Linear (identity) | `y = x` | (−∞, ∞) | Output layer for regression |
   | Sigmoid | `1 / (1 + e⁻ˣ)` | (0, 1) | Output for binary classification |
   | Tanh | `2 / (1 + e⁻²ˣ) − 1` | (−1, 1) | Hidden layers; zero-centred output |
   | ReLU | `max(0, x)` | [0, ∞) | Hidden layers; fast, sparse activations |
   | Leaky ReLU | `x if x > 0, else αx` (α ≈ 0.01) | (−∞, ∞) | Avoids dead neurons |
   | Softmax | turns scores into probabilities | (0, 1), sums to 1 | Output for multi-class classification |

   - `Softplus` = `log(1 + eˣ)`, range (0, ∞), plus `ELU` and `SELU`, are further options.

   Two problems worth knowing
   - `Vanishing gradient` — sigmoid can produce very small gradients, which slows learning badly in a deep network. ReLU avoids it; ELU and SELU help reduce it.
   - `Dying ReLU` — a neuron can get stuck giving zero output forever. Leaky ReLU fixes this, because its small negative slope keeps a little gradient flowing.

   How to choose
   ```
      hidden layers      -> ReLU or Leaky ReLU  (Tanh if zero-centred helps)
      binary output      -> Sigmoid
      multi-class output -> Softmax
      regression output  -> Linear
      deep networks      -> prefer the ReLU family over sigmoid and tanh,
                            which slow convergence
   ```

2. **What does the axon of neural network do?** *[BCC Assistant Programmer 11.11.2023 compact it 546 (ET: N/A)]*

Answer: The `axon` is the **output line of a neuron**. It carries the signal produced by the cell body away from that neuron and delivers it to other neurons.

   How a biological neuron works
   A biological neuron has **dendrites, a cell body (soma) and an axon**, and they communicate through electrochemical signals.
   ```
      dendrites  ->  soma (cell body)  ->  axon  ->  synapse  ->  next neuron
      (receive)      (add up signals)     (send)     (junction)
   ```
   - `Dendrites` receive incoming impulses from other neurons.
   - The `soma` adds them up. If the total crosses a threshold, the neuron "fires".
   - The `axon` is a long fibre that transmits that fired signal onward.
   - The `synapse` is the junction where an axon meets the next neuron. Biological learning happens by **changing these synaptic connections**.

   Mapping to an artificial neural network

   | Biological part | Artificial equivalent | What it does |
   |---|---|---|
   | Dendrite | Input connection | Brings `x` into the neuron |
   | Soma (cell body) | Summation function `Σ(wᵢxᵢ) + b` | Adds the weighted inputs |
   | **Axon** | **Output connection** | **Carries the activation value forward** |
   | Synapse strength | Weight `w` | Decides how strongly the signal passes |
   | Firing threshold | Bias `b` + activation function | Decides whether the neuron fires |

   So in an ANN, the axon corresponds to the **output link** that passes a neuron's activation value — multiplied by the connection weight — to the neurons of the next layer.

   ANN vs biological neural network

   | Parameter | Artificial Neural Network | Biological Neural Network |
   |---|---|---|
   | Structure | Layers: input, hidden, output | Neurons with dendrites, cell body, axon |
   | Learning | Weights adjusted by algorithms during training | Learns from experience by changing synaptic connections |
   | Data handling | Needs structured, labelled data | Handles noisy, unstructured data |
   | Processing | Digital, computation-based, fast | Electrochemical, slower, but massively parallel |
   | Adaptability | Mostly fixed after training | Continuously adapts and learns on its own |

   Points to note
   - A neuron has **many** dendrites but only **one** axon. In the same way, an artificial neuron takes many inputs but produces a single output value, which is then copied to every neuron in the next layer.
   - The axon itself does not learn — it only carries. Learning sits in the synapses (the weights).

   What the parts of a neuron do
   ![A perceptron showing weighted inputs summed and passed through an activation function to an output](images/perceptron-struct-gfg.webp)

   *In the biological analogy the **dendrites** receive signals, the cell body sums them, and the **axon** carries the result away to other neurons. In the artificial model the axon corresponds to the **output** of the neuron, fanning out to every neuron in the next layer. (Diagram: GeeksforGeeks, "Perceptron in Machine Learning".)*

3. **Write difference between machine learning and deep learning.** *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 compact it 681 (ET: N/A)]*

Answer: `Deep learning` is a **subset of machine learning** that uses neural networks with several hidden layers, which can learn complex patterns directly from raw data such as images, audio and text. Every deep learning model is a machine learning model, but not the other way round.

   The clearest single difference is **who chooses the features**:
   ```
      Machine Learning : raw data -> HUMAN picks features -> algorithm -> output
      Deep Learning    : raw data ------------------------> network ---> output
                                         (features learned inside)
   ```

   | Basis | Machine Learning | Deep Learning |
   |---|---|---|
   | Definition | Algorithms that learn from data and improve with experience | A subset of ML built on multi-layered neural networks |
   | Data dependency | Works well with small to medium datasets | Needs large datasets to learn effectively |
   | Feature engineering | Manual — experts select the features | Automatic — features learned directly from the data |
   | Training time | Faster, less resource-intensive | Slower, needs much more computation |
   | Accuracy | Depends on feature quality and the algorithm | Usually higher when enough data is available |
   | Hardware | Runs on CPUs | Often requires GPUs or TPUs |
   | Interpretability | Easy to interpret | Hard to interpret — a "black box" |
   | Examples | Spam detection, stock prediction, recommendation systems | Image classification, speech recognition, NLP |

   The same problem, both ways
   ```
      Task: decide whether a photo contains a cat

      Traditional ML : an engineer writes code to measure ear shape,
                       whisker length, fur colour ... then feeds those
                       numbers to an SVM.  Months of hand work.

      Deep Learning  : feed in the raw pixels of 1,00,000 photos.
                       Layer 1 learns edges, layer 2 learns shapes,
                       layer 3 learns ears and eyes, the last layer
                       says "cat".  No hand-written features at all.
   ```

   Which to choose
   - Use **ML** for structured, limited data, and when you must be able to explain the result.
   - Use **DL** for large unstructured datasets or complex pattern recognition.

   Points to note
   - Deep learning is **not always better**. On a small, clean, tabular dataset — which describes most banking and government data — a decision tree or logistic regression usually beats a neural network and can be explained to an auditor.

   ML against DL
   ![Artificial intelligence, machine learning and deep learning drawn as three nested circles](images/ai-ml-dl-gfg.webp)

   *The practical difference is **feature engineering**. Classical machine learning needs a human to choose and craft the features; deep learning **learns the features itself** from raw data — at the price of needing far more data and far more computing power. (Diagram: GeeksforGeeks, "AI vs Machine Learning vs Deep Learning".)*

4. **What is Deep learning?** *[BARC Data Entry Officer 10.09.2022 compact it 703 (ET: N/A)]*

Answer: `Deep learning` is a subset of machine learning that uses neural networks to learn patterns from large amounts of data, including unstructured data. It loosely imitates the neural networks of the human brain.

   - Data passes through **multiple hidden layers**, and each layer applies a non-linear transformation, so the network builds up increasingly complex representations. That stack of layers is what the word "deep" refers to.
   - Feature extraction is **automatic**, so no manual feature engineering is needed.

   ![How a convolutional neural network works: an input image passes through convolution and pooling layers that extract features, then through fully connected layers that produce the final classification output](images/cnn-working-gfg.webp)

   *A CNN learning features layer by layer from a raw image. (Diagram: GeeksforGeeks, "Introduction to Convolutional Neural Network".)*

   How the layers build up understanding
   ```
      Input    : raw pixels of a face photo
      Layer 1  : edges and lines
      Layer 2  : corners, curves
      Layer 3  : eyes, nose, mouth
      Layer 4  : the whole face
      Output   : "this is Rahim"
   ```

   Main architectures
   - `CNN` — processes grid-like data such as images, using convolutional layers to detect spatial patterns. Used for computer vision.
   - `RNN` — handles sequential data such as time series and language by carrying information across steps. Used for language modelling and speech recognition.
   - `LSTM` — a variant of RNN that fixes the vanishing gradient problem.
   - `GAN` — pairs a generator and a discriminator that compete, producing realistic data. Used for image generation, style transfer and data augmentation.
   - `Autoencoder` — an unsupervised network that compresses input into a latent representation and reconstructs it. Used for dimensionality reduction and anomaly detection.
   - `Transformer` — uses self-attention. Used for translation, text generation and sentiment analysis, and it underpins GPT and BERT.

   Applications
   - **Computer vision:** object detection and recognition, image classification, image segmentation.
   - **Natural language processing:** text generation, translation, sentiment analysis, speech recognition.
   - **Reinforcement learning:** game playing, robotics, control systems.

   Advantages and challenges

   | Advantages | Challenges |
   |---|---|
   | High accuracy on image recognition and NLP | Needs very large training data, hard to collect |
   | Learns features automatically | Computationally expensive — GPUs or TPUs needed |
   | Scales to large, complex datasets | Black-box models, hard to interpret |
   | Flexible across images, text and speech | Risk of overfitting if trained too long |

   Deep means many layers
   ![A neural network with several hidden layers between input and output](images/neural-network-gfg.webp)

   *"Deep" simply means **many hidden layers**. Each layer learns a slightly more abstract representation than the one below — edges, then shapes, then objects — which is why deep networks dominate vision, speech and language. (Diagram: GeeksforGeeks, "Artificial Neural Networks".)*

5. **What is Artificial Neural Network (ANN)? Difference between deep learning technique and Traditional machine learning technique.** *[RAKUB Maintenance Engineer (PO) 05.10.2021 compact it 856 (ET: N/A)]*

Answer: An `Artificial Neural Network (ANN)` is a computing model built from interconnected artificial neurons arranged in layers, which learn patterns from training data. ANNs are the basic building blocks of deep learning.

   ![A fully connected neural network: an input layer of three nodes, two hidden layers of four nodes each, and a single output node, with every node joined to every node in the next layer](images/neural-network-gfg.webp)

   *The standard ANN structure — input layer, hidden layers, output layer. (Diagram: GeeksforGeeks, "Artificial Neural Networks and its Applications".)*

   - **Layers:** the `input layer` receives features such as image pixels or dataset values; `hidden layers` process the data in between; the `output layer` produces the final prediction.
   - **Weights** set the strength of the connections between neurons; the **bias** is an extra parameter that shifts the output. Both start as random values and are adjusted during training. The `learning rate (α)` controls how big each adjustment is.
   - The earliest model, the `McCulloch-Pitts` neuron of **1943** (a "linear threshold gate"), took weighted inputs, summed them, and output 1 if the sum met a threshold and 0 otherwise. It could only solve linearly separable problems.

   How an ANN learns
   ```
      1. Forward pass     : data moves input -> hidden -> output,
                            each layer multiplying by weights and
                            applying an activation function
      2. Error calculation: compare the prediction with the target
                            using a loss function (MSE, Cross-Entropy)
      3. Backpropagation  : use the chain rule to find how each
                            weight affects the error
      4. Weight update    : gradient descent adjusts weights to
                            reduce the error
      5. Repeat           : over many epochs (full passes of the data)
      6. Testing          : evaluate on new data
   ```
   Optimizers that refine this process include Gradient Descent, `SGD`, `Adam` and `RMSprop`.

   Deep learning vs traditional machine learning

   | Basis | Traditional ML | Deep Learning |
   |---|---|---|
   | Features | Selected manually by a human expert | Learned automatically by the model |
   | Data size | Works on small to medium data | Needs very large datasets |
   | Model depth | Shallow — none or one hidden layer | Many hidden layers |
   | Hardware | CPU is enough | GPU or TPU needed |
   | Training time | Faster | Slower |
   | Interpretability | Easy to explain | Hard to explain, a black box |
   | Example | Logistic regression for credit scoring | CNN for X-ray image diagnosis |

   Points to note
   - Deep learning **is** a kind of ANN — specifically one with many hidden layers. So this question is really asking: shallow network plus classical algorithms, versus deep network.
   - ANNs can `overfit`, especially with a complex model or limited data, and deep networks are expensive and slow to train. More layers is not automatically better.

   The structure of an ANN
   ![An artificial neural network with an input layer, one or more hidden layers and an output layer, every neuron in one layer connected to every neuron in the next by a weighted link](images/neural-network-gfg.webp)

   *Three kinds of layer: the **input layer** takes one neuron per feature; the **hidden layers** transform the data, and it is their number that makes a network "deep"; the **output layer** produces the prediction. Every connection carries a **weight**, and learning means adjusting those weights. (Diagram: GeeksforGeeks, "Artificial Neural Networks".)*

   ![Backpropagation sending the output error backwards through the network and updating each weight in proportion to its contribution to that error](images/backprop-gfg.webp)

   *Training is a loop: **forward pass** to get a prediction, measure the error, then **backpropagate** that error and nudge every weight by gradient descent. (Diagram: GeeksforGeeks, "Backpropagation in Neural Network".)*

6. **Write LSTM gates name in AI.** *[JGTDSL Assistant Engineer (CSE) 08.10.2021 compact it 858 (ET: N/A)]*

Answer: `LSTM` (Long Short-Term Memory) has **three gates**: the `forget gate`, the `input gate` and the `output gate`.

   Why LSTM exists
   A plain `RNN` passes a hidden state from one time step to the next, but struggles to learn long-term dependencies. The main cause is the `vanishing gradient` — gradients shrink as they travel back through many steps, so early information stops influencing learning. The opposite problem, the `exploding gradient`, makes updates unstable.

   LSTM solves this by adding a `memory cell` (the cell state `C_t`) that stores information over time. The three gates control what enters it, stays in it, and leaves it. Each gate looks at the previous hidden state `h_{t-1}` and the current input `x_t`, and uses a sigmoid `σ`, whose output lies between 0 and 1.

   The three gates
   - **1. Forget gate** — decides what to throw away from the cell.
   ```
      f_t = σ(W_f · [h_{t-1}, x_t] + b_f)
   ```
   Values near 0 erase information; values near 1 keep it.

   - **2. Input gate** — decides what new information to add.
   ```
      i_t = σ(W_i · [h_{t-1}, x_t] + b_i)
      Ĉ_t = tanh(W_c · [h_{t-1}, x_t] + b_c)
   ```
   The sigmoid filters which values to update; `tanh` produces candidate values between −1 and +1. The cell state is then updated by combining both:
   ```
      C_t = f_t ⊙ C_{t-1} + i_t ⊙ Ĉ_t
   ```

   - **3. Output gate** — decides which part of the cell becomes the output.
   ```
      o_t = σ(W_o · [h_{t-1}, x_t] + b_o)
      h_t = o_t ⊙ tanh(C_t)
   ```
   Here `⊙` means element-wise multiplication, `W` are weight matrices and `b` are biases.

   How information flows
   ```
                  cell state C_t  ------------------------------>
                      |              |              |
                  forget gate    input gate    output gate
                  (what to       (what new     (what to
                   throw away)    to store)     send out)
   ```
   At each step the forget gate scales down the old cell state, the input gate scales in the new candidate values, and adding these gives the updated `C_t`. The output gate then filters a tanh-squashed version of `C_t` to produce `h_t`, which goes to the next step and can be used as the network's output.

   Simple example — reading *"Rahim went to Dhaka. He bought a book."*
   ```
      "Rahim"   -> input gate stores the subject in memory
      "Dhaka"   -> input gate stores the place
      full stop -> forget gate may drop the place, keep the subject
      "He"      -> output gate reads out "Rahim", so the model
                   knows who "He" refers to
   ```

   Points to note
   - A `GRU` is a simpler variant with only **two** gates — reset and update. It trains faster and often performs just as well, which is a common follow-up question.

7. **Draw the single layer of ANN.** *[NWPGCL Assistant Engineer (IT) 03.12.2021 compact it 880 (ET: BUET)]*

Answer: A single layer ANN, called a `perceptron`, is the simplest neural network. It has only an input layer and an output layer — **no hidden layer**. It makes decisions by combining weighted inputs and applying an activation function, and is mainly used for binary classification.

   ![A perceptron: inputs x1, x2 up to xn each multiplied by a weight w1, w2, wn, summed at a weighted-sum node, passed through an activation function, and emitted as the output y-hat](images/perceptron-struct-gfg.webp)

   *The single-layer perceptron. (Diagram: GeeksforGeeks, "What is Perceptron?".)*

   ```
      x1 ----w1----\
                    \
      x2 ----w2------>  ( Σ + b ) ---> [ step f ] ---> ŷ
                    /    sum           activation      output
      x3 ----w3----/
   ```

   The parts
   1. **Inputs (x₁…xₙ)** — the features of a data point.
   2. **Weights (w₁…wₙ)** — how strongly each input affects the output. These are learned during training.
   3. **Summation** — the weighted sum of the inputs, plus the bias.
   4. **Bias (b)** — a constant that shifts the decision boundary, so the perceptron can still activate when all inputs are zero.
   5. **Activation (step function)** — converts the sum into a class label.
   6. **Output** — a binary result, 0 or 1.

   The formula
   ```
      Net input : z = Σ wᵢxᵢ + b
      Output    : ŷ = 1  if z ≥ 0
                      0  otherwise
   ```

   How it learns
   ```
      1. Compute the prediction ŷ for a sample
      2. Find the error, y - ŷ
      3. Update each weight : wᵢ <- wᵢ + η(y - ŷ)xᵢ
      4. Update the bias    : b  <- b  + η(y - ŷ)
      5. Repeat for several epochs until the classes stabilise
   ```
   Here `η` is the learning rate. Weights only change when a sample is misclassified, because otherwise the error is zero.

   Worked example — an AND gate
   ```
      weights w1 = 1, w2 = 1, bias b = -1.5, step activation

      x1=0, x2=0 : z = 0 + 0 - 1.5 = -1.5  -> ŷ = 0
      x1=0, x2=1 : z = 0 + 1 - 1.5 = -0.5  -> ŷ = 0
      x1=1, x2=0 : z = 1 + 0 - 1.5 = -0.5  -> ŷ = 0
      x1=1, x2=1 : z = 1 + 1 - 1.5 =  0.5  -> ŷ = 1

      This single layer correctly computes AND.
   ```

   What it can and cannot do
   - **Can:** solve `linearly separable` problems, where a straight line (or hyperplane) divides the classes. AND and OR are such problems, and the perceptron converges on them quickly.
   - **Cannot:** solve `XOR`, because its two classes need a curved or more complex boundary. No single straight line separates them.
   - Other limits: the output is only binary, there are no hidden layers, and performance drops when the features are not scaled.

   Points to note
   - A `multi-layer perceptron (MLP)` adds one or more hidden layers with non-linear activations, so it **can** solve XOR. It is trained with backpropagation and gradient descent instead of the simple perceptron update rule.

   A single layer
   ![A perceptron: inputs multiplied by their weights, summed together with a bias, and passed through an activation function to produce the output](images/perceptron-struct-gfg.webp)

   *The single-layer network — the **perceptron** — is the whole idea in miniature: multiply each input by its weight, add them with a bias, pass the sum through an activation function. A single layer can only separate linearly separable data, which is precisely why hidden layers were invented. (Diagram: GeeksforGeeks, "Perceptron in Machine Learning".)*

8. **What is artificial Neural Network (ANN)? Based on ANN, describe input & hidden layer, weight and activation function.** *[ICT Ministry Assistant Programmer 2017 compact it 1237-1238 (ET: N/A)]*

Answer: An `Artificial Neural Network` is a model made of interconnected artificial neurons arranged in layers, which learns patterns from training data by adjusting the weights on its connections.

   ![A fully connected neural network: an input layer of three nodes, two hidden layers of four nodes each, and a single output node, with every node joined to every node in the next layer](images/neural-network-gfg.webp)

   *Input layer, hidden layers and output layer, fully connected. (Diagram: GeeksforGeeks, "Artificial Neural Networks and its Applications".)*

   (a) Input layer
   - Receives the features — image pixels, or the column values of a dataset — and passes them into the network. It does **no calculation** of its own.
   - The number of nodes equals the number of input features. For a 28×28 greyscale image that is 784 nodes, one per pixel.

   (b) Hidden layer
   - Sits between the input and output layers and does the actual processing.
   - Each hidden neuron takes a weighted sum of the previous layer, applies an activation function, and passes the result on.
   - More hidden layers let the network learn more complex representations; a network with many of them is called `deep`.
   - There is no formula for choosing the number of hidden layers and neurons — it is found by experiment. Too few and the model underfits; too many and it overfits.

   (c) Weight
   - A `weight` sets the **strength of the connection** between two neurons — how much that input matters to the receiving neuron.
   - A large positive weight pushes the neuron strongly towards firing; a negative weight pushes against it; a weight near zero means the input is ignored.
   - Weights are usually **initialised randomly** and then adjusted during training. The `bias` is an extra parameter added to the sum that helps shift the output.
   - The `learning rate (α)` controls how large each adjustment is. The weights **are** what the network knows — training a network means finding good weights.

   (d) Activation function
   - Applied to the weighted sum to produce the neuron's output: `y = f(Σwᵢxᵢ + b)`.
   - Its purpose is to add `non-linearity`, without which the whole network would collapse into one linear equation no matter how many layers it had.
   - Common choices: `ReLU` (passes positive inputs, zeroes negatives; helps with the vanishing gradient problem), `Sigmoid` (0 to 1, binary classification), `Tanh` (−1 to 1), `Softmax` (probabilities for multi-class), `Leaky ReLU` (allows small negative values, preventing dead neurons).

   Putting it together
   ```
      1. Forward pass      : input -> hidden -> output, each layer
                             multiplying by weights and applying
                             an activation function
      2. Error calculation : compare the prediction with the target
                             using a loss function (MSE, Cross-Entropy)
      3. Backpropagation   : the chain rule finds how each weight
                             affects the error
      4. Weight update     : gradient descent reduces the error
      5. Repeat over many epochs, then test on new data
   ```

   Points to note
   - Optimizers such as `Adam`, `RMSprop` and `SGD` refine step 4 and usually train much faster than plain gradient descent.

   Input, hidden and output
   ![A feed-forward neural network with its input layer, hidden layers and output layer and the weighted connections between them](images/neural-network-gfg.webp)

   *The **input layer** does no computation — it only passes the features in. Each **hidden** neuron computes a weighted sum of its inputs, adds a bias and applies an activation function. The **output layer** shapes the result: one neuron with sigmoid for binary classification, n neurons with softmax for n classes, one linear neuron for regression. (Diagram: GeeksforGeeks, "Artificial Neural Networks".)*

## Machine Learning Paradigms (Supervised vs Unsupervised) (6)

1. **(a) Describe the following terms:** *[BPSC (Ministry of Power, Energy & Mineral Resources) Assistant Director (ICT) (CS/CSE) 29.05.2025 compact it 1353 (ET: N/A)]*
 * **(i) Supervised learning**
 * **(ii) Unsupervised learning**
 * **(iii) Reinforcement learning**

* **(i) Supervised learning**
 * **(ii) Unsupervised learning**
 * **(iii) Reinforcement learning**

   Answer: These are the three main types of machine learning. They differ in **what kind of data the model is given to learn from.**

   ![Types of machine learning: supervised learning splits into classification and regression, unsupervised learning splits into clustering, dimension reduction and association rule learning, and reinforcement learning stands on its own](images/ml-types-gfg.webp)

   *The three types and the problem kinds under each. (Diagram: GeeksforGeeks, "Types of Machine Learning".)*

   (i) Supervised learning
   - Trains on a **labelled dataset** where every example has both the input and the correct output. The model learns to map inputs to outputs.
   - `Classification` predicts a category (spam or not spam); `Regression` predicts a continuous number (a house price).
   - Algorithms: Logistic Regression, Decision Tree, Random Forest, KNN, Naive Bayes, SVM, Linear Regression.
   - Example: a model trained on labelled cat and dog photos learns each animal's features and predicts the label of a new photo.

   (ii) Unsupervised learning
   - Works with **unlabelled data**. No outputs are given, so it must find hidden patterns, groups or relationships on its own.
   - `Clustering` groups similar points (K-Means, DBSCAN, Mean-shift); `Dimensionality reduction` cuts features while keeping the information (PCA, ICA); `Association rule learning` finds that one item implies another (Apriori, FP-Growth, Eclat).
   - Example: grouping unlabelled customers by buying behaviour for marketing.

   (iii) Reinforcement learning
   - An `agent` learns a sequence of decisions by **trial and error** while interacting with an `environment`, receiving a `reward` or a penalty after each action.
   - Two kinds: `positive` (reward the behaviour you want) and `negative` (remove an unpleasant outcome).
   - Algorithms: Q-learning, SARSA, Deep Q-learning.
   - Example: a chess agent gets positive feedback for good moves and negative for poor ones, and slowly learns winning strategies.

   | Type | Data needed | Labels | Goal | Common use |
   |---|---|---|---|---|
   | Supervised | High | Labelled | Predict outputs | Spam detection, price prediction |
   | Unsupervised | Medium | Unlabelled | Find hidden patterns | Customer segmentation |
   | Reinforcement | High | Reward feedback | Learn the best actions | Robotics, games |

   Points to note
   - Two further types are worth naming: `semi-supervised learning` uses a small labelled set plus a large unlabelled one, which helps when labelling is costly; `self-supervised learning` makes its own labels from raw data, which is how BERT and GPT are trained.

2. **a) Define the term "Data Mining". Explain supervised and unsupervised classification with suitable example.** *[BPSC (Ministry of Food) Network/Website Manager (ICT) 21.05.2025 compact it 1345 (ET: N/A)]*

Answer: **Data Mining**

   `Data mining` is the process of discovering meaningful patterns and insights from large datasets, using statistical, machine learning and computational techniques. It analyses historical data so the result can support a data-driven business decision.

   - It is often used as another name for `KDD` (Knowledge Discovery from Data), although strictly data mining is one step of the KDD process.
   - Main technique groups: **classification and prediction** (Bayes methods, rule-based classification, k-nearest neighbours), **regression analysis** (linear, multiple linear, support vector regression), **clustering** (k-means, hierarchical methods) and **association rule mining** (market basket analysis, Apriori, FP-Growth).
   - It is widely used in marketing, finance, healthcare and business analytics.

   **Supervised classification**
   - The training data is `labelled` — every record already carries its correct class. The model learns the pattern linking the features to that class, and then assigns a class to new, unseen records.
   - The classes are **fixed in advance** by the labels.
   - Algorithms: Decision Tree, Naive Bayes, KNN, SVM, Logistic Regression.
   - **Example:** a bank has 10,000 past loan records each marked `repaid` or `defaulted`. The model learns which combination of income, age and credit history leads to default, and then predicts the class of a new applicant. Because the true labels exist, accuracy can be measured exactly.

   **Unsupervised classification (clustering)**
   - The data has **no labels**. The algorithm groups records that are similar to each other, and a human looks at the groups afterwards and decides what they mean.
   - The groups are **discovered** from the data, not fixed in advance.
   - Algorithms: K-Means, Hierarchical clustering, DBSCAN.
   - **Example:** the same bank feeds in customer transaction data with no labels. K-Means separates the customers into natural groups, and the bank then names them "high spenders", "savers" and "occasional users" and designs a product for each.

   Side by side
   ```
      Supervised   : data has the answer column
                     -> learn the mapping -> predict the answer
                        "this applicant will default"

      Unsupervised : data has NO answer column
                     -> find natural groups -> a human interprets them
                        "group 2 behaves like high spenders"
   ```

   | Point | Supervised classification | Unsupervised classification |
   |---|---|---|
   | Training data | Labelled | Unlabelled |
   | Classes | Known in advance | Discovered from the data |
   | Goal | Predict the class of new data | Find the structure inside the data |
   | Accuracy check | Easy, compare with the true label | Hard, no true label exists |
   | Human effort | High — labelling costs time and money | Low — raw data is used as it is |

   Classification both ways
   ![Supervised and unsupervised branches of machine learning shown with their characteristic tasks](images/ml-types-gfg.webp)

   ***Data mining** is the broader activity of discovering patterns in large datasets; machine learning supplies many of its tools. **Supervised classification** trains on records whose class is already known; **unsupervised classification** (clustering) is given no classes and must invent the groups. (Diagram: GeeksforGeeks, "Types of Machine Learning".)*

3. **Briefly explain supervised learning, unsupervised learning & reinforcement learning.** *[BPSC (Ministry of Food) Network/Website Manager (CSE) 21.05.2025 compact it 1341 (ET: N/A)]*

Answer: The three differ mainly in what the model is given to learn from — labelled data, unlabelled data, or rewards from an environment.

   ![Types of machine learning: supervised learning splits into classification and regression, unsupervised learning splits into clustering, dimension reduction and association rule learning, and reinforcement learning stands on its own](images/ml-types-gfg.webp)

   *The three paradigms and the problem types under each. (Diagram: GeeksforGeeks, "Types of Machine Learning".)*

   - `Supervised learning` — learns from **labelled** data where both the input and the correct output are given. It learns to predict the output for new input. Used for classification and regression. **Example:** predicting whether an email is spam, after training on 10,000 emails already marked spam or not spam.
   - `Unsupervised learning` — learns from **unlabelled** data and finds hidden groups or patterns by itself. Used for clustering, association and dimensionality reduction. **Example:** grouping customers by buying habit; the machine forms the groups, a human names them.
   - `Reinforcement learning` — an **agent learns by doing**. Each action returns a reward or a penalty, and the agent changes its policy to collect the most reward over time. It must balance `exploration` (trying something new) against `exploitation` (using the best action already known). **Example:** a robot learning to walk, or a program learning chess by playing millions of games against itself.

   | Criteria | Supervised | Unsupervised | Reinforcement |
   |---|---|---|---|
   | Definition | Learns from labelled data | Identifies patterns in unlabelled data | Learns through interaction with an environment |
   | Input data | Labelled data | Unlabelled data | No predefined dataset |
   | Problem types | Classification, regression | Clustering, association | Sequential decision making |
   | Supervision | Needs external supervision | No supervision | No supervision, but learns from feedback |
   | Algorithms | SVM, decision trees, neural networks | K-Means, PCA, autoencoders | Q-learning, DQN, SARSA |
   | Goal | Predict outcomes accurately | Discover hidden patterns | Optimise actions for maximum reward |
   | Applications | Medical diagnosis, fraud detection | Customer segmentation, anomaly detection | Self-driving cars, robotics, gaming |

   When to use which
   - **Supervised** — when labelled data is available and the task is prediction.
   - **Unsupervised** — when exploring the structure of data with no labels.
   - **Reinforcement** — when decisions must be taken repeatedly in a changing environment.

   Points to note
   - A quick exam rule: **labels present → supervised; no labels → unsupervised; rewards instead of labels → reinforcement.**
   - A fourth type, `semi-supervised learning`, mixes a small labelled set with a large unlabelled one, and is used when labelling is expensive — which is the usual real-world case.

   The three paradigms
   ![The types of machine learning drawn as branches: supervised learning with labelled data, unsupervised learning with unlabelled data, and reinforcement learning driven by rewards from an environment](images/ml-types-gfg.webp)

   ***Supervised** — the data carries the right answers, so the model learns the mapping input → label (classification, regression). **Unsupervised** — no labels at all, so the model finds structure by itself (clustering, dimensionality reduction). **Reinforcement** — no dataset; an agent acts in an environment and learns from **rewards and penalties**. (Diagram: GeeksforGeeks, "Types of Machine Learning".)*

4. **(b) What is the difference between supervised and unsupervised learning? Explain with examples.** *[BPSC (Security Services Division) Assistant Programmer 13.12.2021 compact it 887 (ET: N/A)], [SGFL Assistant General Engineer 2021 compact it 936 (ET: BUET)], [DPDC Junior Assistant Manager (JAM) 27.06.2025 compact it 1440 (ET: BUET)]*

Answer: The difference comes down to one question: **does the training data come with the correct answers attached?** In supervised learning it does; in unsupervised learning it does not. Everything else follows from that.

   | Criteria | Supervised Learning | Unsupervised Learning |
   |---|---|---|
   | Definition | Learns from labelled data to make predictions | Identifies patterns in unlabelled data |
   | Input data | Labelled data | Unlabelled data |
   | Problem types | Classification, regression | Clustering, association |
   | Supervision | Requires external supervision | No supervision |
   | Algorithms | SVM, decision trees, neural networks, KNN | K-Means, PCA, autoencoders, Apriori |
   | Goal | Predict outcomes accurately | Discover hidden patterns |
   | Accuracy check | Easy — compare with the true label | Hard — there is no true label |
   | Human effort | High — someone must label every example | Low — raw data used as it is |
   | Applications | Medical diagnosis, fraud detection | Customer segmentation, anomaly detection |

   Example 1 — the same emails, treated both ways
   ```
      Supervised  : 10,000 emails, each already marked SPAM or NOT SPAM.
                    The model learns which words signal spam, then
                    labels a new email: "this one is spam".
                    Accuracy can be measured exactly.

      Unsupervised: the same 10,000 emails with NO labels.
                    K-Means splits them into two groups of similar
                    wording. The machine cannot name the groups -
                    a human looks and says "group 1 looks like spam".
   ```

   Example 2 — a bank
   - **Supervised:** from past loan records marked "repaid" or "defaulted", predict whether a new applicant will default. The label already exists in the history.
   - **Unsupervised:** from transaction data with no labels, discover customer segments the bank did not know existed, then design a product for each.

   Points to note
   - Supervised learning answers **"which label?"**; unsupervised learning answers **"what groups exist?"**
   - A common trap: classification and clustering both put items into groups. Classification uses groups **fixed in advance by the labels**; clustering **discovers** the groups from the data itself.
   - Labelling is the practical bottleneck in real projects, which is why most industrial data sits unlabelled and why semi-supervised methods are popular.

   Labelled against unlabelled
   ![Supervised, unsupervised and reinforcement learning compared, with labelled training data on one branch and unlabelled data on another](images/ml-types-gfg.webp)

   *The question to ask of any dataset is simply: **does it come with answers?** With labels the problem is supervised; without them it is unsupervised. Everything else follows from that. (Diagram: GeeksforGeeks, "Types of Machine Learning".)*

   ![K-means clustering grouping unlabelled points around cluster centroids, with each point assigned to its nearest centroid](images/kmeans-gfg.webp)

   *The classic unsupervised example: **k-means** is given only the points and finds the groups itself by alternating "assign each point to the nearest centroid" and "move each centroid to the mean of its points". (Diagram: GeeksforGeeks, "K means Clustering".)*

5. **Given some features of diabetic patient dataset with some labeled data. From this it can be predict whether this patient is diabetic or not. Is this supervised learning or unsupervised learning problem. Explain in one sentence.** *[Bangladesh Submarine Cables PLC (BSCPLC) Assistant Manager (Engineering) 13.12.2024 compact it 433 (ET: BUET)]*

Answer: It is a **supervised learning** problem — the dataset already carries the correct label (diabetic / not diabetic), so the model learns from those labelled examples to predict the class of a new patient.

   Why it is supervised
   - The question itself says "with some labeled data". The presence of a known, correct output for each training record **is** the definition of supervised learning.
   - The features (glucose level, BMI, age, blood pressure, insulin and so on) are the input `x`; the diabetic / not-diabetic label is the target `y`. The model learns `y = f(x)`.

   More precisely — binary classification
   - The output has only **two** possible classes, so this is `binary classification`, a sub-type of supervised learning.
   - If the task were to predict a *number* instead — the patient's blood sugar level, say — it would be `regression`, still supervised.
   ```
      features (x)                              label (y)
      -----------------------------------       -----------
      glucose=148, BMI=33.6, age=50, ...   ->   diabetic
      glucose=85,  BMI=26.6, age=31, ...   ->   not diabetic
      glucose=183, BMI=23.3, age=32, ...   ->   diabetic
                     |
                     v
      the model learns the pattern, then for a NEW patient
      glucose=120, BMI=29.0, age=45, ...   ->   predicts ?
   ```

   Suitable algorithms
   - Logistic Regression, Decision Tree, Random Forest, SVM, KNN, Naive Bayes.

   Points to note
   - It would only be `unsupervised` if the dataset had **no** diabetic / not-diabetic column and the task were to discover natural groups among the patients.
   - In a medical problem like this, plain `accuracy` is a misleading score, because the classes are usually imbalanced — far more non-diabetic patients than diabetic ones. `Recall` matters most here, since missing a real diabetic patient is far more harmful than a false alarm.

6. **What do you mean by machine learning? Name three machine learning application in our daily life?** *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 compact it 680 (ET: N/A)]*

Answer: `Machine learning` is a branch of Artificial Intelligence in which systems find patterns in data and use them to make predictions or decisions, **without a human coding every rule**. The algorithm is given training data, builds a model from it, and the model then handles new data.

   The reversal from ordinary programming
   ```
      Traditional programming :  rules + data   ->  computer  ->  answers
      Machine learning        :  data + answers ->  computer  ->  RULES
   ```
   Nobody can write down every rule for recognising a handwritten digit, but we can show the machine 60,000 examples and let it work the rules out itself.

   - Main types: `supervised` (labelled data), `unsupervised` (unlabelled data) and `reinforcement` learning (reward and penalty).

   Three daily-life applications
   - **Email spam filtering** — Gmail classifies an incoming mail as spam or inbox using a classifier trained on billions of past emails, and it keeps learning each time a user marks something as spam.
   - **Product and video recommendation** — Daraz, YouTube and Netflix suggest items by learning from what you and similar users watched or bought before.
   - **Bank fraud detection** — a card transaction that does not match the customer's usual pattern of amount, location and time is flagged and blocked within milliseconds.

   Other common examples worth naming
   - Face unlock on a smartphone, voice assistants such as Siri and Google Assistant, Google Maps predicting traffic and arrival time, bKash and bank credit scoring, and disease detection from medical images.

   Points to note
   - Machine learning sits **inside** AI, and deep learning sits inside machine learning: `AI ⊃ ML ⊃ DL`. Examiners often ask for this nesting along with the definition.
   - ML needs three things together: enough `data`, a suitable `algorithm`, and enough `computing power`. If any one is missing, an ordinary rule-based program is often the better choice.

   What machine learning covers
   ![Machine learning branching into supervised, unsupervised and reinforcement learning with their typical tasks](images/ml-types-gfg.webp)

   *Three applications worth naming: **spam filtering** (supervised classification), **customer segmentation** (unsupervised clustering) and **game playing or robot control** (reinforcement learning). (Diagram: GeeksforGeeks, "Types of Machine Learning".)*

## Model Evaluation & Datasets (6)

1. **Write down the Role of Validation set in ML.** *[National Legal Aid Services Organization Assistant Maintenance Engineer 18.10.2025 compact it 1448 (ET: N/A)]*

Answer: The `validation set` is a separate part of the data used to guide **design choices** — which hyperparameters to use and which model to pick. It does **not** update the model's weights directly.

   Why three separate sets are needed
   ```
      Full dataset
         |
         +-- Training set   (largest)  -> the model LEARNS from this
         +-- Validation set (medium)   -> we TUNE the model using this
         +-- Test set       (smallest) -> the final HONEST score, used once
   ```
   A common split is roughly **70 / 15 / 15**. If we tuned the model on the test set, the final score would no longer be honest, because the model would have been indirectly fitted to it. The validation set exists to absorb that tuning, so the test set stays an unbiased estimate of real-world performance.

   Roles of the validation set
   - `Hyperparameter tuning` — choose the learning rate, tree depth, number of layers, value of K. These are settings the model cannot learn by itself, so we train several candidates and keep whichever scores best on validation.
   - `Model selection` — compare different models (a decision tree versus an SVM versus a neural network) and keep the best performer.
   - `Early stopping` — for a neural network, validation performance shows **when to stop training**. Training is halted at the epoch where validation error is lowest.
   - `Detecting overfitting` — if training accuracy keeps rising while validation accuracy falls, the model is memorising the training data instead of learning the general rule.
   ```
      epoch :  1    5    10   15   20   25
      train : 70%  82%  90%  94%  97%  99%   <- keeps improving
      valid : 68%  80%  87%  88%  86%  83%   <- starts FALLING at 15
                                 ^
                                 overfitting begins here; stop at 15
   ```
   - `Keeping the test set clean`, so the final number is trustworthy.

   Two warnings
   - **Validation overfitting.** Because we look at the validation set many times while tuning, the model slowly overfits to *it* as well. This is why a completely separate, once-only test set is still required.
   - **Holding out data costs you training data.** Every row given to validation is a row the model cannot learn from. When the dataset is small, `k-fold cross-validation` is used instead — the data is split into k groups and each takes a turn as the validation set, so every record is used for both purposes without ever overlapping in the same round.

   Points to note
   - The validation set must come from the **same distribution** as the data the model will finally face, otherwise the tuning is aimed at the wrong target.

   Where the validation set fits
   ![The bias-variance trade-off, with model complexity on one axis and error on the other](images/bias-variance-gfg.webp)

   *The validation set is the early-warning system for overfitting: while training error falls steadily, validation error reaches a minimum and then rises. That turning point is where training should stop. (Diagram: GeeksforGeeks, "Bias-Variance Trade Off".)*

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

   Answer: These four numbers form the `confusion matrix`, which compares the predicted labels against the actual labels. Every classification metric is computed from them.

   The confusion matrix
   ```
                            PREDICTED
                        Positive   Negative
                      +----------+----------+
       A    Positive  |  TP=560  |  FN=50   |   actual positives = 610
       C              +----------+----------+
       T    Negative  |  FP=60   |  TN=330  |   actual negatives = 390
       U              +----------+----------+
       A              predicted    predicted       TOTAL = 1000
       L              positives    negatives
                        = 620        = 380
   ```
   - `TP` (True Positive) — predicted Yes, actually Yes
   - `TN` (True Negative) — predicted No, actually No
   - `FP` (False Positive) — predicted Yes, actually No (a false alarm)
   - `FN` (False Negative) — predicted No, actually Yes (a miss)

   **(i) Accuracy** — of all the predictions, how many were right?
   ```
      Accuracy = (TP + TN) / Total
               = (560 + 330) / (560 + 330 + 60 + 50)
               = 890 / 1000
               = 0.89   ->  89 %
   ```

   **(ii) Precision** — of everything predicted positive, how many really were?
   ```
      Precision = TP / (TP + FP)
                = 560 / (560 + 60)
                = 560 / 620
                = 0.9032  ->  90.32 %
   ```

   **(iii) Recall** (Sensitivity, True Positive Rate) — of all the actual positives, how many were found?
   ```
      Recall = TP / (TP + FN)
             = 560 / (560 + 50)
             = 560 / 610
             = 0.9180  ->  91.80 %
   ```

   **(iv) F1 Score** — the harmonic mean of precision and recall, giving one balanced number.
   ```
      F1 = 2 x (Precision x Recall) / (Precision + Recall)
         = 2 x (0.9032 x 0.9180) / (0.9032 + 0.9180)
         = 2 x 0.8292 / 1.8212
         = 0.9106  ->  91.06 %

      Shortcut form, straight from the raw counts:
      F1 = 2TP / (2TP + FP + FN)
         = 1120 / (1120 + 60 + 50)
         = 1120 / 1230
         = 0.9106     same answer
   ```

   Summary

   | Metric | Formula | Value |
   |---|---|---|
   | Accuracy | (TP+TN)/Total | **0.89 (89%)** |
   | Precision | TP/(TP+FP) | **0.9032 (90.32%)** |
   | Recall | TP/(TP+FN) | **0.9180 (91.80%)** |
   | F1 Score | 2PR/(P+R) | **0.9106 (91.06%)** |
   | Specificity | TN/(TN+FP) = 330/390 | 0.8462 (84.62%) |

   Points to note
   - The `harmonic` mean is used for F1, not the ordinary average, because it punishes an unbalanced pair. A model with precision 1.0 and recall 0.0 would have an ordinary average of 0.5 but an F1 of 0 — which is the honest score.
   - Here precision and recall are close, so F1 sits between them. When they differ a lot, F1 drops towards the smaller one.

3. **b) How can we validate and check reliability of a machine learning model?** *[BPSC (Ministry of Food) Network/Website Manager (ICT) 21.05.2025 compact it 1345 (ET: N/A)]*

Answer: Validating a model means checking that it works on data it has **never seen**, not on the data it was trained with. A model that scores 99% on its training data has proved nothing.

   Step 1 — split the data properly
   ```
      Training set   (~70%)  -> the model learns from this
      Validation set (~15%)  -> tune hyperparameters, select the model
      Test set       (~15%)  -> the final score, used ONCE
   ```
   The test set must stay untouched until the very end. The moment you look at the test score and then change the model, that score is no longer honest.

   Step 2 — use cross-validation when data is limited
   - In `k-fold cross-validation` the training data is split into `k` groups (usually 5 or 10). Each group takes a turn as the validation set while the rest train the model, and the k scores are averaged.
   - This makes the estimate far more stable, because it does not depend on one lucky or unlucky split.

   Step 3 — measure with the right metric
   ```
      Accuracy    = (TP + TN) / Total        overall correctness
      Precision   = TP / (TP + FP)           of the alarms raised, how many were real
      Recall      = TP / (TP + FN)           of the real cases, how many were caught
      F1          = 2PR / (P + R)            one balanced number
      Specificity = TN / (TN + FP)           of the real negatives, how many were right
   ```
   - **Accuracy alone is unreliable on imbalanced data.** If 90% of records are class A and 10% class B, a model that always answers "A" scores 90% accuracy while finding **no** class B at all. Recall for class B would be 0. Precision, recall and F1 expose this; accuracy hides it.
   - For regression, use `MAE`, `MSE`, `RMSE` or `R²` instead.

   Step 4 — check reliability, not just the score
   - **Compare training and test performance.** A large gap (99% train, 68% test) means `overfitting`. Both being low means `underfitting`.
   - **Check stability** — if the score swings wildly between cross-validation folds, the model is not reliable even if the average looks good.
   - **Test on a different time period or branch** than the one trained on, to see whether it still holds.
   - **Monitor after deployment.** Real data drifts over time, so a model that was accurate last year may not be this year. This is called `data drift`, and it is why validation never really ends.

   Points to note
   - Split the data **before** any preprocessing that learns from it, such as scaling. Otherwise information from the test set leaks into training and the result is flattering but false.

   Checking a model honestly
   ![The bias-variance trade-off curve with the optimal model complexity marked between underfitting and overfitting](images/bias-variance-gfg.webp)

   *Validate with a **held-out test set** and **k-fold cross-validation**, then report more than accuracy — **precision, recall, F1** and the **confusion matrix**, because accuracy alone is meaningless on imbalanced data. (Diagram: GeeksforGeeks, "Bias-Variance Trade Off".)*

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

Answer: Both the validation set and the test set are held out of training, but they answer **different questions**. Validation asks *"which settings are best?"*; test asks *"how good is the finished model on data nobody tuned against?"*

   | Aspect | Validation set | Test set |
   |---|---|---|
   | Purpose | Tune hyperparameters, select the model | Measure final performance |
   | Updates weights | No | No |
   | Influences hyperparameters | **Yes** | Should not |
   | Usage frequency | Many experiments, repeatedly | Ideally **once** |
   | Main risk if overused | Validation leakage, biased tuning | Inflated, unreliable estimate |
   | Dataset proportion | Medium (~15%) | Smallest (~15%) |

   An everyday comparison
   ```
      Training set   = the chapter exercises you practise
      Validation set = the model tests you take again and again,
                       changing how you study after each attempt
      Test set       = the real board exam, taken once

      If you had already seen the board exam paper while studying,
      your marks would not show how much you really know.
   ```

   The order of use
   ```
      1. Train on the training set
      2. Check on validation, change a setting, train again
      3. Repeat step 2 many times
      4. Pick the best model
      5. Run the test set ONCE  -> report this number
   ```

   Points to note
   - Once you look at the test score and then go back and change the model, the test set has quietly become a second validation set, and the reported number is no longer honest. This mistake is common enough to have a name: `test set leakage`.
   - The validation set itself can be overfitted through repeated tuning, which is exactly why the separate, once-only test set still exists.
   - Split all three **before** any preprocessing that learns from the data, otherwise information leaks between them.

   Why three sets, not two
   ![The bias-variance trade-off curve showing total error at its minimum between an underfitted high-bias model and an overfitted high-variance one](images/bias-variance-gfg.webp)

   *The **training set** fits the weights. The **validation set** is used while developing, to choose hyperparameters and decide when to stop — so the model sees it indirectly, again and again. The **test set** is touched **once**, at the very end, to give an honest estimate of performance on unseen data. Tuning on the test set destroys exactly the thing it is there to measure. (Diagram: GeeksforGeeks, "Bias-Variance Trade Off".)*

6. **An engineering model is deployed to identify critical network hardware failures. Explain why an administrator must optimize for recall instead of precision if the business penalty for a missed failure is catastrophic.** *[RAKUB Assistant Network Engineer 05-06-2026]*

   Answer: The administrator must optimise for `recall`, because recall measures what fraction of the **actual failures** the model catches. Maximising it minimises `False Negatives` — the cases where a real failure is missed.

   The two metrics
   ```
      Recall    = TP / (TP + FN)    "Of all the real failures,
                                     how many did we catch?"

      Precision = TP / (TP + FP)    "Of all the alarms we raised,
                                     how many were real?"
   ```

   The four outcomes, and what each costs here

   | Outcome | Meaning | Cost in this situation |
   |---|---|---|
   | True Positive (TP) | Failing device correctly flagged | Correct — failure prevented |
   | True Negative (TN) | Healthy device correctly ignored | Correct — no action needed |
   | **False Negative (FN)** | **A failing device is missed** | **Catastrophic** — network outage, downtime, data loss, financial penalty |
   | False Positive (FP) | A healthy device is flagged | Minor — one engineer does a routine inspection |

   Why recall wins here
   - The two errors are **not equally costly**. A False Negative brings the network down; a False Positive wastes an hour of an engineer's time. When a miss is catastrophic and a false alarm is cheap, the model must be tuned never to miss.
   - Favour **recall** when false negatives are costly; favour **precision** when false positives are costly. Here the first case clearly applies.
   - Raising recall means lowering the alert threshold, so the model raises an alarm on weaker evidence. That catches more real failures but produces more false alarms — precision falls. That trade is worth making.

   Worked example — 100 devices, 10 of which will really fail
   ```
      Model A (high precision) : flags 8 devices, 7 correct
         TP=7  FP=1  FN=3
         Precision = 7/8  = 87.5%     Recall = 7/10 = 70%
         -> 3 failures MISSED -> 3 outages. Unacceptable.

      Model B (high recall)    : flags 25 devices, 10 correct
         TP=10 FP=15 FN=0
         Precision = 10/25 = 40%      Recall = 10/10 = 100%
         -> 0 failures missed, 15 needless inspections. Acceptable.
   ```
   Model A looks better on precision, yet it is the wrong choice — its three misses cost far more than Model B's fifteen extra checks.

   Points to note
   - This is the `precision-recall trade-off`: pushing one up usually pushes the other down. The right balance depends entirely on which error costs the business more.
   - The same logic applies to medical screening and fire alarms. The **reverse** case is a spam filter, where a False Positive (a real email sent to spam) is worse than letting one spam through, so precision is favoured there.
   - Plain `accuracy` is useless in this problem. If only 10 of 100 devices fail, a model that predicts "no failure" for everything scores 90% accuracy while catching nothing at all. Use `F1` when you need a single balanced number.

## Generative AI & Explainable AI (XAI) (9)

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

Answer: `Generative AI` is a type of artificial intelligence that **creates new content** — text, images, music, video or code — by learning patterns from existing data. It uses deep learning and neural networks.

   How it differs from ordinary (discriminative) AI
   ```
      Discriminative AI : sorts data into categories
                          "is this email spam or not spam?"
                          -> it CHOOSES among given options

      Generative AI     : produces new data resembling real examples
                          "write me an email about this topic"
                          -> it CREATES something that did not exist
   ```

   The main model types behind it
   - `Transformers (autoregressive models)` — generate text by predicting the next token from the tokens before it, using `self-attention`. GPT is the best-known example. Generation can be slow for long outputs, because tokens are produced one at a time.
   - `Diffusion models` — start from random noise and refine it step by step into an image or audio output. Stable Diffusion and DALL·E are examples.
   - `VAEs (Variational Autoencoders)` — compress data into a latent space and decode it back, which allows smooth interpolation and controllable generation.
   - `GANs (Generative Adversarial Networks)` — a generator creates outputs while a discriminator tries to spot the fakes. They produce sharp images, but training can be unstable.
   - `LLMs (Large Language Models)` — trained on massive text collections to predict the next token. They are usually refined afterwards with fine-tuning methods such as `LoRA` and `RLHF`, and `RAG` (Retrieval-Augmented Generation) can ground their answers in real retrieved documents.

   Applications
   - **Text:** chatbots, summarising, code generation tools such as GitHub Copilot.
   - **Images:** digital art, product design, advertising, medical imaging.
   - **Audio and speech:** voice assistants, dubbing, music composition, accessibility tools.
   - **Video:** animation, special effects, gaming, training simulations.
   - **Business:** customer support agents, knowledge discovery, drug discovery, financial forecasting.

   Advantages and limitations

   | Advantages | Limitations |
   |---|---|
   | Speeds up research and innovation | **Hallucination** — it can state wrong facts confidently |
   | Personalises content and experiences | **Bias** — output is only as fair as the training data |
   | Lets non-experts create good-quality content | **Limited control** — output may be unexpected or irrelevant |
   | Supports automation and creates new kinds of work | **Cost** — training and running needs heavy computing power |
   | | **Ethical and legal risks** — deepfakes, misinformation, privacy |

   Points to note
   - `RAG` and fine-tuning are the usual ways to reduce hallucination, because they tie the model's answer to retrieved, reliable data instead of letting it invent one.

3. **LLM stands for __________.** *[BARI Assistant Maintenance Engineer 15.11.2025 compact it 1451 (ET: N/A)]*

Answer: **Large Language Model.**

   - An `LLM` is a deep learning model trained on a **massive text collection** to predict the next token (roughly, the next word or word-piece) given everything written so far. Doing this well requires it to learn grammar, facts and reasoning patterns along the way.
   - It is built on the `Transformer` architecture, which uses a mechanism called `self-attention` to weigh how much each word in a sentence relates to every other word.
   - "Large" refers to two things: the size of the training data (hundreds of billions of words) and the number of `parameters` — the learned weights inside the model, which run into billions.

   How it is built
   ```
      1. Pre-training  : learn from a huge text corpus by predicting
                         the next token, again and again
      2. Fine-tuning   : refine it for a particular use, with methods
                         such as LoRA, QLoRA, PEFT
      3. RLHF          : Reinforcement Learning from Human Feedback -
                         human reviewers rate answers so the model
                         learns to be helpful and safe
      4. RAG           : Retrieval-Augmented Generation can fetch real
                         documents at answer time, grounding the reply
   ```

   - **Examples:** `GPT` (OpenAI, behind ChatGPT), `Gemini` (Google), `LLaMA` (Meta), `Claude` (Anthropic).
   - **Uses:** question answering, translation, summarising, writing and debugging code, and chatbots.

   Points to note
   - The key limitation to remember: an LLM predicts *likely* text, not *verified truth*. It can therefore state a wrong fact with complete confidence — this is called `hallucination`. RAG and fine-tuning reduce it but do not remove it.

4. **What is ChatGPT? Write down the Pros and cons of ChatGPT.** *[Combined Bank Senior Officer (IT) 13.10.2023 compact it 521 (ET: MIST)]*

Answer: `ChatGPT` is a conversational AI chatbot developed by `OpenAI`. It is built on the GPT (`Generative Pre-trained Transformer`) family of large language models and replies to questions in natural language.

   How it works, in simple terms
   - It was `pre-trained` on a very large collection of text, learning to predict the next token in a sequence.
   - It was then refined with `RLHF` (Reinforcement Learning from Human Feedback), where human reviewers rated its answers so the model learned to be helpful, honest and safe.
   - It keeps the conversation context, so follow-up questions such as "explain that more simply" work naturally.
   - The name explains itself: **G**enerative (it creates new text), **P**re-trained (learned in advance from huge data), **T**ransformer (the neural architecture it uses).

   Pros
   - Instant answers, available round the clock, in many languages including Bangla.
   - Helps with writing, summarising, translation, coding and debugging.
   - Explains a difficult topic in simple words, which is very useful for self-study.
   - Cuts cost and time in customer support, drafting letters and routine office work.
   - Generates ideas, outlines and first drafts quickly, removing the "blank page" problem.
   - Free or low-cost, so a student anywhere in the country can use it.

   Cons
   - **Hallucination** — it can state wrong facts with full confidence, inventing references, dates or laws that do not exist. Anything important must be verified.
   - Its knowledge has a `cut-off date`, so recent events may be missing or wrong.
   - It reflects the `bias` present in its training data, which can show up as one-sided or unfair answers.
   - **Privacy risk** if users paste confidential customer data or official documents into it.
   - Encourages over-dependence, and is easily misused for plagiarism or exam cheating.
   - It predicts likely text rather than truly understanding meaning, so its reasoning can fail on unusual problems, simple arithmetic or trick questions.
   - Running such models needs heavy computing power, which is costly and energy-hungry.

   Points to note
   - A safe line for an exam: ChatGPT is an excellent **assistant**, not an **authority**. Use it to draft, explain and brainstorm, then check the facts against a reliable source.

5. **What is Agentive AI? Compare Agentive AI with traditional Chatbot AI.** *[BUET Msc 03.10.2026 compact it 1465 (ET: BUET)]*

   Answer: `Agentive` (or agentic) AI is an AI system that takes a goal, **plans the steps by itself**, uses tools to carry them out, checks the result, and repeats until the goal is achieved. A traditional chatbot only answers the message in front of it; an agentic system actually does the work.

   The agentic loop
   ```
       Goal
         |
         v
      Plan the steps  <-------------+
         |                          |
         v                          |
      Act using tools / APIs        | not done yet
         |                          |
         v                          |
      Check the result -------------+
         |
         | done
         v
      Report back
   ```
   Example: told *"book me the cheapest flight to Chattogram next Friday"*, an agentic system searches several airline sites, compares fares, picks the cheapest, fills in the booking form and confirms — then reports back. A chatbot would only tell you *how* to book a flight.

   | Point | Agentic AI | Traditional chatbot / AI |
   |---|---|---|
   | Core function | Runs tasks on its own to reach a goal | Does specific pre-programmed tasks |
   | Output | Actions, decisions, multi-step workflows | Answers, classifications, predictions |
   | Autonomy | High: plans and decides with little human help | Low: needs clear instructions, stays inside set limits |
   | Learning | Learns from experience, adapts in real time | Learns from labelled data, needs retraining for new cases |
   | Adaptability | Handles changing situations | Struggles with unexpected changes |
   | Behaviour | Proactive | Reactive — replies to each prompt |
   | Tools | Calls APIs, databases, code, the web | Mostly text replies |
   | Memory | Keeps state across many steps | Usually only the current conversation |

   What an agentic system is built from
   - A `planner` that breaks the goal into steps.
   - `Tool use` — APIs, web search, code execution, databases.
   - `Memory` of what has already been tried.
   - A `feedback loop` that checks the result and retries if needed.

   Points to note
   - The risks are new as well. Because it acts without asking at every step, a wrong plan can cause real damage — a wrong booking, a wrong payment, a deleted file. Serious deployments therefore keep a `human in the loop` for any action that cannot be undone.

   What makes an agent
   ![An intelligent agent perceiving its environment through sensors, deciding by means of its internal program, and acting on the environment through actuators](images/ai-agent-gfg.webp)

   *A **traditional chatbot** answers the message in front of it and stops. An **agentic AI** has a goal: it perceives, plans a sequence of steps, **uses tools**, observes the result and adapts — looping until the goal is met. The difference is autonomy over several steps rather than a single reply. (Diagram: GeeksforGeeks, "Agents in Artificial Intelligence".)*

6. **What is Generative AI? Explain how Large Language Models (LLMs) work and discuss their applications and challenges.** *[Combined bank Assistant Programmer / Senior Officer (Assistant Programmer) 31-10-2026]*

   Answer: `Generative AI` is a type of Artificial Intelligence that can create new content—such as text, images, code, audio, or video—by learning patterns from large training datasets. `Large Language Models (LLMs)` are a major kind of Generative AI built specifically to understand and generate human language.

   How Large Language Models (LLMs) Work
   - **1. Tokenization and Embeddings:** The model breaks input text into small pieces called `tokens` (words or parts of words) and turns each token into a number vector (`embedding`) that captures its meaning.
   - **2. Transformer Architecture & Self-Attention:** Modern LLMs use the `Transformer` architecture. Its `self-attention` mechanism lets the model look at all words in a sentence at once and understand how they relate to each other (for example, knowing whether "bank" means a river bank or a financial bank).
   - **3. Next-Token Prediction:** At its core, an LLM predicts the most likely next token given all previous tokens. By repeating this step one token at a time, it builds full sentences, answers, and code.
   - **4. Pre-training and Fine-tuning:** First, the model is pre-trained on huge amounts of text to learn grammar, facts, and reasoning. Then it is fine-tuned (often using `RLHF` — Reinforcement Learning from Human Feedback) so its answers are helpful, safe, and follow instructions.

   Applications of LLMs
   - **Chatbots & Customer Support:** Answering customer queries 24/7.
   - **Software Development:** Writing, explaining, and debugging code.
   - **Content & Document Work:** Summarizing long reports, drafting emails, and translating languages.

   Challenges of LLMs
   - **Hallucinations:** LLMs can sometimes invent false facts while sounding confident.
   - **Bias and Privacy:** Models may repeat biases from training data or leak sensitive information if private data is shared with them.
   - **High Cost & Outdated Knowledge:** Training and running LLMs need expensive GPUs, and static models do not know events after their training cutoff without external tools.

7. **What is an agentic AI system, and how does it interact with external tools and data sources? Explain the roles of Model Context Protocol (MCP) and an agent harness in an agentic AI system. Identify two common risks associated with agentic AI systems and explain appropriate mitigation strategies for each.** *[Combined bank Assistant Programmer / Senior Officer (Assistant Programmer) 31-10-2026]*

   Answer: An `agentic AI system` is an AI system powered by an LLM that can plan steps, make decisions, and take actions on its own to reach a goal—rather than only answering a single prompt. It interacts with external tools and data sources through structured tool calls (such as reading files, querying databases, or calling APIs), observing the results, and deciding the next step in a loop.

   Role of Model Context Protocol (MCP) and Agent Harness
   - **Model Context Protocol (MCP):** MCP is an open standard (often compared to a universal "USB-C port" for AI) that connects an AI model to external tools, databases, and files in a consistent way. Instead of writing custom integration code for every app, developers expose tools through an `MCP server`, and the AI client discovers and calls them using a standard format.
   - **Agent Harness:** The `agent harness` is the runtime wrapper around the LLM. It manages the execution loop (plan $\rightarrow$ call tool $\rightarrow$ read output $\rightarrow$ repeat), keeps track of conversation memory and state, enforces timeouts or step limits, and handles errors when a tool fails.

   Two Common Risks and Mitigation Strategies
   - **1. Prompt Injection & Unintended Tool Abuse:**
     - *Risk:* Malicious instructions hidden inside an email, web page, or database row can trick the agent into misusing its tools (for example, deleting files or leaking private data).
     - *Mitigation:* Treat all external data as untrusted input, apply `least-privilege` permissions to MCP servers, and require **Human-in-the-Loop (HITL)** approval before running destructive or high-impact actions.
   - **2. Runaway Loops & Data Exfiltration:**
     - *Risk:* An agent can get stuck calling a failing tool repeatedly (wasting money and API limits) or accidentally send sensitive internal data to an external endpoint.
     - *Mitigation:* Run the agent harness inside an isolated `sandbox` with strict outbound network allowlists, enforce maximum step/token budgets, and keep full audit logs of every tool call.

8. **What is Retrieval-Augmented Generation (RAG)? Briefly explain the main steps involved in designing a RAG pipeline. Explain the role of a vector database in RAG and how RAG improves the accuracy and relevance of LLM-generated responses.** *[Combined bank Assistant Programmer / Senior Officer (Assistant Programmer) 31-10-2026]*

   Answer: `Retrieval-Augmented Generation (RAG)` is an AI technique that connects a Large Language Model (LLM) to an external knowledge base. Before answering a user's question, the system fetches relevant facts from trusted documents and gives them to the LLM as context.

   Main Steps in a RAG Pipeline
   - **1. Document Loading & Chunking:** Gather private or domain documents (PDFs, policies, manuals) and split them into small, readable pieces called `chunks`.
   - **2. Embedding & Indexing:** Pass each chunk through an `embedding model` to turn its text into a numerical vector that represents its meaning, then store those vectors in a `vector database`.
   - **3. Query Embedding & Retrieval:** When a user asks a question, convert the question into a vector using the same embedding model and search the vector database for the top-$k$ most similar chunks.
   - **4. Prompt Augmentation:** Combine the retrieved chunks with the user's original question inside a prompt (e.g., "Answer using only the context below...").
   - **5. Generation:** Send the augmented prompt to the LLM, which writes the final answer grounded in those retrieved facts.

   Role of a Vector Database in RAG
   A `vector database` (such as FAISS, Pinecone, ChromaDB, or `pgvector`) stores high-dimensional embeddings and runs fast **similarity searches** (using metrics like cosine similarity). Because it compares *meaning* rather than exact keywords, it can find relevant passages even when the user uses different words than the document.

   How RAG Improves Accuracy and Relevance
   - **Reduces Hallucinations:** The LLM bases its answer on real, retrieved documents instead of guessing from memory.
   - **Up-to-Date & Private Knowledge:** Organizations can update documents in the vector database anytime without paying to retrain the LLM, and the model can answer questions about internal company data safely.

9. **What is Agentic AI? Explain its major components and working mechanism. How does Agentic AI differ from a standard chatbot?** *[Combined Bank Assistant Engineer (IT) 28.11.2026 (ET: CTI)]*

   Answer: `Agentic AI` refers to AI systems that can independently plan multi-step tasks, use external tools (like APIs, databases, or files), and make decisions to achieve a goal with minimal human help. While a standard chatbot only replies to prompts, Agentic AI actively *takes actions*.

   ![Diagram illustrating how Agentic AI perceives a goal, plans steps, uses external tools, and reflects in a loop](images/agentic-ai-gfg.webp)

   *How an Agentic AI system plans, uses tools, and reflects to complete a goal. (Diagram: GeeksforGeeks, "What is Agentic AI?".)*

   Major Components of Agentic AI
   - **Perception (Input Layer):** Reads user goals and observes data from files, APIs, or system outputs.
   - **Planning & Reasoning (LLM Brain):** Breaks a big goal into smaller ordered steps and decides which tool to call next.
   - **Memory:** Uses `short-term memory` to track the current task steps and `long-term memory` (like vector databases) to recall past knowledge.
   - **Tool Use / Action Execution:** Connects to external software, scripts, or databases to fetch live data or perform actions.
   - **Reflection / Self-Correction:** Checks whether a tool output succeeded; if it failed, the agent adjusts its plan and retries.

   Working Mechanism (Reason + Act Loop)
   - **1. Receive Goal:** A user gives an objective (e.g., "Check today's failed transactions and email a summary").
   - **2. Plan & Act:** The agent breaks the task into steps and calls the database tool to fetch failed transactions.
   - **3. Observe & Reflect:** It reads the query result; if an error occurs, it fixes the query and retries.
   - **4. Complete:** Once all steps succeed, it sends the email and reports back.

   Agentic AI vs Standard Chatbot

   | Feature | Standard Chatbot | Agentic AI |
   |---|---|---|
   | Primary Role | Answers questions in text | Plans and completes multi-step tasks |
   | Autonomy | Low (waits for each prompt) | High (acts across multiple steps on its own) |
   | Tool Access | Mostly text-only or basic lookup | Deeply integrated with APIs, DBs, and tools |
   | Error Handling | Stops or guesses | Reflects on errors and retries differently |

## Supervised Learning (Decision Trees) (4)

1. **What is Machine Learning? Mention some real-life applications.** *[Combined Bank Officer (IT) 09.05.2026 debug it (ET: N/A)]*

Answer: `Machine learning` is a branch of AI in which systems find patterns in data and use them to make predictions or decisions, without a human coding every rule. The algorithm is given training data, builds a `model` from it, and that model then handles new, unseen data.

   The reversal from ordinary programming
   ```
      Traditional programming :  rules + data   ->  computer  ->  answers
      Machine learning        :  data + answers ->  computer  ->  RULES
   ```
   Nobody can write down every rule for recognising a handwritten digit, but we can show the machine 60,000 examples and let it work the rules out itself.

   - Three types: `supervised` (labelled data), `unsupervised` (unlabelled data), `reinforcement` (learning from reward and penalty).

   Real-life applications
   - **Banking** — credit scoring, loan default prediction, card fraud detection, anti-money-laundering alerts. A transaction far from your usual pattern is blocked within milliseconds.
   - **Email and messaging** — spam filtering and smart reply suggestions.
   - **E-commerce** — product recommendation on Daraz or Amazon, demand forecasting, dynamic pricing.
   - **Healthcare** — disease prediction, cancer detection from X-ray and MRI images, drug discovery.
   - **Speech and language** — voice assistants, speech to text, Google Translate, ChatGPT.
   - **Security** — face recognition, fingerprint matching, intrusion detection.
   - **Transport** — traffic and route prediction in Google Maps, fare estimation, self-driving cars.
   - **Agriculture** — crop disease detection from a leaf photo, yield and weather prediction.

   Points to note
   - Machine learning sits **inside** AI, and deep learning sits inside machine learning: `AI ⊃ ML ⊃ DL`. Examiners often ask for this nesting along with the definition.
   - ML needs three things together: enough `data`, a suitable `algorithm`, and enough `computing power`. If any one is missing, an ordinary rule-based program is usually the better choice.

   Where ML sits
   ![Artificial intelligence containing machine learning, which in turn contains deep learning, drawn as nested circles](images/ai-ml-dl-gfg.webp)

   *Machine learning is the part of AI that **learns from data** instead of following rules written by a programmer. Real-life applications: product recommendation, fraud detection, speech recognition, medical diagnosis, credit scoring, machine translation and self-driving cars. (Diagram: GeeksforGeeks, "AI vs Machine Learning vs Deep Learning".)*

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

   How the tree is built
   ![A decision tree with feature tests at its internal nodes and class predictions at its leaves](images/decision-tree-gfg.webp)

   *Strengths: it is interpretable, needs no feature scaling and handles both numeric and categorical data. Weakness: a deep tree memorises the training set, so it **overfits** — which is why trees are usually pruned or combined into a **random forest**. (Diagram: GeeksforGeeks, "Decision Tree".)*

3. **What is machine learning? Differentiate among supervised learning vs unsupervised learning vs reinforcement learning.** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 339 (ET: BIBM)]*

Answer: `Machine learning` is the branch of AI in which a system learns patterns from data and improves its performance on a task without being explicitly programmed for every rule.

   The three types differ mainly in **what the model is given to learn from**.

   | Point | Supervised | Unsupervised | Reinforcement |
   |---|---|---|---|
   | Data | Labelled input-output pairs | Unlabelled data only | No dataset; an environment to explore |
   | Feedback | The correct answer for each sample | None at all | Reward or penalty after each action |
   | Goal | Predict the label of new data | Find hidden groups or structure | Choose actions that maximise total reward |
   | Sub-types | Classification, regression | Clustering, association, dimensionality reduction | Positive and negative reinforcement |
   | Algorithms | Decision tree, SVM, KNN, logistic regression | K-Means, DBSCAN, PCA, Apriori | Q-learning, SARSA, Deep Q-Network |
   | Data volume | High | Medium | High (millions of trials) |
   | Accuracy check | Easy — compare with the true label | Hard — no true label exists | Measured by total reward collected |
   | Example | Predicting loan default from past records | Segmenting bank customers by behaviour | A robot learning to walk, game playing |

   One task, all three ways
   ```
      Supervised    : 10,000 loan records marked REPAID / DEFAULTED
                      -> predict whether a new applicant will default

      Unsupervised  : the same records with NO outcome column
                      -> discover natural customer segments the bank
                         did not know existed

      Reinforcement : a system that sets the loan limit, gets +reward
                      when a loan is repaid and -penalty when it
                      defaults -> learns the best limit policy
   ```

   Points to note
   - A quick exam rule: **labels present → supervised; no labels → unsupervised; rewards instead of labels → reinforcement.**
   - `Semi-supervised learning` is a fourth type, mixing a small labelled set with a large unlabelled one. It is used when labelling is expensive, which is the usual case in practice.

   The three families
   ![Machine learning divided into supervised, unsupervised and reinforcement learning, each with its data requirements and typical algorithms](images/ml-types-gfg.webp)

   *Supervised needs labels, unsupervised needs none, reinforcement needs an environment that gives feedback. (Diagram: GeeksforGeeks, "Types of Machine Learning".)*

   ![A decision tree splitting a dataset at each internal node on the value of one feature, with the predicted class at each leaf](images/decision-tree-gfg.webp)

   *A decision tree is the most readable supervised model: each internal node asks about one feature, each branch is an answer, and each leaf is a prediction. (Diagram: GeeksforGeeks, "Decision Tree".)*

4. **(ক) Decision Tree কী? উদাহরণসহ বর্ণনা করুন।** *[17th NTRCA Lecturer (ICT) (CSE): 2023 compact it 605 (ET: N/A)]*

Answer: A `decision tree` is a supervised learning method used for both classification and regression. It works like a **flowchart**: each internal node tests an attribute, each branch is an outcome of that test, and each leaf gives the final prediction. Decision trees are valued for being easy to interpret, flexible, and needing very little data preprocessing.

   Structure
   - `Root node` — the first split, covering the whole dataset.
   - `Internal nodes` — attribute tests that divide the data further.
   - `Branches` — the possible values of an attribute.
   - `Leaf nodes` — the final output: a class label for classification, or a number for regression.

   ![Working of a decision tree predicting whether a person likes computer games: the root tests Age under 15, the no branch tests whether the person is male, and the leaves carry prediction scores of plus 2, plus 0.1 and minus 1](images/decision-tree-gfg.webp)

   *A decision tree asks one feature test at a time until it reaches a leaf. (Diagram: GeeksforGeeks, "Decision Tree".)*

   Example — a bank deciding whether to approve a loan
   ```
                    +-------------------+
                    | Income > 50,000 ? |
                    +-------------------+
                       /             \
                    No/               \Yes
                     /                 \
               [ Reject ]      +----------------------+
                               | Credit history good? |
                               +----------------------+
                                  /             \
                               No/               \Yes
                                /                 \
                          [ Reject ]      +------------------+
                                          | Existing loan ?  |
                                          +------------------+
                                             /          \
                                          Yes/            \No
                                           /               \
                              [ Approve with limit ]   [ Approve ]
   ```
   Reading it: an applicant earning 80,000 with a good credit history and no existing loan follows the right-hand path at every step and reaches **"Approve"**. An applicant earning 30,000 is rejected at the very first question, without any other feature being looked at.

   How the splitting attribute is chosen
   The tree prefers splits that produce **purer** subsets, where most items share one class.
   - `Entropy` measures impurity or uncertainty. A 50/50 mix is maximally uncertain; a group with only one class has entropy 0.
   - `Information Gain` measures how much a split reduces entropy:
   ```
      Gain(S, A) = Entropy(S) - Σ (|Sv| / |S|) x Entropy(Sv)
   ```
   The attribute with the **highest gain** becomes the node.
   - `Gini Index` measures how often a randomly chosen item would be misclassified:
   ```
      Gini = 1 - Σ pᵢ²
   ```
   Lower means purer: 0 for a pure group, 0.5 for an even two-class mix. Gini is cheaper to compute and is what scikit-learn uses by default, though it tends to favour splits producing equal-sized children.

   Tree-building procedure
   ```
      1. Place all training instances at the root
      2. Pick the attribute with the highest information gain
      3. Recursively build subtrees on the subsets each branch receives
      4. If a node holds only one class, make it a leaf with that label
      5. If no attributes remain, label the node by majority vote
      6. If no instances remain, use the parent's majority vote
   ```

   Points to note
   - If the tree is allowed to grow until every leaf is pure, it memorises the training data — classic `overfitting`. `Pruning` removes weak branches, and limiting the maximum depth has the same effect.
   - A single tree is unstable: a small change in the data can give a very different tree. `Random Forest`, which averages many trees, fixes this.

   ডিসিশন ট্রি
   ![A decision tree in which each internal node tests one attribute, each branch represents an outcome of that test, and each leaf holds a class label](images/decision-tree-gfg.webp)

   *প্রতিটি **অভ্যন্তরীণ নোড** একটি বৈশিষ্ট্য নিয়ে প্রশ্ন করে, প্রতিটি **শাখা** সেই প্রশ্নের একটি উত্তর, আর প্রতিটি **পাতা** চূড়ান্ত সিদ্ধান্ত। কোন বৈশিষ্ট্য দিয়ে ভাগ করা হবে তা ঠিক হয় **Information Gain / Entropy** বা **Gini Index** দেখে — যে বৈশিষ্ট্য সবচেয়ে বেশি বিশুদ্ধ ভাগ তৈরি করে, সেটিই আগে বসে। (Diagram: GeeksforGeeks, "Decision Tree".)*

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

Answer: `Reinforcement Learning (RL)` is the type of machine learning in which an `agent` learns a sequence of decisions through **trial and error** by interacting with an `environment`. There is no dataset of correct answers — after each action the agent receives a `reward` (positive feedback) or a penalty, and over time it learns which actions are best.

   The core terms
   - `Agent` — the learner or decision maker.
   - `Environment` — the world the agent acts in.
   - `State (S)` — the current situation of the environment.
   - `Action (A)` — a move the agent can make.
   - `Reward (R)` — the numeric feedback returned after an action.
   - `Policy (π)` — the rule that maps a state to an action. Learning the best policy is the whole goal.

   ![Reinforcement learning in ML: raw data feeds an environment, the agent and environment form a closed loop in which the agent acts and the environment returns a new state, and the output is the learned grouping](images/reinforcement-learning-gfg.webp)

   *The agent–environment loop: act, receive reward and new state, repeat. (Diagram: GeeksforGeeks, "Reinforcement Learning".)*

   ```
      +---------+   action A(t)      +-------------+
      |  AGENT  | -----------------> | ENVIRONMENT |
      |         | <----------------- |             |
      +---------+  state S(t+1)      +-------------+
           ^        reward R(t+1)           |
           |                                |
           +--------- update policy --------+
   ```

   How learning happens
   - The agent observes the state, takes an action, receives a reward and the next state, then updates its policy.
   - The goal is to maximise **total** reward over time, not just the immediate reward. An action giving a small reward now but leading to a large one later is the right choice.
   - `Exploration vs exploitation` — the agent must sometimes try a new action to discover something better, and other times use the best action it already knows. Too much of either and it learns badly.

   Two kinds of reinforcement
   - `Positive` — reward the behaviour you want.
   - `Negative` — remove an unpleasant outcome to encourage the right action.

   Simple example — a robot learning to reach a door
   ```
      state   : robot is at position (2,3)
      action  : move left / right / up / down
      reward  : +10 reaching the door
                -10 hitting a wall
                 -1 for every step taken   (encourages a SHORT path)

      After thousands of attempts the robot learns a policy
      that reaches the door in the fewest steps.
   ```

   - **Algorithms:** `Q-learning` (learns the best action for each state), `SARSA`, and `Deep Q-learning`, which uses a neural network to handle complex state-action relationships.
   - **Applications:** gaming and simulation, robotics, self-driving cars, healthcare and finance, recommendation systems, and industrial and energy management.

   Points to note
   - The drawbacks: RL needs an enormous number of training trials, converges slowly, and is computationally expensive. It also needs a safe environment or a simulator to practise in — you cannot let a real car learn by crashing.
   - Designing the reward is the hardest part. A badly chosen reward makes the agent find a loophole instead of doing the intended job, which is called `reward hacking`.

   The reinforcement learning loop
   ![An agent observing the state of an environment, taking an action, and receiving a reward and a new state, repeating the cycle to learn a policy that maximises long-term reward](images/reinforcement-learning-gfg.webp)

   *There is no training set. The **agent** observes a **state**, chooses an **action**, and the **environment** returns a **reward** and a new state. Over many episodes the agent learns a **policy** that maximises cumulative reward — balancing **exploration** of new actions against **exploitation** of what already works. (Diagram: GeeksforGeeks, "Reinforcement Learning".)*

3. **Weak and strong learner ensemble learning in Machine learning.** *[GTCL Assistant Engineer (CSE) 2022 compact it 686 (ET: BUET)]*

Answer: `Ensemble learning` combines several machine learning models so that the group performs better than any single model alone. Aggregating predictions from different models reduces errors, handles variance, and produces a more robust result.

   Weak learner vs strong learner
   - A `weak learner` is a model that performs only slightly better than random guessing. A shallow decision tree with one or two splits — a `decision stump` — is the classic example.
   - A `strong learner` is a model with high accuracy.
   - The central idea of `boosting` is to **convert a set of weak learners into a strong learner**. Many models that are each only a little better than chance, combined correctly, give one model that is very accurate.
   - The individual models in an ensemble are called `base learners`. In stacking, a `meta learner` combines their predictions.

   The main ensemble methods

   **1 — Voting (max voting)**
   - Mainly for classification. Several models predict independently and the final output is decided by votes.
   - `Hard voting` — the class with the most votes wins. `Soft voting` — the class with the highest average predicted probability wins. `Weighted voting` — better models get bigger weights.
   - For regression, the `averaging method` simply averages the predictions.

   **2 — Bagging (Bootstrap Aggregation)**
   - Trains many models **independently and in parallel**, each on a random bootstrap sample of the training data (sampling with replacement).
   - Results are aggregated: average for regression, majority vote for classification.
   - It mainly **reduces variance and overfitting**.
   - `Random Forest` is related but goes further: it also picks a random subset of features at each split, while plain bagging uses all features.

   **3 — Boosting**
   - Trains models **sequentially**, each new model focusing on the errors its predecessors made.
   - The final prediction is a weighted combination of all models.
   - It mainly **reduces bias and improves accuracy**.
   - Examples: `Gradient Boosting`, `XGBoost`, `AdaBoost`.

   **4 — Stacking**
   - Several different base models are trained, and their predictions become new features. A `meta-learner` is then trained on those predictions to produce the final output.
   - `Blending` is similar, but the meta-learner is trained on predictions from a separate validation set instead of cross-validated predictions.

   ```
      Bagging  : models trained in PARALLEL on different samples
                 -> reduces VARIANCE  (fixes overfitting)

      Boosting : models trained in SEQUENCE, each fixing the last one's
                 mistakes -> reduces BIAS  (fixes underfitting)

      Stacking : different model types, combined by a meta-learner
   ```

   Advantages of ensembles
   - Better predictive performance than any single model.
   - Lower error and greater robustness.
   - Reduced variance (bagging) and reduced bias (boosting).
   - Less overfitting and less sensitivity to noise.
   - Greater stability — the result does not swing wildly with a small change in the data.

   Points to note
   - The cost is interpretability and speed. One decision tree can be drawn on a page and explained to an auditor; a forest of 500 trees cannot, and it takes far longer to train and to run.

   Weak learners made strong
   ![Bagging, in which several models are trained in parallel on bootstrap samples and their predictions combined by voting or averaging](images/bagging-gfg.webp)

   ***Bagging** trains many models **in parallel** on different bootstrap samples and averages them. It attacks **variance** — random forest is bagging applied to decision trees. (Diagram: GeeksforGeeks, "Bagging vs Boosting".)*

   ![Boosting, in which models are trained one after another, each new model concentrating on the examples its predecessors got wrong](images/boosting-gfg.webp)

   ***Boosting** trains models **sequentially**, each one concentrating on the mistakes of the last. It attacks **bias** — AdaBoost, Gradient Boosting and XGBoost all work this way. A **weak learner** is any model slightly better than guessing; ensembling turns a crowd of them into a strong one. (Diagram: GeeksforGeeks, "Bagging vs Boosting".)*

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

   What over-training looks like
   ![Underfitting, good fit and overfitting shown as three curves through the same scatter of points, the overfitted curve passing exactly through every training point](images/overfitting-gfg.webp)

   *Train too long on one dataset and the model stops learning the **pattern** and starts memorising the **noise**. Training accuracy keeps climbing while validation accuracy turns and falls — the classic signature of overfitting. (Diagram: GeeksforGeeks, "Underfitting and Overfitting in Machine Learning".)*

2. **What causes high training accuracy but low testing accuracy in a machine learning model, and what are its reasons and mitigation techniques?** *[BUET Msc 03.10.2026 compact it 1465 (ET: BUET)]*

   Answer: This is `overfitting`. The model has learned the noise and random quirks of the training data along with the real patterns, so it effectively **memorises** the training set. It does very well on data it has already seen and badly on anything new.

   ![Three scatter plots of two classes with a decision boundary drawn through each: under-fitting with a straight line that misclassifies many points, appropriate fitting with a smooth curve, and over-fitting with a wildly contorted boundary that wraps around individual points](images/overfitting-gfg.webp)

   *Underfitting, good fit, and overfitting. The overfitted boundary bends around every single point. (Diagram: GeeksforGeeks, "Underfitting and Overfitting in Machine Learning".)*

   What it looks like in practice
   ```
      Training accuracy : 99%     <- looks excellent
      Testing  accuracy : 68%     <- the real picture

      A gap this wide is the signature of overfitting.
   ```
   It is like a student who memorised last year's question paper — perfect on that paper, lost on a new one.

   In terms of bias and variance
   - Overfitting = **low bias + high variance**. The model is very flexible and reacts strongly to the training data, treating noise as if it were signal.
   - Underfitting is the opposite = **high bias + low variance**. The model is too simple, makes strong assumptions, and misses real patterns. Its results barely change even when the data does.

   Causes of overfitting
   - The model is **too complex** for the problem (too many layers or parameters).
   - **Too many features**, including irrelevant ones.
   - **Too little training data**, so the model can simply remember all of it.
   - **No regularization** to hold the weights back.
   - **High variance** in the model itself.
   - Training for too many epochs, long past the point where validation error stopped improving.

   How to reduce it
   - **Collect more training data** — the single most effective fix when it is possible. `Data augmentation` (rotating, flipping or cropping images) creates more variety artificially.
   - **Reduce model complexity** — fewer layers or parameters, feature selection to drop useless columns, and pruning for decision trees.
   - **Apply regularization** — `L1 (Lasso)` shrinks useless feature weights to zero; `L2 (Ridge)` keeps all weights small.
   - **Use dropout** in neural networks — randomly switch off a fraction of neurons during each training pass, so the network cannot depend on any one path.
   - **Use early stopping** — halt training at the epoch where validation error is lowest.
   - **Clean noisy data** and fix wrong labels, which the model would otherwise learn faithfully.
   - **Use k-fold cross-validation** to confirm the result holds across several different splits, not just one lucky one.

   Points to note
   - This is the `bias-variance trade-off`. Raising model complexity lowers bias but raises variance, risking overfitting. Simplifying lowers variance but raises bias, risking underfitting. The aim is the balance point in between — and the validation set is exactly what you use to find it.

   High train, low test
   ![The three fitting regimes — underfitting, optimal fit and overfitting — illustrated on the same data](images/overfitting-gfg.webp)

   *High training accuracy with low test accuracy **is** overfitting. The model has memorised examples it will never see again. (Diagram: GeeksforGeeks, "Underfitting and Overfitting in Machine Learning".)*

   ![The bias-variance trade-off, with total error falling as bias drops and rising again as variance grows, the minimum lying between the two](images/bias-variance-gfg.webp)

   *Formally it is the **bias-variance trade-off**: underfitting is high bias, overfitting is high variance, and the best model sits at the minimum of total error between them. (Diagram: GeeksforGeeks, "Bias-Variance Trade Off".)*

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

   Fixing it
   ![Underfitted, well-fitted and overfitted models drawn over the same training points](images/overfitting-gfg.webp)

   *Remedies, in rough order of effort: get **more data**, use **cross-validation**, **simplify the model**, add **regularisation** (L1/L2), use **dropout** in neural networks, apply **early stopping**, and **prune** decision trees. (Diagram: GeeksforGeeks, "Underfitting and Overfitting in Machine Learning".)*

## Search Algorithms (Informed vs Uninformed Search) (2)

1. **Write down the difference between informed and uninformed search algorithm.** *[DPDC Junior Assistant Manager (JAM) 27.06.2025 compact it 1440 (ET: BUET)]*

Answer: The difference is simple: an **informed** search has extra information telling it roughly how close it is to the goal; an **uninformed** search has none and must search blindly.

   - `Informed search` (also called **heuristic search**) uses a `heuristic` — extra information that estimates how close the current state is to the goal. This lets it concentrate on the most promising paths.
   - `Uninformed search` (also called **blind search**) uses no knowledge about the goal at all. It relies only on the problem definition and explores systematically.

   | Parameter | Informed Search | Uninformed Search |
   |---|---|---|
   | Search strategy | Concentrates on the most promising paths | Explores nodes systematically, with no guidance |
   | Efficiency | More efficient — it shrinks the search space | Less efficient — may visit many unnecessary states |
   | Speed | Usually finds a solution faster | Usually slower, especially in large spaces |
   | Optimality | Can be optimal if the heuristic is well designed | Some algorithms guarantee optimality under certain conditions |
   | Computational cost | Usually lower, because the search is guided | Often higher, due to exhaustive exploration |
   | Memory requirement | Often higher — it stores heuristic data and priority queues | Usually lower |
   | Evaluation function | Uses an evaluation or heuristic function | Uses none |
   | Suitable for | Complex problems with large search spaces | Simple or small search problems |

   The algorithms in each group
   ```
      UNINFORMED (blind)            INFORMED (heuristic)
      - Breadth-First Search (BFS)  - A* Search
      - Depth-First Search  (DFS)   - Greedy Best-First Search
      - Depth-Limited Search (DLS)
      - Iterative Deepening (IDDFS)
      - Uniform Cost Search (UCS)
   ```

   An everyday comparison
   ```
      Looking for a house in a large city:

      Uninformed : walk down every street in order until you find it.
                   Guaranteed to work, but slow.

      Informed   : you know the house is somewhere north, so you walk
                   north first. The "it is north" hint is the HEURISTIC.
                   Far fewer streets walked.
   ```
   In `A*` the heuristic is combined with the real cost so far: `f(n) = g(n) + h(n)`, where `g(n)` is the cost already spent to reach node n and `h(n)` is the estimated cost remaining. Greedy best-first uses `h(n)` alone, which makes it faster but not reliable.

   Points to note
   - A heuristic is only an **estimate**, so a badly chosen one can send the search in the wrong direction and make it slower than a blind search.
   - Informed search trades **memory for speed**: it has to keep the heuristic values and a priority queue, which uninformed search does not need.

2. **How $\alpha$-$\beta$ pruning is better than minimax search in game planning?** *[ICT Ministry Assistant Programmer 2017 compact it 1243 (ET: N/A)]*

Answer: `Minimax` is the standard game-tree search. Two players take turns: the `maximizer` picks the child with the highest value, and the `minimizer` picks the lowest. To find the best move it evaluates **every** node of the tree, which becomes impossibly slow as the depth grows.

   `Alpha-beta pruning` is an optimization of minimax. It returns **exactly the same result** while skipping branches that cannot affect the outcome. This cuts computation time by a huge factor, which lets the program search much deeper in the same time.

   What alpha and beta mean
   - `Alpha` — the best value the **maximizer** can already guarantee at that level or above.
   - `Beta` — the best value the **minimizer** can already guarantee at that level or below.
   - Both start at `−∞` and `+∞` and are passed down the tree, tightening as the search proceeds.

   The pruning condition
   ```
      After evaluating each child, check:   if (beta <= alpha) -> PRUNE

      The remaining children of that node are skipped, because the
      opponent would never allow this node to be reached - a better
      option already exists elsewhere.
   ```

   Worked example
   ```
      Tree:  root A, children B and C
             B's children D and E,  C's children F and G
             leaf values: D = (3, 5),  E = (6, 9),  F = (1, 2)

      1. At D : leaves 3 and 5  ->  D = 5.  B's beta becomes 5.
      2. At E : first leaf is 6. Since 6 >= 5, beta <= alpha holds,
                so E STOPS. Its leaf 9 is never examined.
      3. B = 5, so A's alpha becomes 5.
      4. At F : leaves 1 and 2  ->  F = 2. At C, beta becomes 2,
                which is <= alpha (5), so C STOPS and G is never computed.
      5. The optimal value at A is 5 - exactly what plain minimax
         would give, but the 9 and the whole G subtree were skipped.
   ```

   Why it is better than plain minimax

   | Point | Minimax | Alpha-Beta Pruning |
   |---|---|---|
   | Nodes examined | Every node in the tree | Only nodes that can change the result |
   | Result | Optimal | **Exactly the same optimal result** |
   | Speed | Slow | Much faster |
   | Search depth possible in the same time | Shallow | Far deeper |
   | Memory | Same | Same |

   Points to note
   - Pruning **never changes the answer**. It only avoids work that could not have affected it. This is why it is a pure win — there is no accuracy traded away for the speed.
   - How much it saves depends on `move ordering`. If the best moves are examined first, far more branches can be cut. This is why real chess engines spend effort ordering moves before searching.
   - The deeper search it allows is the real benefit: a chess program that can look two or three moves further ahead in the same time plays noticeably better.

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

   The algorithm for market baskets
   ![The Apriori algorithm finding frequent itemsets level by level, pruning any itemset whose subsets are not themselves frequent, and then generating association rules](images/apriori-gfg.webp)

   *The answer is **Apriori** (or its faster successor, FP-Growth). It rests on one observation — the **Apriori property**: if an itemset is frequent then all its subsets are frequent, so any itemset with an infrequent subset can be discarded without counting it. Rules are then scored by **support**, **confidence** and **lift**. (Diagram: GeeksforGeeks, "Apriori Algorithm".)*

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

   How k-means converges
   ![K-means clustering: points assigned to the nearest centroid, centroids moved to the mean of their assigned points, and the two steps repeated until the assignment stops changing](images/kmeans-gfg.webp)

   *Two steps repeated until nothing changes: **assign** every point to its nearest centroid, then **move** every centroid to the mean of the points assigned to it. The result depends on the initial centroids, which is why k-means is usually run several times — and **k** itself is chosen by the elbow or silhouette method. (Diagram: GeeksforGeeks, "K means Clustering".)*
