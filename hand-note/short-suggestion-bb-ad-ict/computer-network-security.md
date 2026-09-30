# Cyber Security — Short Suggestion (Bangladesh Bank AD)

Extracted from `hand-note/computer-network-security.md` — only the topics from Sir's short suggestion list. Counts are written as **(MCQ count, Written count)**.

## Topics

1. Cryptography Basics (Encryption, Symmetric/Asymmetric, Ciphers, DES/AES) (5, 19)
2. Public-Key Cryptography (RSA, Diffie-Hellman, PKI) (3, 9)
3. Hashing (MD5, SHA, Avalanche Effect) & Hashing vs Encryption (1, 5)
4. Digital Signature, Digital Certificate & Certificate Authority (5, 7)
5. Firewall, DMZ, Proxy, Blacklist/Whitelist, ACL (5, 21)
6. IDS & IPS (Intrusion Detection / Prevention Systems) (0, 0)
7. VPN & IPsec (1, 7)
8. Phishing, Cyber Attack Types & Hackers (1, 11)
9. Network Attacks (MITM, Spoofing, DoS/DDoS, ARP/DHCP/MAC/DNS, Sniffing, Session Hijacking) (6, 22)
10. Web Vulnerabilities (SQL Injection, XSS, CSRF, Web Server Security) (6, 19)

---

## Cryptography Basics (Encryption, Symmetric/Asymmetric, Ciphers, DES/AES) (5, 19)

### What is cryptography?
- **Cryptography** turns readable data into unreadable form so only the right person can read it.
- It gives **confidentiality, integrity, authentication and non-repudiation**.
- **Plaintext** = original message. **Ciphertext** = coded message. **Key** = secret value used by the algorithm. **Encryption** = plaintext → ciphertext. **Decryption** = ciphertext → plaintext.

```mermaid
flowchart LR
    A[Plaintext] -->|Encrypt with key| B[Ciphertext]
    B -->|Decrypt with key| C[Plaintext]
```
The diagram shows the two-way process; the key controls both steps.

### Working steps
1. Write the plaintext. 2. Choose an algorithm (AES, RSA…). 3. Apply a key. 4. Encrypt. 5. Send ciphertext. 6. Decrypt with the correct key. 7. Use a hash to check integrity.

### Three families
| Family | Keys | Examples |
|---|---|---|
| Symmetric | One shared key | DES, 3DES, AES, Blowfish, RC4 |
| Asymmetric | Public + private key | RSA, ECC, Diffie-Hellman, ElGamal, DSA |
| Hash | No key | MD5, SHA-1, SHA-256 |

### Symmetric vs asymmetric
| Feature | Symmetric | Asymmetric |
|---|---|---|
| Keys | 1 shared | 2 (public/private) |
| Speed | Very fast | Slow |
| Data size | Large | Small |
| Key length | 128 / 256 bits | 2048 bits or more |
| Security features | Confidentiality | Confidentiality + authenticity + non-repudiation |
| Key sharing | Must share secret safely | Public key can be open |
| Use | Files, VPN, database | TLS, signatures, secure email |
- Formula (GfG): symmetric `P = D(K, E(K, P))`; asymmetric `P = D(Kd, E(Ke, P))`.
- **Hybrid approach:** asymmetric encryption exchanges a **symmetric session key**, then symmetric encryption protects the data (HTTPS/TLS).

### Classical ciphers
- **Substitution:** replace letters (Caesar, simple substitution, Vigenère).
- **Transposition:** move letter positions (Rail Fence, columnar).
- **Caesar cipher:** shift each letter by a fixed number. `E(x) = (x + n) mod 26`, `D(x) = (x − n) mod 26`. Example: HELLO with shift 3 = **KHOOR**. Only 26 keys → easy brute force.
- **Vigenère cipher:** polyalphabetic; the keyword repeats. `Ei = (Pi + Ki) mod 26`, `Di = (Ei − Ki + 26) mod 26`. Example: GEEKSFORGEEKS with key AYUSH → **GCYCZFMLYLEIM**.
- To solve a Vigenère MCQ: repeat the key under the text, add letter numbers (A=0…Z=25) mod 26.

### DES vs AES
| Aspect | DES | AES |
|---|---|---|
| Year | 1977 | 2001 |
| Designer | IBM | Rijmen & Daemen |
| Key | 56 bits | 128 / 192 / 256 bits |
| Block | 64 bits | 128 bits |
| Rounds | 16 | 10 / 12 / 14 |
| Structure | Feistel network | Substitution-permutation |
| Security | Weak, deprecated | Strong, world standard |
- DES round work: expansion, XOR with round key, substitution, permutation (high-level: split block in 2 halves, work on each). **3DES** repeats DES for extra safety.
- AES round work: byte substitution, shift rows, mix columns, add round key.

### Encoding vs encryption
- **Encoding** (Base64, ASCII) changes format only. It is **not security** and needs no key. That is why the MCQ "transformation of a message into encoded form" is **encoding**, while security uses encryption.

### Steganography
- Hides a secret message **inside an ordinary file** (image, audio) so nobody knows a secret exists. The GfG cryptography page only mentions it briefly (details not from GfG).

### Uses
- Password storage, HTTPS, digital currency, e-signatures, bank login, end-to-end chat encryption.

*Source (GfG): Cryptography and its types, Symmetric vs asymmetric encryption, What is cipher, Caesar cipher, Vigenère cipher, AES vs DES, Hashing vs encryption — https://www.geeksforgeeks.org/computer-networks/cryptography-and-its-types/ , https://www.geeksforgeeks.org/computer-networks/difference-between-symmetric-and-asymmetric-key-encryption/ , https://www.geeksforgeeks.org/computer-networks/what-is-cipher/ , https://www.geeksforgeeks.org/caesar-cipher-in-cryptography/ , https://www.geeksforgeeks.org/dsa/vigenere-cipher/ , https://www.geeksforgeeks.org/computer-networks/difference-between-aes-and-des-ciphers/ , https://www.geeksforgeeks.org/computer-networks/difference-between-hashing-and-encryption/. Steganography details and the Base64/encoding exam link are (not from GfG).*

**Previous MCQ questions:**
- **________ is the technique of hiding secret data within an ordinary, non-secret, file or message in order to avoid detection; the secret data is then extracted at its destination.** *[Sonali, Janata and RAKUB AE (IT)/ AHME/ AME 2020 compact it 178 (ET: N/A)]*
- **Which one is an encryption function?** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 57 (ET: N/A)]*
- **Which one of the following is false with respect to cryptography?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 108 (ET: N/A)]*
- **In a Vigenere cipher, plaintext is *mypassword* and key is *stream*. What is the cipher text?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 149 (ET: DU)]*
- **The transformation of a message into an encoded from is known as ________** *[Sonali Bank Limited Assistant Programmer 2016 compact it 252 (ET: N/A)]*

**Previous Written questions:**
- **Explain the concepts of encryption and decryption with an example.** *[Combined Bank Officer (IT) 09.05.2026 debug it (ET: N/A)]*
- **What is Encryption? What are the types? Explain the role of Encryption in security.** *[Senior Officer IT (Job ID: 10225) Date: 22-05-2026 (ET: N/A)]*
- **Write the differences among encryption, hashing, and digital signatures. Mention their uses in cybersecurity.** *[NPCBL Sub Assistant Engineer: Cyber Security Analyst Date: 11 July 2026 (ET: N/A)]*
- **Distinguish between Symmetric Encryption and Asymmetric Encryption. Give some examples of encryption algorithm. What are the different types of ciphers in cryptography? What are the factors to be considered for cryptographic strength?** *[Rupali Bank Ltd. Assistant Network Engineer 04.11.2023 compact it 533 (ET: MIST)]*
- **What is Symmetric and Asymmetric Encryption? Explain with example.** *[NPCBL Executive Trainee (Software) 26.05.2023 compact it 499 (ET: IBA)]*
- **What is symmetric and Asymmetric key explain with example?** *[Mongla Port Authority Assistant Programmer 2023 compact it 573 (ET: N/A)]*
- **What is Cryptography? Difference between Symmetric and Asymmetric encryption with example. Draw and design public key encryption using Hash function. Draw a diagram for e-commerce online transactions.** *[Combined Bank Senior Officer (IT) 13.10.2023 compact it 512 (ET: MIST)]*
- **The high level method of DES...** *[BPDB Assistant Engineer (CSE) 24.02.2023 compact it 450 (ET: BUET)]*
- **Difference between symmetric and asymetric key encryption.** *[BEPZA Programmer 03.11.2023 compact it 562 (ET: N/A)]*
- **Identify the type of algorithm? (i) MD5 (ii) AES (iii) RSA (iv) Diffie-Hellman** *[BAPEX Assistant General Manager (ICT) 20.01.2023 compact it 461 (ET: BUET)]*
- **(খ) Plaintext ও Cipher text এর পার্থক্য লিখুন।** *[17th NTRCA Lecturer (ICT) (CSE): 2023 compact it 614 (ET: N/A)]*
- **(ii) Symmetric Key Encryption and Asymmetric Key Encryption ব্যাখ্যা করুন।** *[BPSC Assistant Programmer (Ministry of Commerce) 2021 compact it 790 (ET: N/A)]*
- **(a) What is meant by Encryption and Decryption?** *[BPSC Sub-Assistant Engineer (Ministry of Agriculture) 2021 compact it 796 (ET: N/A)]*
- **Write two symmetric key algorithm name.** *[JGTDSL Assistant Engineer (CSE) 08.10.2021 compact it 859 (ET: N/A)]*
- **The Caesar Cipher is a type of shift cipher. Shift Ciphers work by using the modulo operator to encrypt and decrypt messages. The Shift Cipher has a key K, which is an integer from 0 to 25. How to Encrypt, How to decrypt.** *[Janata Bank Ltd SO ( Assistant Network Engineer) 2020 compact it 1009-1010 (ET: N/A)]*
- **(গ) Plain Text and Cipher Text-এর মধ্যে মূল পার্থক্য কী? লিখুন।** *[16th NTRCA Lecturer (ICT) (CSE): 2019 compact it 1069 (ET: N/A)]*
- **(ক) Data encryption বলতে কী বোঝায়? বহুল ব্যবহৃত কয়েকটি encryption পদ্ধতির নাম লিখুন।** *[16th NTRCA Lecturer (ICT) (ICT): 2019 compact it 1095 (ET: N/A)]*
- **Cryptography and Network Security Scenario: [BSCCPL AME 21-08-2026 (BUET)] Cox's Bazar wants to send confidential information to Kuakata through an insecure network. Cox's Bazar first generates a hash value using a Hash Function (H). The message, hash value, and routing data are combined and encrypted using Kuakata's Public Key (Ku). The encrypted ciphertext is transmitted through the network. During transmission, an attacker positioned between Cox's Bazar and Kuakata intercepts the encrypted data. The attacker captures the ciphertext and deliberately blocks it so that Kuakata never receives the message. However, the attacker is unable to read or decrypt the original message because Kuakata's Private Key (\text{Ku}^{-1}) is not available to the attacker. Kuakata is expected to decrypt the received ciphertext using its Private Key (\text{Ku}^{-1}) and verify the integrity of the message using the hash value whenever the message is successfully delivered. Questions: (a) Is there any digital signature? (b) Identify attack. (c) How to identify origin of the? (d) How to manage the attack. (e) Does the described communication provide a Digital Signature? Give reasons. If not, explain how Cox's Bazar can add a Digital Signature using Cox's Bazar's Private Key (\text{Kc}^{-1}) and verification using Cox's Bazar's Public Key (\text{Kc}). (f) Which security services are provided by the system among Confidentiality, Integrity, Authentication, Non-repudiation, and Availability? (g) Suggest suitable techniques or mechanisms to protect the communication against the attack identified in question (b). (h) Draw a complete communication diagram showing \text{Message} \to \text{Hash} \to \text{Routing Data} \to \text{Encryption with Ku} \to \text{Attacker} \to \text{Kuakata} \to \text{Decryption with } \text{Ku}^{-1}, and indicate the keys used in each stage.**
- **Imagine yu should design a secure transmission protocol for sending data from one node to another node. You should divide the message in the multiple packets and this packets will be using different path so that any one cannot decrypt the message.** *[BDCCL Assistant Manager (Cyber Security) 14.10.2022 compact it 756 (ET: N/A)]*

## Public-Key Cryptography (RSA, Diffie-Hellman, PKI) (3, 9)

### Public/private key idea
- Each user has a **key pair**. **Public key** is shared with everyone. **Private key** stays secret.
- Encrypt with the **public key** → only the **private key** can decrypt (secrecy).
- Sign with the **private key** → anyone can verify with the **public key** (authenticity).
- In an asymmetric process, the key used to **encrypt** is the **public key**. In PKI the message is decrypted with the **private key**.

```mermaid
flowchart LR
    A[Sender] -->|Encrypt with receiver public key| B[Ciphertext]
    B -->|Decrypt with receiver private key| C[Receiver]
```
The picture shows that only the receiver's private key can open the message.

### Public vs private key
| Point | Public key | Private key |
|---|---|---|
| Shared? | Yes | Never |
| Used for | Encrypt / verify signature | Decrypt / create signature |
| Held by | Anyone | Only owner |

### RSA (Rivest–Shamir–Adleman)
- **Asymmetric** algorithm; its strength is that **factoring a large number is hard**. It supports encryption and digital signatures.
- The GfG comparison page lists RSA parts: **p, q, n, φ(n), e, d**. (The full GfG RSA page returned HTTP 502 and was **not fetched**; the steps below are **not from GfG**.)
- Standard steps (not from GfG): choose two large primes p and q → n = p × q → φ(n) = (p−1)(q−1) → choose e with gcd(e, φ) = 1 → find d with d·e ≡ 1 (mod φ) → public key (e, n), private key (d, n) → **C = Mᵉ mod n**, **M = Cᵈ mod n**.
- Small example (not from GfG): p = 3, q = 11 → n = 33, φ = 20, e = 3, d = 7. M = 4 → C = 4³ mod 33 = 31 → M = 31⁷ mod 33 = 4.
- Use: TLS, S/MIME, PGP, VPN, digital signatures, software deployment.

### Diffie-Hellman key exchange
- Lets two people create the **same secret key over an open channel**. It does not encrypt messages itself.
- Public values: prime **P** and primitive root **G**. Private: **a** (Alice), **b** (Bob).
| Step | Alice | Bob |
|---|---|---|
| 1 | Knows P, G | Knows P, G |
| 2 | Picks a | Picks b |
| 3 | x = Gᵃ mod P | y = Gᵇ mod P |
| 4 | Sends x | Sends y |
| 5 | k = yᵃ mod P | k = xᵇ mod P |
- **Example:** P = 23, G = 5, a = 4, b = 3 → x = 4, y = 10 → shared secret = **18**.
- MCQ hint: the key is **K = G^(xy) mod N** → this is **Diffie-Hellman**.
- **Weakness:** it does **not authenticate** the users, so a **MITM** attack works.

### MITM on Diffie-Hellman
1. Alice and Bob agree on p and g.
2. Alice picks a, Bob picks b, attacker Malory picks two numbers c and d.
3. Malory blocks the real exchange. She sends Bob gᶜ mod p and sends Alice gᵈ mod p.
4. Alice's key S1 = g^(da) mod p. Bob's key S2 = g^(cb) mod p. Malory can compute both.
5. Malory decrypts Alice's message with S1, re-encrypts with S2 and forwards it.
- Result: **two separate secure channels** (Alice–Malory, Malory–Bob), and neither victim notices. Fix (not from GfG): authenticate public values with certificates/signatures.

### Diffie-Hellman vs RSA
| Feature | Diffie-Hellman | RSA |
|---|---|---|
| Purpose | Key exchange | Encryption + signatures |
| Authenticates users | No | Yes |
| Weak point | Discrete logarithm | Integer factoring |
| Perfect forward secrecy | Yes | No |

### PKI (Public Key Infrastructure)
- A framework that **issues and manages digital certificates** so we know a public key really belongs to a person or server.
- **Parts:** **CA** (issues and signs certificates, revokes bad ones), **RA** (checks identity first), **digital certificate (X.509)**, **certificate management system**, **private-key token**.
- **Certificate classes:** 1 (email only), 2 (more personal info), 3 (identity verified), 4 (organisations/governments).
- **Certificate creation:** make keys → CA asks for identity → build a **CSR** → owner signs CSR → CA signs certificate.
- PKI stops MITM by proving key ownership.

*Source (GfG): Diffie-Hellman implementation, MITM on Diffie-Hellman, Diffie-Hellman vs RSA, Public Key Infrastructure, Symmetric vs asymmetric — https://www.geeksforgeeks.org/implementation-diffie-hellman-algorithm/ , https://www.geeksforgeeks.org/python/man-in-the-middle-attack-in-diffie-hellman-key-exchange/ , https://www.geeksforgeeks.org/computer-networks/difference-between-diffie-hellman-and-rsa/ , https://www.geeksforgeeks.org/computer-networks/public-key-infrastructure/ , https://www.geeksforgeeks.org/computer-networks/difference-between-symmetric-and-asymmetric-key-encryption/. NOT FETCHED: https://www.geeksforgeeks.org/rsa-algorithm-cryptography/ (HTTP 502) — RSA steps and the numeric example above are (not from GfG).*

**Previous MCQ questions:**
- **In cryptography, RSA is-** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 52 (ET: N/A)]*
- **In an asymmetric key encryption process, the key used to encrypt the data is known as a-** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 116 (ET: N/A)]*
- **In the ____ protocol, the symmetric key is K= G^{xy} \pmod N, where G and N are public numbers.** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 103 (ET: N/A)]*

**Previous Written questions:**
- **Describe a man-in the middle attack on the Diffie-Hellman key exchange protocol in which the adversary generates two public key pairs for the attack.** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 434 (ET: BIBM)]*
- **What type of key used for decrypt message of PKI?** *[BARI Assistant Maintenance Engineer 10.05.2024 compact it 1462 (ET: N/A)]*
- **Breifly Explain Asymmetric encryption.** *[WZPGCL Assistant Engineer (CSE) 27.05.2023 compact it 501 (ET: N/A)]*
- **Describe RSA Algorithm and how it works?** *[Teletalk Assistant Manager (IT) 2023 compact it 467 (ET: N/A)]*
- **অথবা, (ক) Private key এবং Public key উদাহরণসহ ব্যাখ্যা করুন।** *[17th NTRCA Lecturer (ICT) (CSE): 2023 compact it 614 (ET: N/A)]*
- **Difference between private key and public key.** *[BCC CA Monitoring System Project 2021 compact it 829 (ET: N/A)]*
- **(b) Describe secret key and public key encryption.** *[BPSC (Security Services Division) Assistant Maintenance Engineer 15.12.2021 compact it 896 (ET: N/A)]*
- **Public key cryptography কীভাবে কাজ করে?** *[BPSC Assistant Maintenance Engineer (CSE) 2020 compact it 1020 (ET: N/A)]*
- **What is public key encryption? Explain digital signature with example.** *[ICT Ministry Assistant Programmer 2017 compact it 1238-1239 (ET: N/A)]*

## Hashing (MD5, SHA, Avalanche Effect) & Hashing vs Encryption (1, 5)

### What is a hash?
- A **hash function** takes input of **any size** and gives a **fixed-size** output (the hash or digest).
- It is **one-way**: you cannot get the input back from the hash.
- No key is needed.

```mermaid
flowchart LR
    A[Message any size] --> B[Hash function]
    B --> C[Fixed-size digest]
    C --> D[Compare to detect change]
```
The flow shows that the same input always gives the same digest, so any change is easy to spot.

### Properties of a good hash
- **Deterministic:** same input → same output.
- **Fast** to compute.
- **Pre-image resistance:** cannot reverse it.
- **Second pre-image resistance:** hard to find another input with the same hash.
- **Collision resistance:** two different inputs should not give one hash.
- **Avalanche effect:** a tiny change gives a very different hash.

### Avalanche effect
- A small change in the key or plaintext must change **about 50% of output bits** (Strict Avalanche Criterion).
- **Desirable**, because otherwise attackers could use statistics to guess the input.
- Example (GfG): SHA-256 of "Hello World" and "Hello Wxrld" look completely different.

### Hash algorithms
| Algorithm | Output | Note |
|---|---|---|
| MD5 | 128 bits (32 hex) | Fast, **collision-broken**, insecure |
| SHA-1 | 160 bits (40 hex) | Deprecated, collisions found |
| SHA-256 | 256 bits | Widely used, blockchain |
| SHA-512 | 512 bits | SHA-2 family |
| SHA-3 (Keccak) | Variable | Newest NIST standard, sponge design |
| BLAKE2 / BLAKE3 | — | Very fast, parallel |
- **MD5 vs SHA-1:** MD5 (1992, Rivest) — 128 bit — collision cost 2⁶⁴ — faster. SHA-1 (1995, NSA) — 160 bit — collision cost 2⁸⁰ — slower but a bit stronger. **Both are deprecated**; use SHA-256.
- **Answer to "How many bits is MD5?" → 128 bits.** MD5 is a hash, **not** an encryption algorithm.

### Hashing vs encryption vs encoding
| Aspect | Hashing | Encryption | Encoding |
|---|---|---|---|
| Direction | One-way | Two-way | Two-way |
| Key | No | Yes | No |
| Goal | Integrity, password check | Secrecy | Format / transport |
| Output size | Fixed | Same or bigger | Often bigger |
| Examples | MD5, SHA-256 | AES, RSA | Base64, ASCII |

### Uses
- Password storage (store hash, not password), file integrity check, digital signatures (sign the hash), MAC (message authentication), blockchain.
- **Encryption + hashing + digital signature** together: encryption hides content, hashing detects change, signature proves who sent it (not from GfG for this sentence).

*Source (GfG): Difference between hashing and encryption, Cryptographic hash functions, Avalanche effect, MD5 vs SHA-1 — https://www.geeksforgeeks.org/computer-networks/difference-between-hashing-and-encryption/ , https://www.geeksforgeeks.org/dsa/cryptography-hash-functions/ , https://www.geeksforgeeks.org/computer-networks/avalanche-effect-in-cryptography/ , https://www.geeksforgeeks.org/computer-networks/difference-between-md5-and-sha1/*

**Previous MCQ questions:**
- **Which of the followings is not a data encryption algorithm?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 153 (ET: DU)]*

**Previous Written questions:**
- **Explain the operational difference between Hashing and Encryption. [SO IT 25-07-2026]** *[DESCO Assistant Engineer (CSE) 10.09.2022 compact it 701 (ET: BUET)], [BKSP Assistant Programmer 03.12.2022 compact it 730 (ET: N/A)]*
- **What is social engineering? What is hashing? How is it different from encryption?** *[Combined Bank Officer (IT) 03.01.2026 debug it (ET: N/A)]*
- **How many bits MD5 encryption?** *[BARI Assistant Maintenance Engineer 15.11.2025 compact it 1451 (ET: N/A)]*
- **6.2 Explain the operational difference between Hashing and Encryption.** *[Bangladesh Bank Senior Officer (IT), Grade-9 (Job ID-25104) 2024 (ET: N/A)]*
- **What is SHA-256 and SHA-512 in network security, what is avalanche effect, is it desirable or undesirable.** *[RPGCL Assistant Manager (ICT) 2022 compact it 655 (ET: BUET)]*

## Digital Signature, Digital Certificate & Certificate Authority (5, 7)

### What is a digital signature?
- A **digital signature** is a cryptographic proof that a message is **authentic, unchanged, and cannot be denied** by the sender (authenticity, integrity, non-repudiation).
- It uses **asymmetric cryptography** (MCQ: RSA / asymmetric key algorithm).

```mermaid
flowchart LR
    A[Message] --> B[Hash]
    B --> C[Encrypt hash with sender private key]
    C --> D[Digital signature]
    D --> E[Send message + signature]
    E --> F[Receiver verifies with sender public key]
```
The sender signs the hash with a private key; the receiver checks it with the public key.

### Three parts
1. **Key generation:** a private key (secret) and a public key (shared).
2. **Signing:** hash the message → encrypt the digest with the **private key**.
3. **Verification:** decrypt the signature with the **public key**, hash the received message yourself, and compare.
- Only the **hash** is encrypted (not the whole message) because it is faster.

### Working steps
1. Sender creates a message digest with a one-way hash. 2. `Signature = Encrypt(private key, digest)`. 3. Message + signature go together. 4. Receiver decrypts the signature with the sender's **public key**. 5. Receiver makes a fresh digest. 6. Same digests → message is genuine and unchanged.
- MCQ: to verify a signature made by Laili, Mojnu needs **Laili's public key**.

### Why it is important / where used
- Proves identity, protects integrity, builds trust in e-commerce and banking, used in secure email, HTTPS websites, software downloads and document signing, e-tender.
- **Advantages:** strong authentication, integrity, non-repudiation.
- **Disadvantages:** certificate cost, key management and renewal, setup complexity, trust in the CA, **private-key theft is severe**.

### Digital certificate and CA
- A **digital certificate** is an electronic document issued by a trusted **Certificate Authority (CA)**. It binds an identity (person/organisation/website) to a **public key**.
- **Contents:** holder name, serial number, validity dates, holder's public key, **CA's digital signature**.
- **Role of a CA:** verify identity, **issue and sign** certificates, publish them, revoke bad ones, help others verify certificates. (MCQ: CA's role = issue a digital certificate.)
- Certificate benefits: stops MITM/impersonation, authentication, browser trust, encryption, integrity. Problems: fake sites can also get certificates, old algorithms, misconfiguration, cost, expiry.

### Digital signature vs digital certificate
| Aspect | Digital signature | Digital certificate |
|---|---|---|
| What is it | A value made from message + private key | An ID document for a public key |
| Made by | Sender | CA |
| Proves | Message origin and integrity | Owner of the public key |
| Uses | Signing documents/messages | Trust in websites and signers |

### Encryption vs hashing vs signature
- **Encryption** hides content. **Hashing** checks change. **Signature** proves who sent it and stops denial. Together they give CIA + authenticity (not from GfG for this sentence).

*Source (GfG): Digital signatures and certificates, Public Key Infrastructure, Cryptographic hash functions — https://www.geeksforgeeks.org/computer-networks/digital-signatures-certificates/ , https://www.geeksforgeeks.org/computer-networks/public-key-infrastructure/ , https://www.geeksforgeeks.org/dsa/cryptography-hash-functions/. The signature-vs-certificate table is summarised from the GfG page plus (not from GfG) common exam framing.*

**Previous MCQ questions:**
- **Digital Signature uses which algorithm?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xx (ET: DU)]*
- **Digital signature uses which algorithm for encryption?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xxii (ET: DU)]*
- **Laili digitally signs a message and sends it to Mojnu. Verification of the signature by Mojnu requires-** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 82 (ET: N/A)]*
- **Which of the following is the role of Certification Authority (CA) in electronic commerce using public key encryption?** *[Sonali, Janata and RAKUB AE (IT)/ AHME/ AME 2020 compact it 174 (ET: N/A)]*
- **Digital signature is a cryptographic method that ensures-** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 152 (ET: DU)]*

**Previous Written questions:**
- **b) What is a digital signature? And why is that important?** *[Ministry of Finance Programmer 2013 compact it 1272 (ET: N/A)]*
- **ডিজিটাল সিগনেচার (Digital Signature) কী? এর কার্যকারিতা ব্যাখ্যা করুন।** *[Assistant Programmer - Department of Immigration & Passports 15.07.2026 compact it 1464 (ET: N/A)]*
- **Difference between Digital signature and Digital certificate.** *[Sonali & Janata Bank Officer (IT) 14.10.2023 compact it 527 (ET: MIST)]*
- **What is digital signature? Where is it used?** *[BPSC (Ministry of Home Affairs) Assistant Engineer 17.05.2022 compact it 635 (ET: N/A)]*
- **What is a digital signature? Describe its role in digital security?** *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 compact it 679 (ET: N/A)]*
- **What is Digital signature? Explain shortly.** *[Microcredit Regulatory Authority (MRA) Assistant Maintenance Engineer 2022 compact it 718 (ET: N/A)]*
- **(b) Write down the purpose of Certification Authority (CA) in Digital Signature.** *[BPSC Sub-Assistant Engineer (Ministry of Agriculture) 2021 compact it 797 (ET: N/A)]*

## Firewall, DMZ, Proxy, Blacklist/Whitelist, ACL (5, 21)

### What is a firewall?
- A **firewall** is hardware or software that **watches and controls incoming and outgoing traffic** using rules.
- Each packet gets one decision: **Accept** (allow), **Reject** (block and send error), **Drop** (block silently).
- A **default policy** handles packets that match no rule; best to set it to drop/reject.

```mermaid
flowchart LR
    A[Internet] --> B[Firewall]
    B -->|Allowed| C[Internal LAN]
    B -->|Blocked| D[Log / Alert]
```
The firewall sits between the internet and the LAN and checks every packet.

### How it works
1. Every packet passes the firewall. 2. It is compared with rules. 3. Safe packets go on; bad ones are blocked. 4. Blocked/odd traffic is logged and may raise an alert. 5. Default policy handles the rest.

### Functions (why used)
- Stop unauthorised access, block malware/phishing/DoS, protect data, control network use (parental/work rules), detect insider misuse. It is the **first line of defence**.
- Where to put it in a LAN diagram: **between the router/internet and the internal switch**; servers for the public go in a DMZ.

### Types
| Type | Layer | Idea | Pros / Cons |
|---|---|---|---|
| Packet filtering | Network | Checks IP, port, protocol | Very fast / basic |
| Stateful inspection | Transport | Remembers connections in a state table | Safer / heavier |
| Proxy (application) | Application | Middleman that reads app data | Deep check / slow |
| Circuit-level gateway | Session | Checks TCP handshake only | Light / cannot see data |
| NGFW | 3–7 | DPI + IPS + app control | Strong / costly |
| WAF | 7 | Protects web apps | Blocks SQLi/XSS |
- Other classification: **network vs host-based**, **perimeter / internal / distributed**, **hardware vs software**.
- Proxy firewall filters at the **application layer** (MCQ).

### Stateless vs stateful
| Aspect | Stateless | Stateful |
|---|---|---|
| Uses | Static header data (ACL) | Full connection context |
| Security | Lower | Higher |
| Speed | Faster | Slower |
| Cost | Cheaper | More |
| Best for | Small business | Large business |
- State = last known status of a connection. TCP flags used: SYN, ACK, FIN, RST. A firewall is either stateless or stateful, **not both**.

### Traditional firewall vs NGFW
| Feature | Traditional | NGFW |
|---|---|---|
| Layer | 3 | 3–7 |
| Deep packet inspection | No | Yes |
| App awareness | No | Yes |
| IPS | No | Yes |
| User identity | No | Yes |
| Cost | Low | High |

### WAF vs network firewall
| Aspect | WAF | Network firewall |
|---|---|---|
| Layer | 7 | 3 and 4 |
| Protects | Web apps (HTTP/HTTPS) | Whole network |
| Blocks | SQLi, XSS, DDoS | Unauthorised access |
| Main job | Content analysis | Access control |
- The bank question "WPA firewall vs network firewall" means **WAF** (Web Application Firewall).

### Firewall vs antivirus
| Aspect | Firewall | Antivirus |
|---|---|---|
| Form | Hardware + software | Software |
| Watches | Network traffic | Files and programs |
| Stops | Threats coming in | Removes infected files |
| Threat scope | External | External + internal |

### DMZ (Demilitarized Zone)
- A **buffer network** between the trusted internal network and the untrusted internet. It holds **public servers** (web, mail, DNS).
- If a DMZ server is hacked, the inner network is still protected.
- **Single-firewall** DMZ: one firewall with three legs. **Dual-firewall** DMZ: external firewall + internal firewall (safer).
- **Parts:** perimeter router, external firewall, DMZ servers, internal firewall.
- Bank example: mail, DNS and web servers of Bangladesh Bank go in the DMZ; the core banking network stays inside.
- **Sandbox** (not from GfG): an isolated safe area to run untrusted code for testing.

### Proxy server
- Sits between user and internet, **hides the user's IP**, caches pages, filters sites.
- Flow: user → proxy → target server → proxy → user (proxy checks response).
- Types: forward, reverse, transparent, anonymous, elite, DNS, rotating, Tor and more.

### Blacklist vs whitelist (not from GfG)
| Point | Blacklist | Whitelist |
|---|---|---|
| Rule | Block listed items, allow rest | Allow listed items, block rest |
| Security | Lower | **Higher** (default deny) |
| Effort | Less | More |

### ACL and IDS (not from GfG unless said)
- **ACL** (Access Control List) types: **Standard and Extended** (MCQ answer). Stateless firewalls are also called ACLs (GfG).
- **IDS** only detects and alerts; **IPS** also blocks (see the IDS/IPS future topic). IPS is a security device.

*Source (GfG): Firewall in computer network, Types of network firewall, Stateless vs stateful, Traditional vs NGFW, WAF vs firewall, DMZ, Proxy server, Firewall vs antivirus — https://www.geeksforgeeks.org/computer-networks/introduction-of-firewall-in-computer-network/ , https://www.geeksforgeeks.org/computer-networks/types-of-network-firewall/ , https://www.geeksforgeeks.org/computer-networks/stateless-vs-stateful-packet-filtering-firewalls/ , https://www.geeksforgeeks.org/computer-networks/difference-between-traditional-firewall-and-next-generation-firewall/ , https://www.geeksforgeeks.org/computer-networks/difference-between-waf-and-firewall/ , https://www.geeksforgeeks.org/computer-networks/what-is-demiltarized-zone/ , https://www.geeksforgeeks.org/computer-networks/what-is-proxy-server/ , https://www.geeksforgeeks.org/difference-between-firewall-and-antivirus/. Blacklist/whitelist and sandbox have no GfG page fetched, so they are (not from GfG).*

**Previous MCQ questions:**
- **In computers, why is Firewall used for?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 161 (ET: N/A)]*
- **A proxy firewall filters at ________.** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 171 (ET: N/A)]*
- **To prevent we use firewall-** *[BPSC Assistant Maintenance Engineer 2019 compact it 190 (ET: N/A)]*
- **Which of the following is the security equipment?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 248 (ET: N/A)]*
- **ACL (Access Control List) এর দুটি প্রধান ধরন হল?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 187 (ET: N/A)]*

**Previous Written questions:**
- **As a cybersecurity analyst at a nuclear power plant, what IDS strategies and steps are required to prevent cyberattacks?** *[NPCBL Sub Assistant Engineer: Cyber Security Analyst Date: 11 July 2026 (ET: N/A)]*
- **What is Packet Filter of Firewall?** *[National Legal Aid Services Organization Assistant Maintenance Engineer 18.10.2025 compact it 1450 (ET: N/A)]*
- **Write down the difference between Next-Generation Firewall (NGFW) and Web Application Firewall (WAF)?** *[Islami Bank PLC Senior Officer (Network/System) 14.03.2025 compact it 1331 (ET: BUET)]*
- **Bangladesh Bank have client server and the communication with Mail Server, DNS server, Web server. Bangladesh Bank want to ensure the security using firewall on those server. Draw a diagram with the scenario.** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it 1323 (ET: DU)]*
- **What is Demilitarized Zone (DMZ) and sandbox for security test?** *[PGCB Assistant Engineer (CSE) 17.05.2024 compact it 398 (ET: BUET)]*
- **Different types of network firewalls. Explain NGFW compared to traditional firewall.** *[Combined Bank Assistant Maintenance Engineer/ Assistant Engineer (IT) 24.02.2024 compact it 301 (ET: BIBM)]*
- **What is Firewall? Discuss about different types of Firewall.** *[Sonali & Janata Bank Officer (IT) 14.10.2023 compact it 528 (ET: MIST)]*
- **Draw a diagram of LAN including network Firewall. Why is firewall important in network security? List 5 major types of network firewalls. Differentiate between Traditional Firewall and Next Generation Firewall.** *[Rupali Bank Ltd. Assistant Network Engineer 04.11.2023 compact it 532 (ET: MIST)]*
- **What is firewall and why it is used?** *[Dhaka Mass Transit Company Limited (DMTCL) Assistant Engineer (ICT) 27.01.2023 compact it 475 (ET: N/A)]*
- **What is the function of a firewall?** *[BCC Assistant Programmer 11.11.2023 compact it 545 (ET: N/A)]*
- **DMZ and firewall placement in a diagram. (Approximate)** *[MGMCL Assistant Manager (ICT) 20.05.2022 compact it 651 (ET: BUET)]*
- **What is Blacklist and Whitelist? Write down the difference between Black list and White list.** *[SPCB Sub-Assistant Programmer 2022 compact it 737 (ET: N/A)]*
- **What is DMZ in data center? Describe using diagram? Write the network devices in this system?** *[BDCCL Assistant Manager (Cyber Security) 14.10.2022 compact it 756 (ET: N/A)]*
- **Difference between blacklisting and whitelisting. Which is more secure and why?** *[PGCB Assistant Engineer (CSE) 30.09.2021 compact it 864 (ET: BUET)]*
- **Write difference between Antivirus and Firewall.** *[BREB Assistant General Manager (IT) 2021 compact it 934 (ET: N/A)]*
- **What is firewell? Draw a LAN network to showing firewall.** *[BREB Junior Assistant Manager (ICT) 2021 compact it 949 (ET: N/A)]*
- **What is proxy server? Explain it.** *[BREB Assistant Junior Engineer (IT) 2019 compact it 1123 (ET: BREB)]*
- **What is firewall? explain its work. Draw a LAN network and a firewall where firewall will be situated.** *[Bangladesh Bank Assistant Programmer 2019 compact it 1156 (ET: DU)]*
- **What is Stateful and Stateless Firewall?** *[Dutch Bangla Bank Assistant Network/Hardware Engineer 2019 compact it 1159 (ET: BUET)]*
- **What is DMZ? Explain with appropriate figure.** *[NESCO Manager (Software) 2018 compact it 1207 (ET: N/A)]*
- **Write the difference between WPA firewall and Network Firewall.** *[BR-Powergen Post: Assistant Engineer Date: 29 March, 2024 Exam Taker: BUET Marks: GK:60; Written: 5*8=40 [bitbox it book 385]]*

## IDS & IPS (Intrusion Detection / Prevention Systems) (0, 0)

**Why it may come:** Firewall questions already appear often, and one written question asked for IDS strategy at a power plant; IPS was also an MCQ option.

### Definitions
- **IDS** = hardware/software that **monitors** network or system activity for unauthorised access or policy violation, and **sends alerts**. It does **not** block traffic.
- **IPS** = detects **and prevents** attacks in real time. It sits **inline**, so it can drop packets or block connections.

```mermaid
flowchart LR
    A[Traffic] --> B{IDS or IPS}
    B -->|IDS| C[Alert admin]
    B -->|IPS| D[Block / drop packet]
    B --> E[Clean traffic passes]
```
IDS only warns; IPS also stops the bad packet.

### Detection methods
- **Signature-based:** matches known attack patterns.
- **Anomaly-based:** flags behaviour that differs from normal.
- **Behaviour-based** (IPS): watches actions of users/programs.

### IDS vs IPS
| Feature | IDS | IPS |
|---|---|---|
| Job | Detect and alert | Detect, alert and block |
| Action | Alerts only | Blocks/neutralises |
| Response | After detection (passive) | Real time (active) |
| Use | Monitoring | Prevent breaches |
- Example (GfG): IDS alerts staff about odd traffic spikes at night. IPS sees a malicious payload and blocks it at once.
- Steps for a critical site (not from GfG): place sensors at the network edge and inside zones, tune rules, keep signatures updated, connect alerts to a SIEM, respond fast.

*Source (GfG): IDS vs IPS — https://www.geeksforgeeks.org/ethical-hacking/intrusion-detection-systems-ids-vs-intrusion-prevention-systems-ips/. The critical-site steps are (not from GfG).*

## VPN & IPsec (1, 7)

### What is a VPN?
- A **Virtual Private Network** makes an **encrypted tunnel** between your device and a VPN server, hides your real IP and protects data on public networks.
- **Purpose in security:** privacy, safe use of public Wi-Fi, remote access to company systems, avoiding ISP throttling, changing region.

```mermaid
flowchart LR
    A[User device] -->|Encrypted tunnel| B[VPN server]
    B --> C[Internet / Company network]
```
All traffic goes through the tunnel, so outsiders see only unreadable data.

### How a VPN works (5 steps)
1. Client authenticates with the VPN server. 2. Outgoing data is encrypted. 3. Encrypted data travels the tunnel; server IP replaces yours. 4. Server decrypts and forwards; replies return the same way. 5. Confidentiality, integrity and anonymity are kept.

### VPN types
| By use | Meaning |
|---|---|
| Remote access | One user to private network |
| Site-to-site | Network to network (branch to head office) |
| Mobile VPN | Stays connected while switching Wi-Fi/cellular |
| MPLS VPN | Provider managed, not encrypted by default |

| By protocol | Note |
|---|---|
| PPTP | Old, fast, weak |
| L2TP/IPsec | Tunnel + encryption, slower |
| OpenVPN | Open source, SSL/TLS, strong |
| IKEv2/IPsec | Fast reconnect, mobile friendly |
| WireGuard | Modern, light |
| SSTP | Uses TLS on port 443, passes firewalls |

### Site-to-site vs remote access
| Aspect | Site-to-site | Remote access |
|---|---|---|
| Connects | Network ↔ network | User ↔ network |
| Client setup | Not per user | Client software needed |
| Technology | IPsec | SSL and IPsec |
| Many users | No | Yes |
| Use | Branch offices | Roaming workers |
- Site-to-site is also called **router-to-router** VPN.

### VPN limits
- Slower speed, weak or logging providers, some sites block VPNs, complex setup, free VPNs have limits.

### IPsec (IP Security)
- A set of protocols that protects IP packets. **Works at the Network layer** (bank MCQ answer: Network Layer). It gives authentication, encryption and integrity.
- **Components:**
  - **AH (Authentication Header):** authentication + integrity, **no encryption**.
  - **ESP (Encapsulating Security Payload):** encryption + integrity + authentication + anti-replay.
  - **IKE (Internet Key Exchange):** sets up SAs and exchanges keys.
  - **SA (Security Association):** agreed security settings.
- **Modes:** **Transport** (encrypts payload only, host-to-host) and **Tunnel** (encrypts full original packet + new header, site-to-site VPN).
- **Setup:** Phase 1 – IKE tunnel (Main mode 6 messages, Aggressive mode 3 messages); Phase 2 – IPsec tunnel (Quick mode).
- **Advantages:** strong protection, wide vendor support, scalable. **Disadvantages:** complex setup, compatibility, overhead, key management.

*Source (GfG): What is VPN, Site-to-site vs remote access VPN, IP Security (IPsec) — https://www.geeksforgeeks.org/computer-networks/what-is-vpn-how-it-works-types-of-vpn/ , https://www.geeksforgeeks.org/computer-networks/difference-between-site-to-site-vpn-and-remote-access-vpn/ , https://www.geeksforgeeks.org/computer-networks/ip-security-ipsec/*

**Previous MCQ questions:**
- **In which layer IPsec works?** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*

**Previous Written questions:**
- **What is IPSec? Describe components of IPSec. (05)** *[বাংলাদেশ পল্লী বিদ্যুতায়ন বোর্ড (BREB) তারিখ: ২১/১২/২০২৫ পূর্ণমান: ১০০ সময়: ২.০০ ঘণ্টা পদের নাম: সহকারী প্রোগ্রামার [bitbox it book 313]]*
- **What is the purpose of VPN used in computer security?** *[Dhaka Mass Transit Company Limited (DMTCL) Assistant Engineer (ICT) 27.01.2023 compact it 476 (ET: N/A)]*
- **In which layer IPsec works?** *[BCC Assistant Programmer 11.11.2023 compact it 547 (ET: N/A)]*
- **What is VPN? How it is working.** *[BOF Assistant Programmer 2022 compact it 732 (ET: MIST)]*
- **(a) How can VPN provide secure communication platform? Explain site-to-site VPN and remote-access VPN using necessary figures.** *[BPSC Sub-Assistant Engineer (Ministry of Agriculture) 2021 compact it 800 (ET: N/A)]*
- **What is VPN? Difference between site to site VPN and Remote access VPN.** *[RAKUB Network System Engineer (PO) 10.10.2021 compact it 840 (ET: N/A)]*
- **What is VPN? Why we use it?** *[Sonali Bank Ltd. Officer IT 2021 compact it 909 (ET: N/A)]*

## Phishing, Cyber Attack Types & Hackers (1, 11)

### Phishing
- **Phishing** = a fake message (email, SMS, call, social post) that tricks a person into giving passwords, card numbers or other secrets.
- The attacker uses **urgency, fear and trust**. Stolen data leads to identity theft, money fraud and account takeover.

```mermaid
flowchart LR
    A[Attacker sends fake message] --> B[Victim clicks link]
    B --> C[Fake login page]
    C --> D[Credentials stolen]
    D --> E[Fraud / account takeover]
```
The flow shows how one click on a fake link can end in stolen accounts.

### Types of phishing
| Type | Meaning |
|---|---|
| Email phishing | Fake mail pretending to be a real company |
| Spear phishing | Targeted at one person after research |
| Whaling | Targeted at top executives |
| Vishing | Voice call phishing |
| Smishing | SMS phishing |
| Clone phishing | Copy of a real email with a bad link/attachment |
| Angler phishing | Fake customer-service accounts on social media |
| Pharming | DNS is changed so a correct URL opens a fake site |
| HTTPS phishing | Fake site that also has a padlock/SSL |
| Pop-up phishing | Fake browser pop-ups |
| Evil twin | Fake Wi-Fi hotspot |

### Warning signs and prevention
- Urgent or threatening language, generic greeting, spelling mistakes, sender domain slightly wrong, link text ≠ real link, unexpected attachment.
- Prevention: verify the sender, enable **MFA**, keep software/browser updated, avoid public Wi-Fi for banking, never give passwords by email, report the message, train staff.

### Phishing vs pharming
| Aspect | Phishing | Pharming |
|---|---|---|
| Method | Fake email / message | DNS manipulation → redirect to fake site |
| Target | One person at a time | Many people together |
| Detection | Easier | Harder |
| Tool | Bad links, attachments | DNS server poisoning |
- Example (bank): a mail "your account is locked, click here" = phishing. Typing the real bank URL but landing on a fake page because DNS is poisoned = pharming.

### Other common cyber attacks (GfG list)
- **Malware, Phishing, Ransomware** (e.g. WannaCry demands Bitcoin), **DDoS** (botnet), **SQL injection**, **Zero-day** (unknown flaw, no patch yet), **MITM**, **Password attacks** (brute force, dictionary).
- **Top threats 2025 (GfG blog):** phishing, social engineering, SQL injection, cloud vulnerabilities, IoT attacks, weak data management, DDoS, ransomware, mobile attacks, third-party risk.
- **Ransomware:** encrypts files and asks money. Types: crypto, locker, scareware, RaaS, doxware. Protect with offline backups, patches, MFA.

### Hackers by hat colour
| Aspect | White hat | Black hat | Gray hat |
|---|---|---|---|
| Permission | Yes (ethical) | No | No, but no bad intent |
| Goal | Protect systems | Steal / damage | Find flaws, may ask for a fee |
| Law | Legal | Illegal | Sometimes illegal |
| Example | Charlie Miller | Albert Gonzalez | LulzSec |

### Cyber security basics
- **Cyber security** protects networks, systems, apps and data from attacks, keeping **CIA** (confidentiality, integrity, availability).
- **Seven types:** network, application, data, cloud, endpoint, operational, IoT security.

*Source (GfG): Types of phishing attacks, Phishing vs pharming, Types of cyber attacks, Cyber security intro, White/Gray/Black hat hackers, Cybersecurity threats 2025, Ransomware — https://www.geeksforgeeks.org/ethical-hacking/types-of-phishing-attacks-and-how-to-identify-them/ , https://www.geeksforgeeks.org/difference-between-phishing-and-pharming/ , https://www.geeksforgeeks.org/cybersecurity/types-of-cyber-attacks/ , https://www.geeksforgeeks.org/ethical-hacking/what-is-cyber-security/ , https://www.geeksforgeeks.org/computer-networks/what-are-white-hat-gray-hat-and-black-hat-hackers/ , https://www.geeksforgeeks.org/blogs/cybersecurity-threats/ , https://www.geeksforgeeks.org/computer-networks/ransomware-explained-how-it-works-and-how-to-prevent-it/*

**Previous MCQ questions:**
- **Which of the following describes an email that is sent to users with web links that direct them to malicious websites?** *[Pubali Bank Limited Officer (IT) 2012 compact it 263 (ET: N/A)]*

**Previous Written questions:**
- **What is a phishing attack? Explain its types and discuss methods to prevent it.** *[Combined Bank Officer (IT) 09.05.2026 debug it (ET: N/A)]*
- **Briefly explain phishing attack and denial-of-service (DoS) attack.** *[BPSC (Ministry of Food) Network/Website Manager (CSE) 21.05.2025 compact it 1341 (ET: N/A)]*
- **(b) Distinguish between phishing and pharming. Give examples to explain.** *[BPSC Sub-Assistant Engineer (Ministry of Agriculture) 2021 compact it 801 (ET: N/A)]*
- **Phishing attack এর মাধ্যমে কীভাবে attack করা হয়। উহার কারণে কি ক্ষতি হতে পারে?** *[NESCO Junior Assistant Manager (ICT) 2021 compact it 913 (ET: BUET)]*
- **Let you procure a microfinance application and host it in your office's data centre. What kind of cyber-security threats should you be aware of and what steps would you take to mitigate the threats?** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 332 (ET: BIBM)]*
- **Write down the 10 most Cyber attacks. Difference among Black Hat hacker, Grey hat hacker and white hat hacker.** *[Sonali & Janata Bank Officer (IT) 14.10.2023 compact it 526 (ET: MIST)]*
- **What is Cyber Security? Write down the top 10 cyber attack. Discuss about Ransomware and DDoS attack.** *[Combined Bank Senior Officer (IT) 13.10.2023 compact it 512 (ET: MIST)]*
- **What is meant by Encryption and Decryption? What is Cyber security? Write down the top 10 cyber attack.** *[Combined Bank Assistant Maintenance Engineer/ Assistant Hardware Engineer 23.11.2023 compact it 557 (ET: BIBM)]*
- **Write down ten name of different attack through internet.** *[Sonali & Janata Bank Officer (IT/ICT) 2019 compact it 1105-1106 (ET: AUST)]*, *[Probashi Kallyan Bank Programmer 2019 compact it 1158 (ET: AUST)]*
- **Write down the name of different attack through internet.** *[Combined Bank (HBFC and BKB) Assistant Programmer 2018 compact it 1162 (ET: N/A)]*, *[Bangladesh Development Bank Senior Officer (IT) 2017 compact it 1219 (ET: N/A)]*
- **Explain Cyber Attack Scenario-** *[DPDC Junior Assistant Manager (JAM) 27.06.2025 compact it 1441 (ET: BUET)]*

## Network Attacks (MITM, Spoofing, DoS/DDoS, ARP/DHCP/MAC/DNS, Sniffing, Session Hijacking) (6, 22)

### Big picture
- A **network attack** tries to steal, change or block data that moves through a network.
- Two big groups: **passive** (only watch) and **active** (change or block).

```mermaid
flowchart TD
    A[Network attacks] --> B[Passive]
    A --> C[Active]
    B --> D[Sniffing / Eavesdropping]
    C --> E[MITM, ARP, DNS spoofing]
    C --> F[DoS / DDoS]
    C --> G[DHCP starvation / MAC flooding]
```
The tree shows that sniffing only watches, while all other attacks change or block traffic.

### Active vs passive attacks
| Aspect | Active attack | Passive attack |
|---|---|---|
| Data changed? | Yes | No |
| Effect on system | Disturbs work | No disturbance |
| Detection | Usually easy | Hard |
| Main goal | Damage / access | Collect information |
| Examples | DoS, masquerade, replay, modification | Eavesdropping, traffic analysis |
- **Active types:** masquerade (pretend to be someone), message modification, repudiation (denying an action), replay (re-send captured data), DoS.
- **Passive types:** release of message contents, traffic analysis (study size, timing, who talks to whom).
- Defence: strong login + MFA, encryption, firewall/IDS, patching, network segmentation, staff training, TLS/HTTPS.
- **Snooping** (not from GfG): getting information without permission, e.g. breaking into an office to read exam papers. It is a passive attack on confidentiality.
- Exam trick (not from GfG): "Attacker captures data and sends it again later **without change**" = **replay** (a masquerade-type active attack).

### Man-in-the-Middle (MITM)
- The attacker secretly sits **between two parties**, reads the messages and may change them.
- **Ways to do it:** ARP cache poisoning, DNS spoofing, IP spoofing, rogue Wi-Fi access point, SSL stripping (downgrade HTTPS to HTTP).
- **Types:** rogue access point, ARP spoofing, DNS spoofing, email phishing, router spoofing.
- **Techniques:** sniffing, packet injection, SSL stripping, eavesdropping.
- **Warning signs:** browser certificate warnings, sudden traffic spikes, login errors with the right password, fake-looking sites.
- **Prevention:** avoid public Wi-Fi, use HTTPS/TLS correctly, verify certificates, use VPN, use nonces (one-time values) against replay, encrypt traffic. **Encryption is the most effective single defence.**

### ARP spoofing / ARP poisoning
- ARP maps **IP address → MAC address** inside a LAN. ARP has **no authentication**, so any device can answer.
- Attack steps:
  1. Pick a target (often the **gateway/router**).
  2. Send **fake ARP replies** that link the attacker's MAC with the victim's/gateway's IP.
  3. All traffic now flows through the attacker, who can **read, change or drop** it.
- **Active ARP poisoning:** sends forged replies. **Passive:** only listens and records IP–MAC pairs.
- Tools named by GfG: Arpspoof, Driftnet.
- Why used for MITM: it puts the attacker *between* the two hosts without touching either.
- Defence: static ARP entries, HTTPS/SSH/VPN, packet filters, monitoring, segmentation. Dynamic ARP inspection on switches (not from GfG).

### DoS and DDoS
| Aspect | DoS | DDoS |
|---|---|---|
| Source | One system | Many systems (botnet) |
| Traffic | Limited | Huge |
| Blocking | Easy (one source) | Hard |
| Tracing | Easier | Very hard |
| Impact | Moderate | Severe |
- **DoS examples:** buffer overflow, ICMP flood / Ping of Death, Teardrop.
- **DDoS examples:** volumetric, fragmentation, application-layer, protocol attacks.
- **Six categories (GfG):** volume-based (UDP/ICMP flood), protocol (SYN flood, Ping of Death), application-layer (HTTP flood, **Slowloris**), DDoS, resource exhaustion, reflection (DNS/NTP reflection using a spoofed victim IP).
- **SYN flood:** many SYN requests, handshake never finished → half-open connections fill the server.
- **Impact:** lost revenue, bad reputation, mitigation cost, critical services stopped.
- **Defence:** firewall, IPS, WAF, rate limiting, DDoS protection service, patching, monitoring traffic.
- **NAT** (asked with DoS in one question) is *not from GfG*: Network Address Translation changes private IP to public IP; it also hides internal hosts.

### DHCP starvation
- DHCP gives IPs using **DORA**: Discover, Offer, Request, Acknowledge.
- Attacker sends **many fake DHCP Discover messages with spoofed MAC addresses**. The server's IP pool becomes empty.
- **Result 1 – DoS:** real users get no IP.
- **Result 2 – MITM:** attacker then runs a **rogue DHCP server** and gives victims its own gateway and DNS.
- **Defence:** **port security** on switches (limit MAC addresses per port).
- Tool: **Yersinia** (layer-2 attack tool), packets seen in Wireshark.

### MAC flooding
- Attacker sends a huge number of frames with **false source MAC addresses**, so the switch's table fills and normal delivery fails.
- GfG page adds: people forget to change default MAC settings; attackers use laptops/wireless cards to send the false data.
- **Prevention (GfG):** strong device passwords, updated antivirus, OS updates, install vendor patches.
- Impact on switch (not from GfG): the **CAM table** becomes full, the switch starts to **broadcast frames like a hub**, so the attacker can sniff other users' traffic. Fix: **port security**.

### DNS spoofing / cache poisoning
- Victim asks for a website's IP, but the DNS gives a **wrong IP** and the user lands on the attacker's site.
- Steps: user request → attacker injects false record into DNS cache → user redirected to fake site.
- **Prevention:** **DNSSEC** (digital signing of DNS data), IPsec/TLS source authentication, response rate limiting, DNS filtering (black/white lists), monitoring, software updates.

### IP spoofing and spoofed packets
- Attacker **changes the source IP in the packet header** so it looks like a trusted host.
- Uses: DoS (flood with fake sources), unauthorised access, data interception, damaging a company's reputation.
- **Protection:** hide internal IPs, filter packets that claim an internal source but arrive from outside, monitor packets, disable source-routed packets.

### Spoofing vs sniffing
| Point | Spoofing | Sniffing |
|---|---|---|
| Meaning | **Forging** an identity (IP, MAC, email, site, DNS) | **Capturing** network traffic |
| Type | Active | Mostly passive |
| Goal | Pretend to be trusted | Read data (passwords, tokens) |
| Tools | Arpspoof, forged headers | Wireshark, tcpdump, tcpflow |
- **Spoofing types:** IP, ARP, email, website, DNS. Email spoofing is stopped with **SPF, DKIM, DMARC**, S/MIME.
- Sniffers can also recover SSH passphrases offline and help session hijacking.

### Session hijacking
- Login usually happens **only at the start** of a TCP/web session. If the attacker gets the **session ID/cookie**, they can act as the user.
- **Techniques:** packet sniffing, XSS (steal cookies), IP spoofing, MITM.
- **Prevention:** HTTPS + HSTS, long random session IDs with expiry and regeneration, cookie flags `Secure` and `HttpOnly`, MFA, avoid public Wi-Fi.

*Source (GfG): ARP spoofing, Session hijacking, MITM prevention, DoS vs DDoS, Types of DoS, DHCP starvation, MAC flooding prevention, DNS spoofing, IP spoofing, Spoofing, Sniffing attack, Active and passive attacks — https://www.geeksforgeeks.org/computer-networks/what-is-arp-spoofing-arp-poisoning-attack/ , https://www.geeksforgeeks.org/ethical-hacking/session-hijacking/ , https://www.geeksforgeeks.org/blogs/how-to-prevent-man-in-the-middle-attack/ , https://www.geeksforgeeks.org/difference-between-dos-and-ddos-attack/ , https://www.geeksforgeeks.org/computer-networks/types-of-dos-attacks/ , https://www.geeksforgeeks.org/ethical-hacking/dhcp-starvation-attack/ , https://www.geeksforgeeks.org/how-to-prevent-mac-flooding/ , https://www.geeksforgeeks.org/computer-networks/dns-spoofing-or-dns-cache-poisoning/ , https://www.geeksforgeeks.org/computer-networks/ip-spoofing/ , https://www.geeksforgeeks.org/computer-networks/what-is-spoofing-in-cyber-security/ , https://www.geeksforgeeks.org/ethical-hacking/active-and-passive-attacks-in-information-security/ , https://www.geeksforgeeks.org/what-is-sniffing-attack-in-system-hacking/. The MAC-flooding page did not explain the CAM table, so that part is (not from GfG); GfG's sniffing page calls sniffing a form of DoS, which is unusual, so the spoofing-vs-sniffing table follows the GfG "What is Spoofing" page.*

**Previous MCQ questions:**
- **An attacker sits between the sender and receiver and captures the information and retransmits to the receiver after some time without altering the information. This attack is called as ____** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 83 (ET: N/A)]*
- **Which is not a type of DNS attack?** *[Sonali, Janata and RAKUB AE (IT)/ AHME/ AME 2020 compact it 177 (ET: N/A)]*
- **________ is an assault on a service from a single source that floods it with so many requests that is becomes overwhelmed and is either stopped completely or operates at a significantly reduced rate.** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 186 (ET: N/A)]*
- **Which of the following sends data packets over unprotected system?** *[Combined 3 Bank Assistant Programmer 2018 compact it 232 (ET: N/A)]*
- **Which of the following mitigation techniques is MOST effective against a Man in the middle attack?** *[Pubali Bank Limited Officer (IT) 2012 compact it 266 (ET: N/A)]*
- **A student breaks the door of a professor's office to obtain a copy of the next day's examination. Define the type of security attack in this case.** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 128 (ET: N/A)]*

**Previous Written questions:**
- **(b) What is an ARP poisoning attack, and how does it work?** *[NPCBL Sub Assistant Engineer: Cyber Security Analyst Date: 11 July 2026 (ET: N/A)]*
- **What is a Man-in-the-Middle (MITM) attack? Describe two countermeasures to prevent it.** *[NPCBL Sub Assistant Engineer: Cyber Security Analyst Date: 11 July 2026 (ET: N/A)]*
- **What is a DoS attack? Explain the mechanism of a DDoS attack and how it differs from a simple DoS attack.** *[NPCBL Sub Assistant Engineer: Cyber Security Analyst Date: 11 July 2026 (ET: N/A)]*
- **What is a Man-inThe Middle (MitM) attack? How can it be prevented?** *[BPSC (Ministry of Food) Network/Website Manager (CSE) 21.05.2025 compact it 1337 (ET: N/A)]*
- **How to attack DHCP server in MIMA?** *[Titas Gas Assistant Engineer (CSE) 24.05.2024 compact it 416 (ET: BUET)]*
- **What is MAC flooding? How to prevent MAC flooding?** *[Teletalk Assistant Manager (IT) 2023 compact it 466 (ET: N/A)], [Telephone Shilpa Sangstha Ltd. (TSS) Assistant Programmer 2022 compact it 717 (ET: N/A)]*
- **What is Denial of Service (DoS) is and NAT?** *[NSDA Assistant Maintenance Engineer Date: 04-03-2022 compact it 659 (ET: N/A)]*
- **What do you understand by DOS attack and Man-in-the-middle attack? Please explain how it can be occurred?** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (CSE) 2022 compact it 667 (ET: N/A)]*
- **What do you mean by a DNS poisoning attack, and how does it work?** *[GTCL Assistant Engineer (CSE) 2022 compact it 685 (ET: BUET)]*
- **What is DHCP starvation and how DHCP starvation work with diagram? Write down the related attack introduced by DHCP starvation?** *[BDCCL Assistant Manager (Cyber Security) 14.10.2022 compact it 753 (ET: N/A)]*
- **What is MAC flooding attack? What is the impact of this switch?** *[BDCCL Assistant Manager (Cyber Security) 14.10.2022 compact it 753 (ET: N/A)]*
- **What is DDoS and SQL Injection attack?** *[Sonali Bank Ltd. Officer IT 2021 compact it 909 (ET: N/A)]*
- **Explain ARP Spoofing attack with diagram. Why ARP spoofing attacker used to launch Man-in-the-Middle attack.** *[SGFL Assistant General Engineer 2021 compact it 936 (ET: BUET)]*
- **Difference between spoofing and sniffing** *[Combined 4 Banks Assistant Programmer 2020 compact it 1002 (ET: DU)]*
- **(d) Explain the principle of man in the middle and session hijacking attack with appropriate diagrams.** *[BPSC Assistant Programmer (CSE) 2019 compact it 1134-1136 (ET: N/A)]*
- **(b) What is DHCP Starvation Attack? Explain briefly.** *[BPSC Assistant Programmer (CSE) 2019 compact it 1138 (ET: N/A)]*
- **Briefly describe about DoS, IP address spoofing and Man-in-the-middle attacks.** *[BPDB Assistant Engineer (CSE) 2018 compact it 1215 (ET: N/A)]*
- **What is MAC Flood in Switch? How attacker gets benefitted from it?** *[BTCL Assistant Manager (Technical) 2017 compact it 1255 (ET: N/A)]*
- **Difference between active and passive atack.** *[BEPZA Programmer 03.11.2023 compact it 562 (ET: N/A)]*
- **Write down the difference between Active and Passive attack.** *[Microcredit Regulatory Authority (MRA) Assistant Maintenance Engineer 2022 compact it 719 (ET: N/A)]*
- **Which security attacks (given) occur on client side or server side?** *[Microcredit Regulatory Authority Assistant Maintenance Engineer 2020 compact it 1033 (ET: BUET)]*
- **What is a spoofed packet, and how can it be used in network attacks?** *[Bangladesh Planning Commission Assistant Programmer; Date: 03 February 2024 Exam taker: BPSC; Sort Question and Broad Question:20+60 [bitbox it book 325]]*

## Web Vulnerabilities (SQL Injection, XSS, CSRF, Web Server Security) (6, 19)

### Overview
- Web apps are attacked through **bad input handling**. Main three: **SQL injection, XSS, CSRF**.
- Types of web application attacks (GfG cheat list): SQL injection, XSS, command injection, directory traversal, CSRF. Memory corruption (buffer overflow) also affects apps.

```mermaid
flowchart LR
    A[Web attacks] --> B[SQL Injection: attacks database]
    A --> C[XSS: attacks browser of other users]
    A --> D[CSRF: attacks logged-in session]
```
The diagram shows which part each attack targets.

### SQL Injection (SQLi)
- Attacker puts **malicious SQL code into an input field/URL/cookie** so the database runs it.
- Can read, change or delete data; can show usernames and passwords.
- **Types:** error-based, union-based, boolean-based blind, time-based blind.
- **How it launches:** find a vulnerable parameter (e.g. `?cat=1`), test it, list databases/tables, extract data. Tool: **SQLmap** (not a defence).
- **Prevention (GfG):** input validation, WAF (e.g. ModSecurity), regular updates, **least privilege** DB accounts, real-time monitoring. Also: parameterised statements/stored procedures (from the XSS-vs-SQLi page).
- MCQ: prevent SQLi → **use input validation**. Tool to detect SQLi vulnerabilities: **Metasploit** (as given in the bank answers); tool to "delete" a vulnerability — not a real function (bank answer).

### Cross-Site Scripting (XSS)
- Attacker injects **JavaScript** into a trusted site; it runs in another user's browser.
- **Impact:** steal session cookies, hijack account, deface pages, redirect to bad sites, deliver malware/phishing.
- **Three types:** **Reflected** (payload in URL, needs a click each time), **Stored** (saved on server, hits every visitor), **DOM-based** (client-side code).
- Example: `<script>alert('XSS')</script>`.
- **Prevention:** validate input, **encode output**, safe DOM methods, **Content Security Policy**, sanitise HTML, `HttpOnly` cookies.

### CSRF (Cross-Site Request Forgery)
- Tricks a **logged-in user's browser** into sending an unwanted request, using their cookies.
- Fix: **anti-CSRF tokens**.

### XSS vs CSRF vs SQLi
| Aspect | XSS | CSRF | SQL Injection |
|---|---|---|---|
| Full name | Cross-Site Scripting | Cross-Site Request Forgery | Structured Query Language Injection |
| Attack | Inject client-side script | Force an unintended request | Inject SQL code |
| JavaScript needed | Yes | No | No (uses SQL) |
| Target | Users' browsers | Logged-in session | Database |
| Harm | More harmful | Limited to what the URL can do | Second most powerful (GfG) |
| Language | JavaScript | HTTP requests | SQL |

### Securing a web server (bank e-banking)
- Use **HTTPS/TLS**, WAF, firewall + DMZ, IPS, patching, least privilege, input validation, strong login/**MFA**, logging and monitoring, regular vulnerability scans (not from GfG for exact bank checklist).
- Session hijacking is covered in Network Attacks; in PHP, passwords should be **hashed** (not just encrypted) — (not from GfG).
- MCQ: "Password guessing" is **not** a web-server attack type (bank answer). "A database can be hacked by" all of the options.

*Source (GfG): XSS, SQL injection protection, XSS vs CSRF, XSS vs SQL injection, Threat vulnerability risk exploit — https://www.geeksforgeeks.org/ethical-hacking/what-is-cross-site-scripting-xss/ , https://www.geeksforgeeks.org/how-to-protect-against-sql-injection-attacks/ , https://www.geeksforgeeks.org/difference-between-xss-and-csrf/ , https://www.geeksforgeeks.org/ethical-hacking/difference-between-xss-and-sql-injection/ , https://www.geeksforgeeks.org/computer-networks/threat-vulnerability-risk-and-exploit/. The bank e-banking web-server checklist and PHP password advice are (not from GfG).*

**Previous MCQ questions:**
- **How can we prevent SQL Injection Attack?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 181 (ET: N/A)]*
- **Which of the following is not a web server attack type?** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 170 (ET: N/A)]*
- **How can we prevent SQL Injection Attack?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 131 (ET: N/A)]*
- **A database can be hacked by-** *[Sonali and Janata Bank Assistant Database Administrator 25.09.2021 compact it 110 (ET: N/A)]*
- **Which tool could be used for detecting vulnerability through SQL injection?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 206 (ET: AUST)]*
- **Which tool could be used for deleting vulnerability through SQL Injection?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 247 (ET: N/A)]*

**Previous Written questions:**
- **Describe the SQL Injection and Cross-Site Scripting (XSS) web security threats and suggest preventive measures for each.** *[Officer (IT) 31 Jul 2026 bscs 02 (ET: N/A)]*
- **Explain the vulnerability of SQL Injection. How can it be prevented?** *[Combined Bank Officer (IT) 09.05.2026 debug it (ET: N/A)]*
- **What is Cross site script and SQL injection?** *[Islami Bank PLC Quality Assurance (QA) Engineer 14.03.2025 compact it 1333 (ET: BUET)]*
- **What is CSRF attack?** *[Islami Bank PLC Quality Assurance (QA) Engineer 14.03.2025 compact it 1333 (ET: BUET)]*
- **What is CSRF and XSS?** *[DESCO Sub-Assistant Engineer 20.06.2025 compact it 1361 (ET: BUET)]*
- **What is SQL Injection? How to Prevent against SQL Injection Attacks?** *[RAKUB Programmer (PO) 12.10.2021 compact it 853-854 (ET: N/A)], [RAKUB Maintenance Engineer (PO) 05.10.2021 compact it 857 (ET: N/A)], [Dhaka WASA Assistant Maintenance Engineer (Network) 04.07.2025 compact it 1439 (ET: BUET)]*
- **(b) Explain XSS and CSRF (how do you prevent these attacks).** *[Titas Gas Assistant Engineer (CSE) 24.05.2024 compact it 415 (ET: BUET)]*
- **Your bank wants to secure an e-banking online system and wants to configure a web server in your data center. What kind of tools and technology do you use for this?** *[Combined Bank Assistant Maintenance Engineer/ Assistant Engineer (IT) 24.02.2024 compact it 309 (ET: BIBM)]*
- **What is SQL Injection attack? How it launched?** *[Sylhet Gas Field Limited (SGFL) Assistant Engineer (IT) 2023 compact it 588 (ET: BUET)]*
- **Write the difference types of Web application attacks?** *[Ministry of Land Assistant Maintenance Engineer 2023 compact it 595 (ET: N/A)]*
- **Write two differences between SQL Injection and cross site scripting (XSS).** *[BICIC Assistant Programmer 2022 compact it 630 (ET: BUET)]*
- **What is SQL injection? How to prevent it?** *[SPCB Sub-Assistant Programmer 2022 compact it 738 (ET: N/A)]*
- **What is Cross site script XSS and how can fix it?** *[SPCB Sub-Assistant Programmer 2022 compact it 738 (ET: N/A)]*
- **Write down the counter measure of SQL injection attack.** *[BDCCL Assistant Manager (Cyber Security) 14.10.2022 compact it 753 (ET: N/A)]*
- **What is SQL Injection? How can we protect web Application from SQL Injection attack?** *[SPCBL Assistant Maintenance Engineer 20.11.2021 compact it 874 (ET: N/A)]*
- **What is SQL injection? How many ways to prevent it?** *[Bangladesh Television Assistant Programmer 2019 compact it 1064 (ET: N/A)]*
- **(খ) Cross Site Scripting (XSS) বলতে কী বোঝায়? এর হাত থেকে রক্ষা পাওয়ার পদ্ধতিগুলো লিখুন।** *[16th NTRCA Lecturer (ICT) (ICT): 2019 compact it 1090 (ET: N/A)]*
- **What is session hijacking and how to encrypt username and password in PHP?** *[Bangladesh Bank Assistant Maintenance Engineer 2017 compact it 1227-1228 (ET: N/A)]*
- **What are the important steps to secure a web server?** *[Bangladesh Bank Assistant Maintenance Engineer 2017 compact it 1228 (ET: N/A)]*
