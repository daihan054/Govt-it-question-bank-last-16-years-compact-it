<!-- TOC START -->
**Table of Contents** — 13 subtopics · 342 questions

- [Networking Fundamentals & Terminology (80)](#networking-fundamentals--terminology-80)
  - [Core Networking Concepts & Protocols (61)](#core-networking-concepts--protocols-61)
  - [Off-topic / Misplaced Content (10)](#off-topic--misplaced-content-10)
  - [Network Types & Topology (9)](#network-types--topology-9)
- [Application Layer Protocols (68)](#application-layer-protocols-68)
- [Network Devices & Configuration (39)](#network-devices--configuration-39)
- [Subnetting & IP Addressing (35)](#subnetting--ip-addressing-35)
- [Wireless & Mobile Communication (23)](#wireless--mobile-communication-23)
- [OSI & TCP-IP Model (17)](#osi--tcp-ip-model-17)
- [Data Transmission & Modes (16)](#data-transmission--modes-16)
- [Physical Layer & Transmission Media (16)](#physical-layer--transmission-media-16)
- [Multiplexing & Data Rate (15)](#multiplexing--data-rate-15)
- [Routing Protocols (14)](#routing-protocols-14)
- [IPv6 Addressing (13)](#ipv6-addressing-13)
- [Error Detection & Correction (3)](#error-detection--correction-3)
- [Switching Techniques (3)](#switching-techniques-3)

<!-- TOC END -->

---

## Networking Fundamentals & Terminology (80)

### Core Networking Concepts & Protocols (61)

1. **Set of rules is called _____** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 6 (ET: BIBM)]*  
   a) domain  
   b) resource locator  
   c) hypertext  
   d) protocol

   answer: d — protocol  
   explanation: A protocol is the agreed set of rules governing how devices format, send and acknowledge data.

2. **In a network, the response and transit time is used to assess-** *[Combined Bank Officer (IT) 04.10.2024 compact it 13 (ET: BIBM)]*  
   (a) Reliability  
   (b) Longevity  
   (c) Performance  
   (d) Security

   answer: c — Performance  
   explanation: Response time and transit time measure how fast the network delivers data, which is its performance.

3. **When a host on network A sends a message to a host on network B, which address does the router look at?** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 compact it 24 (ET: BIBM)]*  
   (a) Port  
   (b) IP  
   (c) Physical  
   (d) Subnet mask  
   Page fault occurs when *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 compact it 25 (ET: BIBM)]*  
   (a) When a requested page is in memory  
   (b) When a requested page is not in memory  
   (c) When a page is corrupted  
   (d) When an exception is thrown

   answer: b — IP  
   explanation: A router forwards between networks using the destination IP address in the packet header. The stray item pasted here: a page fault occurs (b) when a requested page is not in memory.

4. **Mapping of a known IP address to a MAC layer address is done by which of the following protocols?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 128 (ET: N/A)]*  
   a) Dynamic Host Control Protocol (DHCP)  
   b) Open Shortest Path First (OSPF) Protocol  
   c) Address Resolution Protocol (ARP)  
   d) Network Address Translation (NAT)

   answer: c — Address Resolution Protocol (ARP)  
   explanation: ARP broadcasts "who has this IP?" on the LAN and the owner replies with its MAC address.

5. **A workstation has just been installed on an Ethernet LAN, but cannot communicate with the network. What should you check first?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 129 (ET: N/A)]*  
   a) Reinstall the network protocols  
   b) Reinstall the network interface card driver  
   c) Verify the IP configuration on the workstation  
   d) Verify the link status on the computer's network card

   answer: d — Verify the link status on the computer's network card  
   explanation: Troubleshooting starts at the physical layer — check the link light and cable before touching drivers or protocol settings.

6. **The combination of an IP address and a port number is known as ____.** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 79 (ET: N/A)]*  
   a. Network number  
   b. Socket address  
   c. Subnet mask number  
   d. MAC address

   answer: b — Socket address  
   explanation: An IP address identifies the host and the port identifies the process, and together they form the socket address.

7. **The address resolution protocol (ARP) is used for-** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 79 (ET: N/A)]*  
   a. Finding the IP address from the DNS  
   b. Finding the IP address of the default gateway  
   c. Finding the IP address that corresponds to a MAC address  
   d. Finding the MAC address that corresponds to an IP address

   answer: d — Finding the MAC address that corresponds to an IP address  
   explanation: ARP maps a known layer-3 IP address to the layer-2 MAC address needed to build the frame.

8. **The combination of an IP address and a port number is known as ____.** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 86 (ET: N/A)]*  
    a. network number  
    b. socket address  
    c. subnet mask number  
    d. MAC address  

    answer: b — socket address  
    explanation: IP address plus port number is called a socket address.

8.1. **An n x n array v is- defined as follows; v[i, j]=i-j for all i, j, 1<=i <=n, 1<=j <=n. The sum of the elements of the array v is-** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 86 (ET: N/A)]*  
    a. 0  
    b. n-1  
    c. n^2-3n+2  
    d. n^2(n+1)/2

    answer: a — 0  
    explanation: The sum of v[i,j] = i-j is 0, because every (i-j) cancels with (j-i).

9. **Handshaking procedure takes place in ________.** *[Sonali, Janata and RAKUB AE (IT)/ AHME/ AME 2020 compact it 179 (ET: N/A)]*  
   a) TCP  
   b) UDP  
   c) ARP  
   d) Both A and B

   answer: a — TCP  
   explanation: TCP opens a connection with the three-way handshake (SYN, SYN-ACK, ACK); UDP is connectionless and does no handshake.

10. **ARPANET stands for-** *[Bangladesh Bank Data Entry Operator (IT) 2020 compact it 189 (ET: N/A)]*  
   a. Advanced Research Project Automatic Network  
   b. Advanced Research Programmed Auto Network  
   c. Advanced Research Project Agency Network  
   d. Advanced Research Project Authorized Network

   answer: c — Advanced Research Project Agency Network  
   explanation: ARPANET, funded by the US Advanced Research Projects Agency, was the ancestor of the internet.

11. **কম্পিউটারকে নিম্নলিখিতভাবে Internet এর সাথে সংযুক্ত করা যায়?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 187 (ET: N/A)]*  
   A) Phase-line modem  
   B) DSL  
   C) Cable modem  
   D) All of these

   answer: D — All of these  
   explanation: Dial-up modem, DSL and cable modem are all ways of connecting a computer to the internet.

12. **কোনটি প্রথম Network?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 188 (ET: N/A)]*  
   A) CNNET  
   B) NSFNET  
   C) ASPANET  
   D) ARPANET

   answer: D — ARPANET  
   explanation: ARPANET, which went live in 1969, was the first packet-switching network.

13. **IP address থেকে MAC address আনার protocol কোনটি?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 188 (ET: N/A)], [BPSC Assistant Network Engineer 2019 compact it 195 (ET: N/A)]*  
   A) RIP  
   B) BGP  
   C) ARP  
   D) TCP

   answer: C — ARP  
   explanation: ARP resolves a known IP address into the corresponding MAC address on the local network.

14. **Which of the following is not standard synchronous communication protocol?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 205 (ET: AUST)]*  
   A) PAS  
   B) SDLC  
   C) SLIP  
   D) SMTP

   answer: A — PAS  
   explanation: SDLC is a genuine synchronous protocol and SLIP and SMTP are real protocols, but PAS is not a standard communication protocol at all.

15. **Which of the standard protocol for network management features?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 206 (ET: AUST)]*  
   A) FTP  
   B) SNA  
   C) SNMP  
   D) SMTP

   answer: C — SNMP  
   explanation: Simple Network Management Protocol is the standard for monitoring and managing network devices.

16. **A path for carrying signals between a source and a destination is known as-** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 206 (ET: AUST)], [Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 248 (ET: N/A)], [Probashi Kallyan Bank Assistant Programmer: 2019 compact it 216 (ET: AUST)]*  
   A) Router  
   B) Channel  
   C) Link  
   D) Block

   answer: B — Channel  
   explanation: A channel is the path over which a signal travels from source to destination.

17. **Which of the following medium is used for broadband local networks?** *[Probashi Kallyan Bank Programmer: 2019 compact it 213 (ET: AUST)]*  
   A) Coaxial  
   B) Optic fiber  
   C) CATV  
   D) DUTP

   answer: A — Coaxial  
   explanation: Broadband local networks traditionally run on coaxial cable, which carries many frequency-division channels at once.

18. **“The time to communicate between Bangladesh and USA is the same as that to communicate between two adjacent houses is Bangladesh”- In which case is the above true?** *[Probashi Kallyan Bank Assistant Programmer: 2019 compact it 216 (ET: AUST)]*  
   A) Satellite  
   B) Fiber Optic  
   C) Twisted Pair  
   D) Radio Link

   answer: A — Satellite  
   explanation: A satellite hop takes about the same propagation time whatever the ground distance, since the signal always travels up to orbit and back.

19. **Which of the standard protocol for network management features?** *[Probashi Kallyan Bank Assistant Programmer: 2019 compact it 216 (ET: AUST)], [Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 250 (ET: N/A)]*  
   A) SNMP  
   B) SNA  
   C) FTP  
   D) SMTP

   answer: A — SNMP  
   explanation: SNMP is the standard protocol for network management, letting a manager poll and set values on agents.

20. **Which of the following is not a standard synchronous communication protocol?** *[Probashi Kallyan Bank Assistant Programmer: 2019 compact it 217 (ET: AUST)]*  
   A) SDLC  
   B) SLIP  
   C) PAS  
   D) SMTP

   answer: C — PAS  
   explanation: PAS is not a real communication protocol; SDLC, SLIP and SMTP all exist.

21. **The abbreviation of bps stands for-** *[BTRC Sub-Assistant Director (Technical) 2019 compact it 199 (ET: IBA)]*  
   A. bytes per second  
   B. bit per second  
   C. bandwidth per second  
   D. baud rate per second.

   answer: B — bit per second  
   explanation: bps measures how many bits are transmitted each second.

22. **FTP site are often called ________** *[BTRC Sub-Assistant Director (Technical) 2019 compact it 199 (ET: IBA)]*  
   A. Server  
   B. host  
   C. groups  
   D. domain

   answer: A — Server  
   explanation: A machine running an FTP service and hosting downloadable files is called an FTP server.

23. **An email address has a user name, the @ symbol and the ________ computer's Name** *[BTRC Sub-Assistant Director (Technical) 2019 compact it 200 (ET: IBA)]*  
   A. Provider  
   B. Host  
   C. Server  
   D. Client

   answer: B — Host  
   explanation: An email address is username@host, where the part after @ names the mail host or domain.

24. **Wi-Fi stands for the Wireless ________** *[BTRC Sub-Assistant Director (Technical) 2019 compact it 200 (ET: IBA)]*  
   A. Fidelity  
   B. Final  
   C. Fidel  
   D. Field

   answer: A — Fidelity  
   explanation: Wi-Fi is short for Wireless Fidelity.

25. **Sockets and Winsock কোন ধরনের সফটওয়্যারের উদাহরণ?** *[BTRC Sub-Assistant Director (Technical) 2019 compact it 200 (ET: IBA)]*  
   A. VCR  
   B. DSL  
   C. IPX  
   D. API

   answer: D — API  
   explanation: Sockets and Winsock are programming interfaces that let applications call network services, which makes them APIs.

26. **The ratio of number of successful calls to the number of all call attempts is known as:** *[BTRC Sub-Assistant Director (Technical) 2019 compact it 200 (ET: IBA)]*  
   A. Call back rate (CBR)  
   B. Call completion rate (CCR)  
   C. Busy hour call rate (BHCR)  
   D. Effective call rate (ECR)

   answer: B — Call completion rate (CCR)  
   explanation: CCR is the proportion of attempted calls that are successfully connected.

27. **What is the acceptance value of dividing point between the wander and jitter?** *[BTRC Sub-Assistant Director (Technical) 2019 compact it 201 (ET: IBA)]*  
   A. 200 Hz  
   B. 50 Hz  
   C. 20 Hz  
   D. 10 Hz

   answer: D — 10 Hz  
   explanation: Phase variation faster than 10 Hz is called jitter and slower than 10 Hz is called wander.

28. **If the voice channel is free in PSTN then what would be the maximum data rate supported by 3.1 KHz bandwidth of voice channel?** *[BTRC Sub-Assistant Director (Technical) 2019 compact it 201 (ET: IBA)]*  
   A. 4000 bps  
   B. 5000 bps  
   C. 6000 bps  
   D. 8000 bps

   answer: C — 6000 bps  
   explanation: By Nyquist the maximum binary signalling rate is 2 × bandwidth = 2 × 3100 ≈ 6200 bps, which matches the 6000 bps option.

29. **Which one transfers data at the highest speed?** *[BTRC Sub-Assistant Director (Technical) 2019 compact it 201 (ET: IBA)]*  
   A. UTP  
   B. STP  
   C. Co-axial-cable  
   D. Fiber optic cable

   answer: D — Fiber optic cable  
   explanation: Optical fibre carries light and offers far higher bandwidth and speed than any copper cable.

30. **Which one acts as the backbone of global village?** *[BTRC Sub-Assistant Director (Technical) 2019 compact it 201 (ET: IBA)]*  
   A. Hardware  
   B. Software  
   C. Networks and connectivity  
   D. Data

   answer: C — Networks and connectivity  
   explanation: The global village exists because networks connect people worldwide; hardware, software and data ride on that connectivity.

31. **Which of the following defines the addressing capabilities of the networking?** *[Combined Bank Senior Officer (IT) 2018 compact it 223 (ET: DU)]*  
   A) OSL  
   B) NAT  
   C) TCP  
   D) UDP

   answer: C — TCP  
   explanation: The TCP/IP suite defines how hosts and processes are addressed on a network. 

32. **How many layers are there in the software part of networking framework?** *[Combined Bank Senior Officer (IT) 2018 compact it 223 (ET: DU)]*  
   A) Three  
   B) Seven  
   C) Four  
   D) Five

   answer: A — Three  
   explanation: Of the seven OSI layers, the top three — application, presentation and session — form the software part.

33. **The full form of “Wi-Fi” is-** *[Combined Bank Senior Officer (IT) 2018 compact it 224 (ET: DU)]*  
   A) Wireless Internet  
   B) Wireless-Fidelity  
   C) Wireless Field  
   D) Wireless Fiction

   answer: B — Wireless-Fidelity  
   explanation: Wi-Fi stands for Wireless Fidelity, the brand name for IEEE 802.11 wireless LAN.

34. **RPC provides a(an) ________ on the client side, a separate one for each remote procedure.** *[Combined 3 Bank Assistant Programmer 2018 compact it 229 (ET: N/A)]*  
   A) stub  
   B) identifier  
   C) name  
   D) process identifier

   answer: A — stub  
   explanation: RPC puts a client stub in place of each remote procedure; it packs the arguments, sends them and unpacks the reply.

35. **“The time to communicate between Bangladesh and USA is the same as that to communicate between two adjacent houses in Bangladesh,”- In which case is the above true?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 248 (ET: N/A)]*  
   A) Fiber optic  
   B) Satellite  
   C) Twisted pair  
   D) Radio link

   answer: B — Satellite  
   explanation: A satellite link's delay is dominated by the trip to orbit and back, so ground distance barely matters.

36. **Which of the following is not a standard synchronous communication protocol?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 250 (ET: N/A)]*  
   A) SDLC  
   B) PAS  
   C) SLIP  
   D) SMTP

   answer: B — PAS  
   explanation: PAS is not a standard communication protocol, unlike SDLC, SLIP and SMTP.

37. **Which of the following medium is used for broadband local networks?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 250 (ET: N/A)]*  
   A) Coaxial  
   B) Optic fiber  
   C) CATV  
   D) UTP

   answer: A — Coaxial  
   explanation: Coaxial cable is the classic broadband local network medium, carrying many channels on one cable.

38. **Which of the following is an example of a client server model?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 250 (ET: N/A)]*  
   A) TELNET  
   B) FTP  
   C) DNS  
   D) All

   answer: D — All  
   explanation: TELNET, FTP and DNS all work by a client sending requests to a server that answers them.

39. **In client server system what does the client program?** *[DESCO Assistant Engineer (CSE) 2016 compact it 258 (ET: N/A)]*  
   a. Share data with other computer  
   b. Serve information to others computer  
   c. control others connected computers  
   d. Asked for information

   answer: d — Asked for information  
   explanation: The client requests a service or data and the server supplies it.

40. **Typical data transfer rates in LAN are of the order of-** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 242 (ET: N/A)]*  
   A) Bits per sec  
   B) Kilobits per sec  
   C) Megabits per sec  
   D) None of them

   answer: C — Megabits per sec  
   explanation: Ethernet LANs run at 10, 100 or 1000 Mbps, so the order is megabits per second.

41. **What type of architecture does Skype use while conversation?** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 259 (ET: N/A)]*  
   A) Client Server Architecture  
   B) Peer to Peer Architecture  
   C) Service oriented architecture  
   D) MVC architecture

   answer: B — Peer to Peer Architecture  
   explanation: Skype set up calls through a peer-to-peer overlay, with media flowing directly between the callers where possible.

42. **Which approach is used in the client server model of the cluster?** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 261 (ET: N/A)]*  
   A) Load configuration  
   B) FIFO  
   C) LIFO  
   D) Round robin

   answer: D — Round robin  
   explanation: Requests are handed to the cluster nodes in turn, which spreads the load evenly.

43. **An administrator would like to monitor the network to evaluate which employees are using an excessive amount of bandwidth on peer to peer sharing services. Which of the following monitoring techniques would be best?** *[Pubali Bank Limited Officer (IT) 2012 compact it 266 (ET: N/A)]*  
   a. Stateful packet inspection  
   b. Load balancing  
   c. Packet sniffing  
   d. Throughput testing

   answer: c — Packet sniffing  
   explanation: A sniffer captures and inspects the actual traffic, so it shows which hosts are using peer-to-peer services and how much bandwidth.

44. **Rules used to establish & maintain communication is called ________** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 271 (ET: N/A)]*  
   a. Dialogue  
   b. Protocol  
   c. Agenda  
   d. Constraint

   answer: b — Protocol  
   explanation: A protocol is the set of rules that establishes and maintains communication between devices.

45. **Which of the following does not require a computer for transmission?** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 271 (ET: N/A)]*  
   a. E-mail  
   b. Fax  
   c. Webiner  
   d. Video conferencing

**Starlink একটি-** *[Rural Power Company Limited (RPCL) Sub Assistant Engineer; Date: 25 April, 2025 Exam Taker: BUET; Total: MCQ:50 [bitbox it book 45]]*
   ক. কম্পিউটার
   খ. সফটওয়্যার
   গ. স্যাটেলাইট
   ঘ. ইন্টারনেট সেবাদানকারী প্রতিষ্ঠান

   answer: b — Fax  
   explanation: A fax machine sends a scanned page straight over the telephone line and needs no computer.

46. **What is the primary function of a Repeater in a computer network?** *[Combined Bank Senior Officer (IT) Date: 17.10.2025 [bitbox it book 217]]*  
   (a) To filter network traffic and manage bandwidth  
   (b) To route data packets between different networks based on IP addresses  
   (c) To regenerate and amplify signals to extend the physical length of the network  
   (d) To connect networks with different architectures or protocols

   answer: c — To regenerate and amplify signals to extend the physical length of the network  
   explanation: A repeater is a layer-1 device that cleans up and retransmits a weakened signal so the cable run can be longer.

47. **(b) Which transmission medium is usually used in a LAN? What is its maximum length and bit rate? Write the name of data at different layers of the TCP/IP model.** *[Dhaka Power Distribution Company Limited Assistant Engineer (ICT) Exam Date: 17.10.2025 Time: 1 Hour, Total Marks: 100 (MCQ: 20, Written: 8×10 = 80) [bitbox it book 236]]*

   answer: Twisted pair (UTP) cable — maximum 100 m per segment, up to 1 Gbps on Cat5e/Cat6  
   explanation: TCP/IP data units by layer: Application — message/data; Transport — segment (TCP) or datagram (UDP); Internet — packet/datagram; Network Access — frame, and bits on the wire.

48. **Short Questions: 5\*2=10** *[Bangladesh Computer Council (BCC) Post: AP/Technical Writer (TW), ANE Marks: 80; Date: 18 Oct 2025 [bitbox it book 240]]*  
   a) Which are the transmission protocols?  
   b) What is SSL?  
   c) What is DHCP?  
   d) In which layer does routing occur? e) [সম্পূর্ণ প্রশ্ন সংগ্রহ করা সম্ভব হয়নি]

   answer: a) TCP and UDP; b) SSL is Secure Sockets Layer; c) DHCP is Dynamic Host Configuration Protocol; d) routing happens at the Network layer  
   explanation: SSL/TLS encrypts a transport connection, DHCP hands out IP addresses, masks, gateway and DNS automatically, and routers forward packets at layer 3. Part (e) is missing from the source.

49. **Answer the following short questions: 5*2=10 \*\*(Bangladesh Computer Council (BCC) Post: AP/TW Mark: 4*10=40; Date: 18 Oct 2025) \*\*** *[bitbox it book 242]*  
   a. What is API?  
   b. What is the port number of DNS?  
   c. Why is NAND called a universal gate?  
   d. What is the private IP address range for Class B? e. Which protocol is used to send mail?

   answer: a) API is an Application Programming Interface; b) DNS uses port 53; c) NAND is universal because AND, OR and NOT can all be built from it; d) Class B private range is 172.16.0.0–172.31.255.255; e) SMTP sends mail  
   explanation: A universal gate can implement any Boolean function on its own — NOT is a NAND with tied inputs, AND is a NAND followed by that NOT, and OR is a NAND of two inverted inputs.

50. **Which protocol is used to send emails? [ ইমেইল পাঠানোর জন্য কোন প্রোটোকল ব্যবহৃত হয়? ]** *[Bankers' Selection Committee Secretariat Post: Assistant Programmer; Date: 15 Feb, 2024 Exam Taker: ANZA; Post: 35 [bitbox it book 349]]*  
   (a) FTP  
   (b) HTTP  
   (c) SMTP  
   (d) SNMP

   answer: c — SMTP  
   explanation: Simple Mail Transfer Protocol sends and relays outgoing mail; POP3 and IMAP retrieve it.

51. **You are given the IP address 192.168.10.100/26. Answer the following question.** *[National Skills Development Authority – NSDA Post: Assistant Programmer; Date: 10 March, 2024 Exam Taker: NSDA; Total:100 GK:60, T:40 [bitbox it book 378]]*  
   a) What is the subnet address?  
   b) What is the first valid host address?  
   c) What is the last valid host address?  
   d) What is the broadcast address?  
   e) What is the subnet mask?

   answer: Subnet 192.168.10.64; first host 192.168.10.65; last host 192.168.10.126; broadcast 192.168.10.127; mask 255.255.255.192  
   explanation: /26 leaves 6 host bits, so the block size is 64 and .100 falls in the 64–127 block.

52. **From the given table of IP addresses, identify which address is a Loopback address. Explain the reason behind your answer and mention the standard range of loopback addresses.** *[Bakhrabad Gas Distribution Company limited (BGDCL) Post: Assistant Engineer Date: 15 March, 2024 Exam Taker: BUET Marks: 20 MCQ; Written: 5\*8=40 [bitbox it book 382]]*

   answer: 127.0.0.1 is the loopback address; the reserved range is 127.0.0.0 to 127.255.255.255 (127.0.0.0/8)  
   explanation: Anything sent to 127.x.x.x is looped back inside the host's own TCP/IP stack and never reaches the network, so it is used to test that the stack works.

53. **Given, IP address: 102.168.1.50 and Subnet Mask: 255.255.255.240** *[Jamuna Oil Company Ltd Post: Junior Officer (MIS & IT); Date: 23 May, 2024 Exam Taker: JOCL [compact it 397]]*  
   i. Find the range of valid host address?  
   ii. Find Network Address?  
   iii. Find Broadcast address?

   answer: Network 102.168.1.48; valid hosts 102.168.1.49 to 102.168.1.62; broadcast 102.168.1.63  
   explanation: 255.255.255.240 is /28, giving a block size of 16, and .50 falls in the 48–63 block.

54. **a) Write full form: DHCP and ARP** *[Financial Reporting Council Bangladesh Post: Junior IT Manager; Date: 10 May, 2024 Exam taker: FRCB; Marks: Non:60 Tech:40 [compact it 402]]*  
   b) Answer the following question give IP  
   192. 168.10.100/26  
   (i) Find Network address.  
   (ii) Maximum Number of Host.  
   (iii) Broadcast address of the IP address  
   9. 1.5.31 and default subnet mask  
   250. 0.0.0

   answer: DHCP is Dynamic Host Configuration Protocol and ARP is Address Resolution Protocol; for 192.168.10.100/26 the network is 192.168.10.64, maximum hosts 62 and broadcast 192.168.10.127  
   explanation: /26 leaves 6 host bits so 2⁶-2 = 62 usable addresses; for 9.1.5.31 with the Class A default mask 255.0.0.0 the network address is 9.0.0.0.

55. **Which of these is the default port number when using HTTPS?[ HTTPS ব্যবহারের সময় ডিফল্ট পোর্ট নম্বর কোনটি? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 502]]*  
   (a) 443  
   (b) 80  
   (c) 20  
   (d) 40

   answer: a — 443  
   explanation: HTTPS uses TCP port 443 by default, while plain HTTP uses 80.

56. **In a network, the response and transit time is used to assess—[ নেটওয়ার্কে রেসপন্স এবং ট্রানজিট টাইম কী মূল্যায়নের জন্য ব্যবহৃত হয়? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 502]]*  
   (a) Reliability  
   (b) Longevity  
   (c) Performance  
   (d) Security

   answer: c — Performance  
   explanation: Response time and transit time are the measures of how quickly the network carries data.

57. **Which command is commonly used to test network connectivity between two hosts?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) format  
   B) ping  
   C) chkdsk  
   D) netstat

   answer: B — ping  
   explanation: Ping sends ICMP Echo requests and checks for replies.

58. **Which Windows command displays the current IP configuration?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) net user  
   B) ipconfig  
   C) diskpart  
   D) ping

   answer: B — ipconfig  
   explanation: ipconfig displays Windows network interface configuration; ipconfig /all shows detailed information.

59. **Which Windows command displays active network connections and listening ports?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) dir  
   B) copy  
   C) netstat  
   D) cls

   answer: C — netstat  
   explanation: netstat displays network connections, listening ports, and related statistics.

60. **Which protocol resolves an IPv4 address to a MAC address on a local network?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) DNS  
   B) ARP  
   C) DHCP  
   D) Default gateway

   answer: B — ARP  
   explanation: ARP discovers the Layer 2 MAC address associated with a local IPv4 address.

61. **Which protocol is used by the ping utility to test network reachability?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) FTP  
   B) HTTP  
   C) ICMP  
   D) SMTP

   answer: C — ICMP  
   explanation: Ping uses ICMP Echo Request and Echo Reply messages.

### Off-topic / Misplaced Content (10)

1. **Which one of the following statements is false?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 103 (ET: N/A)]*  
   (a) Data mining is considered as a process of extracting data from large data sets  
   (b) Data warehouse is the process of pooling all the relevant data together.  
   (c) Data warehouse is created with the data generated by data mining for future use.  
   (d) None of the above statements is false

   answer: c — Data warehouse is created with the data generated by data mining for future use  
   explanation: The order is the other way round: the warehouse is built first, and data mining then searches it for patterns.

2. **Which of the following statements is false?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 103 (ET: N/A)]*  
   (a) 64-bit processor is more capable than a 32-bit processor because it can handle more data at once  
   (b) A Computer works with Hexa-Decimal number system  
   (c) A 32-bit system can access 232 memory addresses  
   (d) None of the above statements is false

   answer: b — A Computer works with Hexa-Decimal number system  
   explanation: Computers operate in binary; hexadecimal is only a shorthand people use to write binary values compactly.

3. **Which one of the following statements is true?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 104 (ET: N/A)]*  
   (a) Cache memory is a small amount of memory which is a part of the Random-Access memory  
   (b) Cache memory is used to temporarily hold instructions and data that the CPU is likely to reuse  
   (c) Cache Memory is cheaper memory  
   (d) All of the above statements are true

   answer: b — Cache memory is used to temporarily hold instructions and data that the CPU is likely to reuse  
   explanation: Cache is fast, expensive SRAM sitting between the CPU and main memory — it is not part of RAM and it is not cheap.

4. **Fill in the blanks: (05)** *[বাংলাদেশ পল্লী বিদ্যুতায়ন বোর্ড (BREB) তারিখ: ২১/১২/২০২৫ পূর্ণমান: ১০০ সময়: ২.০০ ঘণ্টা পদের নাম: সহকারী প্রোগ্রামার [bitbox it book 316]]*  
   (a) You cannot count ________ him to get the job done.  
   (b) We must adapt ourselves ________ all circumstances.  
   (c) No sooner had I seen the bird ________ it flew away.  
   (d) He speaks ________ he were a scientist. (e) If I ________ you, I wouldn't risk it.

   answer: (a) on (b) to (c) than (d) as if (e) were  
   explanation: "count on", "adapt to", "no sooner ... than", "as if" with the unreal past, and the subjunctive "if I were you" are all fixed patterns.

5. **What is the name of American built spacecraft landed in the lunar's southern polar region on February 22, 2024? [ ২২শে ফেব্রুয়ারি ২০২৪ সালে চাঁদের দক্ষিণ মেরু অঞ্চলে অবতরণকারী আমেরিকান মহাকাশযানটির নাম কী? ]** *[Bankers' Selection Committee Secretariat Post: Assistant Programmer; Date: 15 Feb, 2024 Exam Taker: ANZA; Post: 35 [bitbox it book 342]]*  
   (a) Apollo-17  
   (b) Odysseus  
   (c) Chandrayaan-3  
   (d) Luna-25

   answer: b — Odysseus  
   explanation: Intuitive Machines' Odysseus (IM-1) touched down near the Moon's south pole on 22 February 2024.

6. **The Manager said, “Well, what can I do for you?”** *[Bankers' Selection Committee Secretariat Post: Assistant Programmer; Date: 15 Feb, 2024 Exam Taker: ANZA; Post: 35 [bitbox it book 344]]*  
   (a) The Manager asked what he could do for him.  
   (b) The Manager wondered what he could do for him.  
   (c) The Manager wanted to know what he could do for him.  
   (d) The Manager said that he could do anything for him.

   answer: c — The Manager wanted to know what he could do for him  
   explanation: "Well" marks hesitation before an offer, so the reporting verb becomes "wanted to know", the question becomes a statement and "can" shifts to "could".

7. **On a 2 km road, a total of 201 trees are planted on the side of the road at equal distances. How many such trees will be planted on a 50 km road such that the distance between two consecutive trees is the same as that of the consecutive trees on the 2 km road. [ একটি ২ কিমি রাস্তার পাশে সমান দূরত্বে মোট ২০১টি গাছ লাগানো হয়েছে। যদি ৫০ কিমি রাস্তার পাশে একই ধরণের গাছ লাগানো হয়, যেখানে দুটি গাছের মধ্যে দূরত্ব একই থাকে, কতটি গাছ লাগানো হবে? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 495]]*  
   (a) 501  
   (b) 1000  
   (c) 5000  
   (d) 5001

   answer: d — 5001  
   explanation: 201 trees leave 200 gaps over 2000 m, so the spacing is 10 m; 50,000 m gives 5000 gaps and therefore 5001 trees.

8. **Which of the following ecosystem covers the largest area of the earth’s surface?[ পৃথিবীর সর্বাধিক এলাকা আচ্ছাদিত ইকোসিস্টেম কোনটি? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 498]]*  
   (a) Desert Ecosystem  
   (b) Grassland Ecosystem  
   (c) Mountain Ecosystem  
   (d) Marine Ecosystem

   answer: d — Marine Ecosystem  
   explanation: Oceans cover about 71% of the earth's surface, far more than any land ecosystem.

9. **What does Cross-validation mean in AI?[ AI-তে ক্রস-ভ্যালিডেশন (Cross-validation) বলতে কী বোঝায়? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 503]]*  
   (a) The process of training a model on a neural network  
   (b) The process of training model on multiple datasets  
   (c) The process of splitting data into training and testing sets  
   (d) The technique for evaluating model performance using multiple subsets of data

   answer: d — The technique for evaluating model performance using multiple subsets of data  
   explanation: k-fold cross-validation trains and tests k times on different folds, which estimates performance more reliably than a single split.

10. **Answer the following questions (i–x)** *[compact it 522]*  
   i. Which organization was created as a result of the language movement?  
   ii. UNDP works in different countries and territories to eradicate poverty while protecting the planet. The headquarters of UNDP is located in which country?  
   iii. On 17 November 2015, UNESCO declared International Day for Universal Access to Information. Which day is observed as International Information Day?  
   iv. In which year did the first coal-fired Ultra Super Critical Thermal Power Plant start the commercial power supply to the national grid of Bangladesh?  
   v. What is the name of the first Bangladeshi film at the Oscars?  
   vi. Which campaign works toward building an international consensus and sustained global movement of leaders and citizens to eliminate nuclear weapons?  
   vii. American poet and activist Allen Ginsberg wrote a poem, inspired by the plight of the East Bengali refugees from the 1971 Bangladesh Liberation War. What is the name of the poem?  
   viii. How many priority sector(s) fall under the Blue Economy for Bangladesh?  
   ix. What is the hardest substance available on earth?  
   x. As per the declaration of the government, Bangladesh will turn into ‘Smart Bangladesh’ by which year?

   answer: i. Bangla Academy; ii. USA (New York); iii. 28 September; iv. 2020; v. Matir Moina (The Clay Bird); vi. ICAN; vii. September on Jessore Road; viii. 6; ix. Diamond; x. 2041  
   explanation: Payra was the first ultra-supercritical coal plant to supply the national grid, ICAN is the International Campaign to Abolish Nuclear Weapons, and Allen Ginsberg wrote his 1971 refugee poem about the Jessore Road exodus. 

### Network Types & Topology (9)

1. **What type of network provides access to the regional service providers and typically span distances greater than 100 miles?** *[Probashi Kallyan Bank Programmer: 2019 compact it 211 (ET: AUST)]*  
   A) LAN  
   B) MAN  
   C) WAN  
   D) WLAN

   answer: C — WAN  
   explanation: A Wide Area Network links regional service providers and spans hundreds or thousands of miles.

2. **Which one is an example of hybrid network?** *[BTRC Sub-Assistant Director (Technical) 2019 compact it 199 (ET: IBA)]*  
   A. LAN  
   B. RAN  
   C. WAN  
   D. TAN

   answer: C — WAN  
   explanation: A WAN is built by joining many LANs and MANs over different media and technologies, so it is hybrid in nature.

3. **Which one of the following is a private network based on public network?** *[BPSC Assistant Maintenance Engineer 2019 compact it 193 (ET: N/A)]*  
   (a) Local Area Network  
   (b) Virtual Private Network  
   (c) Storage Area Network  
   (d) Enterprise Private Network

   answer: b — Virtual Private Network  
   explanation: A VPN builds an encrypted tunnel across the public internet so it behaves like a private network.

4. **Extranet allows-** *[Sonali & Janata Bank Assistant Programmer 2018 compact it 239 (ET: N/A)]*  
   A) insiders only  
   B) authorized outsides only  
   C) all outside  
   D) both inside and authentic outsides

   answer: D — both inside and authentic outsides  
   explanation: An extranet extends the intranet to selected outside partners, so both employees and authorised outsiders get access.

5. **Distributed Queue Dual Bus is a standard for------** *[Combined Bank Maintenance Engineer 2018 compact it 228 (ET: N/A)]*  
   A) MAN  
   B) LAN  
   C) WAN  
   D) Wireless LAN

   answer: A — MAN  
   explanation: DQDB (IEEE 802.6) is the standard for metropolitan area networks.

6. **Distributed Queue Dual Bus is a standard for-** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 250 (ET: N/A)]*  
   A) MAN  
   B) WAN  
   C) Wireless LAN  
   D) PAN

   answer: A — MAN  
   explanation: Distributed Queue Dual Bus is the IEEE 802.6 metropolitan area network standard.

7. **A network that requires human intervention of route signals is called a-** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 250 (ET: N/A)]*  
   A) T-switched network  
   B) Bus network  
   C) Ring network  
   D) Star network

   answer: A — T-switched network  
   explanation: In a T-switched network an operator has to connect the circuits manually to route the signal.

8. **A communication network which is used by large organizations over regional, national or global area is called-** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 251 (ET: N/A)]*  
   A) LAN  
   B) WAN  
   C) MAN  
   D) Intranet

   answer: B — WAN  
   explanation: A Wide Area Network connects an organisation's sites across regions, countries or the world.

9. **Whole network will break if node is defect in which network topology?** *[Bangladesh Bank Assistant Programmer 2016 compact it 245 (ET: N/A)]*  
   A) Star  
   B) Bus  
   C) Mesh  
   D) Hybrid

   answer: B — Bus  
   explanation: All stations share one backbone cable in a bus topology, so a break or fault on that cable brings the whole network down.

## Application Layer Protocols (68)

1. **Expansion of FTP is _____** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 6 (ET: BIBM)]*  
   a) Fine Transfer Protocol  
   b) File Transfer Protocol  
   c) First Transfer Protocol  
   d) Fast Transfer Protocol

   answer: b — File Transfer Protocol  
   explanation: FTP moves files between a client and a server, using port 21 for control and port 20 for data.

2. **What does stands for HTTPs?** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 6 (ET: BIBM)]*  
   a) Hyper Text Transfer Protocol Secure  
   b) Hyper Text Transfer Protocol System  
   c) Hyper Text Transfer Packet System  
   d) Hyper Text Transport Protocol Secure

   answer: a — Hyper Text Transfer Protocol Secure  
   explanation: HTTPS is HTTP carried inside an encrypted TLS connection.

3. **Which of the following is commonly used to remotely access a computer system?** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 7 (ET: BIBM)]*  
   a HTTP  
   b) FTP  
   c) SSH  
   d) SMTP

   answer: c — SSH  
   explanation: SSH gives an encrypted remote login and command shell on another machine.

4. **Which of the following protocols is used for receiving e-mails?** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 7 (ET: BIBM)], [Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 161 (ET: N/A)]*  
   a) SMTP  
   b) POP3  
   c) HTTP  
   d) FTP

   answer: b — POP3  
   explanation: POP3 downloads mail from the server to the client; SMTP is for sending.

5. **Which of these is the default port number for many web servers when using HTTPS?** *[Combined Bank Officer (IT) 04.10.2024 compact it 13 (ET: BIBM)]*  
   (a) 443  
   (b) 80  
   (c) 20  
   (d) 40

   answer: a — 443  
   explanation: HTTPS listens on TCP port 443 by default.

6. **What is the port address of Oracle Database?** *[BREB Assistant Programmer 2023 compact it 32 (ET: N/A)]*  
   (a) 1520  
   (b) 1521  
   (c) 1522  
   (d) 1523

   answer: b — 1521  
   explanation: The Oracle TNS listener uses TCP port 1521 by default.

7. **What is the port address of FTP protocol?** *[BREB Assistant Programmer 2023 compact it 33 (ET: N/A)]*  
   (a) 21  
   (b) 23  
   (c) 80  
   (d) 25

   answer: a — 21  
   explanation: FTP uses port 21 for the control connection and port 20 for data transfer.

8. **DNS port number is:** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 53 (ET: N/A)]*  
   (ক) 63  
   (খ) 21  
   (গ) 53  
   (ঘ) 24

   answer: গ — 53  
   explanation: DNS queries use port 53, over UDP normally and TCP for large replies or zone transfers.

9. **Who is controlling "Domain" in the world?** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 56 (ET: N/A)]*  
   (ক) CCNA  
   (খ) WWW3  
   (গ) ICANN  
   (ঘ) ISDN

   answer: গ — ICANN  
   explanation: ICANN coordinates the global domain name system and IP address allocation.

10. **In an email address "abc@xxx.bd", the portion 'xxx' indicate** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 43 (ET: N/A)]*  
   (ক) Domain name  
   (খ) TCPAP layer name  
   (গ) Domain type  
   (ঘ) Protocol name

   answer: ক — Domain name  
   explanation: In user@domain, everything after the @ names the mail domain, and .bd is the country top-level domain.

11. **Which protocol assigns IP address to the client connected in the internet?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 45 (ET: N/A)]*  
   (ক) DHCP  
   (খ) IP  
   (গ) RFC  
   (ঘ) WWW

   answer: ক — DHCP  
   explanation: DHCP leases an IP address, subnet mask, gateway and DNS server to a client automatically.

12. **DHCP is–** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 130 (ET: N/A)]*  
   a) Dynamic Host Control Protocol  
   b) Distributed Host Configuration Protocol  
   c) Dynamic Host Configuration Protocol  
   d) Domain Host Configuration Protocol

   answer: c — Dynamic Host Configuration Protocol  
   explanation: DHCP hands out IP configuration to hosts automatically as they join the network.

13. **A DNS client is called a ____________** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 116 (ET: N/A)]*  
   a) DNS updater  
   b) DNS resolver  
   c) DNS handler  
   d) DNS host

   answer: b — DNS resolver  
   explanation: The resolver is the client-side code that sends queries to DNS servers and returns the answer to the application.

14. **A DNS response is classified as ____ if the information comes from a cache memory.** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 104 (ET: N/A)]*  
   (a) Authoritative  
   (b) Recursive  
   (c) Unauthoritative  
   (d) Iterative

   answer: c — Unauthoritative  
   explanation: An answer served from cache rather than by the zone's own name server is marked non-authoritative.

15. **An email contains a textual birthday greeting, a picture of a cake, and a song. The order is not important. What is the Content-type?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 104 (ET: N/A)]*  
   (a) Multipart/digest  
   (b) Multipart/alternative  
   (c) Multipart/mixed  
   (d) Multipart/parallel

   answer: d — Multipart/parallel  
   explanation: multipart/parallel is used when the parts should be presented together and their order does not matter; multipart/mixed keeps them in sequence.

16. **_______ is a client-server program that provides and IP address, subnet mask, IP address of a router, and IP address of a name server to a computer.** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 104 (ET: N/A)]*  
   (a) NAT  
   (b) DHCP  
   (c) CIDR  
   (d) ISP

   answer: b — DHCP  
   explanation: A DHCP server supplies the IP address, subnet mask, default gateway and DNS server to a client.

17. **Which of the following services uses both TCP and UDP ports?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 106 (ET: N/A)]*  
   (a) DNS  
   (b) TFTP  
   (c) SSH  
   (d) TELNET

   answer: a — DNS  
   explanation: DNS uses UDP port 53 for ordinary queries and TCP port 53 for zone transfers and oversized responses.

18. **Which protocol is used to send a destination network unknown message back to the originating host?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 76 (ET: N/A)]*  
   a. TCP  
   b. ARP  
   c. ICMP  
   d. BootP

   answer: c — ICMP  
   explanation: A router reports "destination network unreachable" back to the source with an ICMP error message.

19. **A receiving host has failed to receive all of the segments that is should acknowledge what can the host do the improve the reliability of this communication session?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 79 (ET: N/A)]*  
   a. Send a different source port number  
   b. Restart the virtual circuit  
   c. Decrease the sequence number  
   d. Decrease the window size

   answer: d — Decrease the window size  
   explanation: A smaller TCP window means fewer unacknowledged segments in flight, so the receiver is less likely to be overrun.

20. **Which symbol must remain in e-mail address?** *[BREB Assistant Enforcement Coordinator 2021 compact it 140 (ET: N/A)]*  
   ক. $  
   খ. N  
   গ. @  
   ঘ. &

   answer: গ — @  
   explanation: The @ sign separates the user name from the domain in every email address.

21. **What is the full form of SMTP?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 87 (ET: N/A)]*  
   a. Single Mail Text Protocol  
   b. Single Mail Transfer Problem  
   c. Simple Mail Transfer Protocol  
   d. Simple Mail Textual Protocol

   answer: c — Simple Mail Transfer Protocol  
   explanation: SMTP is the standard protocol for sending and relaying email between servers.

22. **Which protocol dynamically assigns IP addresses in a TCP/IP network?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 88 (ET: N/A)], [Sonali, Janata and RAKUB AE (IT)/ AHME/ AME 2020 compact it 175 (ET: N/A)]*  
   a. ARP  
   b. RIP  
   c. SMTP  
   d. DHCP

   answer: d — DHCP  
   explanation: DHCP dynamically leases IP addresses to hosts on a TCP/IP network.

23. **Consider the activities A1, A2 and A3 related to email:** *[Sonali, Janata and RAKUB AE (IT)/ AHME/ AME 2020 compact it 174 (ET: N/A)]*  
   A1: Send an email from a mail client to a mail server  
   A2: download an email from mailbox server to a mail client  
   A3: Checking email in a web browser  
   Which is the application level protocols used in each activity?  
   a) A1: HTTP A2: SMTP A3: POP  
   b) A1: SMTP A2: FTP A3: HTTP  
   c) A1: SMTP A2: POP A3: HTTP  
   d) A1: POP A2: SMTP A3: IMAP

   answer: c — A1: SMTP A2: POP A3: HTTP  
   explanation: The client pushes mail out with SMTP, pulls it down with POP3, and webmail is read in a browser over HTTP.

24. **URL stands for-** *[Sonali, Janata and RAKUB AE (IT)/ AHME/ AME 2020 compact it 176 (ET: N/A)]*  
   a) Universal Resource Locator  
   b) Uniform Resource Locator  
   c) Unique Resource Locator  
   d) None

   answer: b — Uniform Resource Locator  
   explanation: A URL is the uniform way of writing the address of a resource on the web.

25. **Which one of the following is the default port of HTTP?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 181 (ET: N/A)]*  
   a) 23  
   b) 25  
   c) 80  
   d) 45

   answer: c — 80  
   explanation: HTTP uses TCP port 80 by default.

26. **DHCP means?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 181 (ET: N/A)]*  
   a) Dynamic Host Control Protocol  
   b) Domain Host Configuration Protocol  
   c) Distributed Host Configuration Protocol  
   d) Dynamic Host Configuration Protocol

   answer: d — Dynamic Host Configuration Protocol  
   explanation: DHCP automatically configures hosts with IP address, mask, gateway and DNS.

27. **Which of the followings is the Protocol Data Unit (PDU) for the application layer in the Internet stack?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 183 (ET: N/A)]*  
   a) Segment  
   b) Datagram  
   c) Message  
   d) Frame

   answer: c — Message  
   explanation: The application layer PDU is a message; transport uses segments, network datagrams and data link frames.

28. **নিচের কোনটি E-mail protocol?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 186 (ET: N/A)], [BPSC Assistant Network Engineer 2019 compact it 197 (ET: N/A)]*  
   A) SMTP  
   B) USB  
   C) IOT  
   D) OTB

   answer: A — SMTP  
   explanation: SMTP is the mail transfer protocol; USB, IoT and OTB are not email protocols.

29. **FTP protocol নিচের কোনটি ব্যবহার করে?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 187 (ET: N/A)], [BPSC Assistant Network Engineer 2019 compact it 196 (ET: N/A)]*  
   A) IP  
   B) TCP  
   C) UDP  
   D) SMTP

   answer: B — TCP  
   explanation: FTP needs reliable, ordered delivery for files, so it runs over TCP.

30. **E-mail service এর সাথে সম্পর্কযুক্ত কোনটি?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 187 (ET: N/A)]*  
   A) Telnet  
   B) SSH  
   C) DHCP  
   D) SMTP

   answer: D — SMTP  
   explanation: SMTP is the protocol used to send email.

31. **POP3 is a protocol for-** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 206 (ET: AUST)]*  
   A) Email Sending  
   B) Email Composing  
   C) Email Receiving  
   D) Email Storing

   answer: C — Email Receiving  
   explanation: POP3 retrieves messages from the mail server to the client.

32. **Which server can you use to dynamically assign IP addresses to the PCs in a LAN?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 207 (ET: AUST)]*  
   A) DHCP Server  
   B) Web Server  
   C) DNS Server  
   D) FTP Server

   answer: A — DHCP Server  
   explanation: A DHCP server leases IP addresses to LAN clients automatically.

33. **To cheek to see of the Web server you are trying to reach is available or is down, which command line utility should you use?** *[Probashi Kallyan Bank Programmer: 2019 compact it 211 (ET: AUST)]*  
   A) PING  
   B) ICS  
   C) Telnet  
   D) None of these

   answer: A — PING  
   explanation: ping sends ICMP echo requests, and a reply shows the host is reachable and responding.

34. **What can greatly reduce TCP/IP configuration problem?** *[BREB Assistant Junior Engineer (IT) 2019 compact it 219 (ET: N/A)]*  
   A) WINS Server  
   B) WINS Power  
   C) DHCP Server  
   D) PDC

   answer: C — DHCP Server  
   explanation: Central automatic configuration removes the typing mistakes and duplicate addresses that come with manual setup.

35. **Domain Name থেকে IP-mapping করতে কোনটি কাজ করে?** *[BPSC Assistant Network Engineer 2019 compact it 195 (ET: N/A)]*  
   A) HTTP  
   B) SMTP  
   C) DNS  
   D) Telnet

   answer: C — DNS  
   explanation: DNS translates human-readable domain names into IP addresses.

36. **DHCP discover message টি কোন ধরনের?** *[BPSC Assistant Network Engineer 2019 compact it 197 (ET: N/A)]*  
   A) Unicast  
   B) Multicast  
   C) Broadcast  
   D) Anycast

   answer: C — Broadcast  
   explanation: The client has no address yet and does not know the server, so DHCPDISCOVER goes to 255.255.255.255 as a broadcast.

37. **Email service এর সাথে কোনটি সম্পৃক্ত?** *[BPSC Assistant Network Engineer 2019 compact it 198 (ET: N/A)]*  
   A) Telnet  
   B) SMTP  
   C) SSH  
   D) DHCP

   answer: B — SMTP  
   explanation: SMTP is the email sending protocol.

38. **কোনটি UDP protocol use করে?** *[BPSC Assistant Network Engineer 2019 compact it 198 (ET: N/A)]*  
   A) SMTP  
   B) HTTP  
   C) DNS  
   D) FTP

   answer: C — DNS  
   explanation: DNS uses UDP for normal queries because a single small request and reply does not need a connection.

39. **Which protocol can cause overload on a CPU of a managed device?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 233 (ET: N/A)], [Sonali Bank Limited Assistant Programmer 2016 compact it 252 (ET: N/A)]*  
   A) Net flow  
   B) WCCP  
   C) IP SLA  
   D) SNMP

   answer: D — SNMP  
   explanation: Frequent SNMP polling makes the managed device build many responses, which can load its CPU heavily.

40. **Which of the following protocol used TCP and UDP ports?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 234 (ET: N/A)]*  
   A) FTP  
   B) SMTP  
   C) Telnet  
   D) DNS

   answer: D — DNS  
   explanation: DNS runs on both UDP 53 for queries and TCP 53 for zone transfers and large answers.

41. **Which of the following TCP/IP address constitute the loopback address?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 236 (ET: N/A)]*  
   A) 1.1.1.1  
   B) 255.255.255.255  
   C) 127.0.0.0  
   D) 127.0.0.1

   answer: D — 127.0.0.1  
   explanation: 127.0.0.1 is the standard loopback address that a host uses to reach itself.

42. **A host machine is unable to communicate with google server. Which command is the most appropriate to run at host machine to determine which intermediary device is responsible for this failure?** *[Combined Bank Maintenance Engineer 2018 compact it 225 (ET: N/A)]*  
   A) telnet 192.168.1.1  
   B) ping 192.168.1.1  
   C) tracert 192.168.1.1  
   D) ftp 192.168.1.1

   answer: C — tracert 192.168.1.1  
   explanation: tracert lists each hop along the path, so the last hop that answers shows where the failure begins.

43. **Which of the following protocols uses both TCP and UDP ports?** *[Combined Bank Maintenance Engineer 2018 compact it 225 (ET: N/A)], [Sonali Bank Limited Assistant Programmer 2016 compact it 252 (ET: N/A)]*  
   A) SMTP  
   B) Telnet  
   C) FTP  
   D) DNS

   answer: D — DNS  
   explanation: DNS is the classic service that listens on both TCP and UDP port 53.

44. **Email is a protocol of following layer-** *[Combined Bank Maintenance Engineer 2018 compact it 225 (ET: N/A)]*  
   A) Physical layer  
   B) Data Link Layer  
   C) Application layer  
   D) TCP layer

   answer: C — Application layer  
   explanation: Email protocols such as SMTP, POP3 and IMAP are application layer protocols.

45. **Which protocol is used for secure web browsing?** *[Combined Bank Maintenance Engineer 2018 compact it 225 (ET: N/A)]*  
   A) WWW  
   B) RSA  
   C) ftp  
   D) https

   answer: D — https  
   explanation: HTTPS encrypts web traffic with TLS, protecting it from eavesdropping and tampering.

46. **How many layer internet protocol suites?** *[Combined Bank Maintenance Engineer 2018 compact it 226 (ET: N/A)]*  
   A) 7  
   B) 5  
   C) 3  
   D) 4

   answer: D — 4  
   explanation: The TCP/IP suite has four layers: Application, Transport, Internet and Network Access.

47. **Domain name to IP address mapping is done by-** *[Combined Bank Maintenance Engineer 2018 compact it 228 (ET: N/A)]*  
   A) Web server  
   B) Database server  
   C) DNS server  
   D) Proxy Server

   answer: C — DNS server  
   explanation: A DNS server resolves domain names to IP addresses.

48. **Which of the following TCP/IP address constitute the loopback address?** *[Sonali Bank Limited Assistant Programmer 2016 compact it 252 (ET: N/A)]*  
   A) 1.1.1.1  
   B) 255.255.255.0  
   C) 127.0.0.0  
   D) 127.0.0.1

   answer: D — 127.0.0.1  
   explanation: 127.0.0.1 is the loopback address pointing back at the local host.

49. **Email is a protocol of the following layer?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 246 (ET: N/A)]*  
   A) Physical Layer  
   B) Datalink layer  
   C) Application Layer  
   D) TCP layer

   answer: C — Application Layer  
   explanation: Email works through application layer protocols like SMTP and POP3.

50. **Which protocol is used for secured web browsing?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 247 (ET: N/A)]*  
   A) WWW  
   B) RSA  
   C) https  
   D) ftp

   answer: C — https  
   explanation: HTTPS secures browsing by running HTTP over TLS.

51. **How many layers Internet protocol suite?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 247 (ET: N/A)]*  
   A) 7  
   B) 5  
   C) 3  
   D) 4

   answer: D — 4  
   explanation: The internet protocol suite is a four-layer model: Application, Transport, Internet, Network Access.

52. **POP3(Post Office Protocol V3) is a protocol for-** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 247 (ET: N/A)]*  
   A) Email Sending  
   B) Email Receiving  
   C) Email Composing  
   D) Email Storing

   answer: B — Email Receiving  
   explanation: POP3 downloads incoming mail from the server to the user's client.

53. **What does DNS database contain?** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 259 (ET: N/A)]*  
   A) Name server Records  
   B) Hostname-to-address records  
   C) Hostname Aliases  
   D) All of these

   answer: D — All of these  
   explanation: A DNS zone holds NS records, A records mapping hostnames to addresses, and CNAME alias records.

54. **Which of the following ports would be commonly used for FTP traffic?** *[Pubali Bank Limited Officer (IT) 2012 compact it 263 (ET: N/A)]*  
   a. 23  
   b. 22  
   c. 21  
   d. 25

   answer: c — 21  
   explanation: FTP's control connection uses TCP port 21.

55. **Which of the following is a commonly used protocol for VoIP network communication?** *[Pubali Bank Limited Officer (IT) 2012 compact it 264 (ET: N/A)]*  
   a. SNMP  
   b. SSH  
   c. DNS  
   d. RTP

   answer: d — RTP  
   explanation: RTP carries the actual voice and video stream in VoIP, usually over UDP with SIP handling call setup.

56. **A reserved set of IP addresses in a DHCP scope is commonly assigned to which of the following network devices?** *[Pubali Bank Limited Officer (IT) 2012 compact it 265 (ET: N/A)]*  
   a. Server  
   b. Workstation  
   c. Hub  
   d. Laptop

   answer: a — Server  
   explanation: Servers, printers and other fixed infrastructure get reserved DHCP addresses so their IP never changes.

57. **What is SMTP?** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 271 (ET: N/A)]*  
   a. Simple Mail Transport protocol  
   b. Simple Mailer Transport protocol  
   c. Single Mail Transfer Protocol  
   d. None of These

   answer: a — Simple Mail Transport protocol  
   explanation: SMTP is properly "Simple Mail Transfer Protocol"; option (a) is the intended choice despite writing "Transport".

58. **VOID stands for ________** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 271 (ET: N/A)]*  
   a. Voice Over Internet Protocol  
   b. Voice Over Instant Protocol  
   c. Variable Optical Internet Protocol  
   d. None of these

   answer: a — Voice Over Internet Protocol  
   explanation: VoIP carries voice calls as digital packets across an IP network instead of the traditional phone circuit.

59. **Which server is used to map ip address dynamically while connecting to the internet?** *[BPSC AP/AME 29-10-2026]*  
    ক) DNS  
    খ) Proxy  
    গ) DHCP  
    ঘ) All of the above

    answer: গ — DHCP  
    explanation: `DHCP` (Dynamic Host Configuration Protocol) সার্ভার নেটওয়ার্কে যুক্ত ডিভাইসগুলোকে স্বয়ংক্রিয়ভাবে ও ডায়নামিকভাবে IP address বরাদ্দ (assign/map) করে।

60. **Which protocol is primarily used to browse websites?** *[BPSC AP/AME 29-10-2026]*  
    ক) FTP  
    খ) HTTP  
    গ) SMTP  
    ঘ) POP3

    answer: খ — HTTP  
    explanation: ওয়েবসাইট ব্রাউজ করার জন্য প্রাথমিক প্রোটোকল হিসেবে `HTTP` (Hypertext Transfer Protocol) বা এর নিরাপদ সংস্করণ HTTPS ব্যবহৃত হয়। FTP ফাইল ট্রান্সফার এবং SMTP/POP3 ইমেইলের জন্য ব্যবহৃত হয়।

61. **What is the default port number of HTTPS?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) 22  
   B) 80  
   C) 443  
   D) 25

   answer: C — 443  
   explanation: HTTPS commonly uses TCP port 443.

62. **Which protocol automatically assigns IP addresses to network devices?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) DNS  
   B) DHCP  
   C) SMTP  
   D) FTP

   answer: B — DHCP  
   explanation: DHCP automatically provides IP configuration such as IP address, subnet mask, gateway, and DNS server.

63. **Which protocol translates domain names into IP addresses?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) FTP  
   B) DNS  
   C) SNMP  
   D) SSH

   answer: B — DNS  
   explanation: DNS resolves names such as example.com to IP addresses.

64. **Which protocol is commonly used to securely access and manage a remote Linux server?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) Telnet  
   B) FTP  
   C) SSH  
   D) HTTP

   answer: C — SSH  
   explanation: SSH provides encrypted remote command-line access; its default TCP port is 22.

65. **Which protocol is used to retrieve email from a mail server?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) SMTP  
   B) POP3  
   C) ARP  
   D) DHCP

   answer: B — POP3  
   explanation: POP3 retrieves email from a mail server. IMAP is another retrieval protocol; SMTP is used to send email.

66. **Which port is used by DNS by default?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) 25  
   B) 80  
   C) 53  
   D) 110

   answer: C — 53  
   explanation: DNS normally uses port 53 over UDP and TCP.

67. **Which protocol is commonly used to synchronize network device clocks?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) SMTP  
   B) LDAP  
   C) NTP  
   D) TFTP

   answer: C — NTP  
   explanation: Network Time Protocol synchronizes clocks across networked devices.

68. **Which protocol provides directory access and is commonly used with centralized authentication services?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) DHCP  
   B) DNS  
   C) LDAP  
   D) SMTP

   answer: C — LDAP  
   explanation: LDAP accesses and manages directory information. Active Directory commonly supports LDAP; authentication may also use Kerberos or other mechanisms.

## Network Devices & Configuration (39)

1. **Which command loads a new version of the Cisco IOS into a router** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 compact it 24 (ET: BIBM)]*  
   a) copy flash ftp  
   b) copy ftp flash  
   c) copy flash tftp  
   d) copy tftp flash

   answer: d — copy tftp flash  
   explanation: The syntax is copy <source> <destination>, so a new IOS image is pulled from the TFTP server into the router's flash.

2. **Which device converts digital to analog signal?** *[BREB Assistant Programmer 2023 compact it 31 (ET: N/A)]*  
   (a) Router  
   (b) Switch  
   (c) Modem  
   (d) Hub

   answer: c — Modem  
   explanation: A modem modulates digital data onto an analog carrier and demodulates it back at the far end.

3. **নিচের কোনটি নেটওয়ার্ক ডিভাইস নয়? **Ans: Wi-Fi**** *[EGCB Assistant Engineer (ICT) 2022 compact it 72 (ET: BUET)]*

   answer: Wi-Fi  
   explanation: Wi-Fi is a wireless networking technology or standard, not a physical network device like a router, switch or hub.

4. **NIC Stands for–** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 126 (ET: N/A)]*  
   a) Network Interface Card  
   b) Network Interface Circuit  
   c) Network Internal Card  
   d) Network Input Card

   answer: a — Network Interface Card  
   explanation: The NIC is the adapter that connects a computer to the network and holds its MAC address.

5. **Which of the following is a device that is used to connect a number of LANs?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 127 (ET: N/A)]*  
   a) Bridge  
   b) Switch  
   c) Router  
   d) Repeater

   answer: c — Router  
   explanation: A router joins separate networks and forwards packets between them using IP addresses.

6. **A proxy server is used as the computer–** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 128 (ET: N/A)]*  
   a) With external access  
   b) Acting as a backup  
   c) Performing file handling  
   d) Accessing user permissions

   answer: a — With external access  
   explanation: A proxy sits between the internal network and the internet, making outside requests on behalf of internal clients and caching the replies.

7. **An Ethernet LAN using the OSPF protocol with five attached routers can be called a _______ network.** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 105 (ET: N/A)]*  
   (a) Point-to-point  
   (b) Stub  
   (c) Transient  
   (d) Virtual

   answer: c — Transient  
   explanation: In OSPF a network with several routers attached is a transient link, since traffic can pass through it; a stub has only one router.

8. **A single switch port is considered as-** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 106 (ET: N/A)]*  
   (a) A separate unicast domain  
   (b) A separate broadcast domain  
   (c) A separate multicast domain  
   (d) A separate collision domain

   answer: d — A separate collision domain  
   explanation: Each switch port is its own collision domain, but all ports in a VLAN still share one broadcast domain.

9. **Which of the following statements is FALSE regarding a bridge?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 77 (ET: N/A)]*  
   a. Bridge is a layer 3 device  
   b. Bridge reduces collision domain  
   c. Bridge is used to connect two or more LAN segments  
   d. Bridge reduces broadcast domain

   answer: a — Bridge is a layer 3 device  
   explanation: A bridge works at layer 2 using MAC addresses; it also does not reduce the broadcast domain, so statement (d) is wrong as well.

10. **Which of the following devices takes data sent from one network device and forward it to the destination node based on MAC address?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 77 (ET: N/A)]*  
   a. Hub  
   b. Modem  
   c. Switch  
   d. Gateway

   answer: c — Switch  
   explanation: A switch reads the destination MAC address and forwards the frame only to the port where that device sits.

11. **Which layer 1 devices can be used to enlarge the area covered by a single LAN segment?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 81 (ET: N/A)]*  
   a. Switch only  
   b. RF45 connector only  
   c. Switch and Hub  
   d. Hub and Repeater

   answer: d — Hub and Repeater  
   explanation: Hubs and repeaters work at layer 1, regenerating the signal to extend the reach of one LAN segment.

12. **Using Loopbacks (plug) which task can be done from the given list?** *[Sonali, Janata and RAKUB AE (IT)/ AHME/ AME 2020 compact it 176 (ET: N/A)]*  
   a) measuring voltage  
   b) Test serial and parallel port  
   c) Check series connectivity  
   d) Check resistivity

   answer: b — Test serial and parallel port  
   explanation: A loopback plug feeds a port's output back to its own input to check that the port sends and receives correctly.

**Which one is the output of the above program?** *[Sonali, Janata and RAKUB AE (IT)/ AHME/ AME 2020 compact it 176 (ET: N/A)]*  
   ```c
   #include<stdio.h>
   struct Testnode {
   char x,yxz;
   }
   int main() {
   struct Testnode node1 = {'1','2','c+3'};
   struct Testnode node2 = &node1;
   printf("%c,%c",*((char*)node2+1),*((char*)node2+2));
   return 0;
   }
   ```
   a) 0, f  
   b) 0, c+3  
   c) ‘0’, ‘c+6’  
   d) ‘0’, ‘f’

   answer: a — 0, f  
   explanation: The embedded C program prints the characters at offset 1 and 2 of the struct. The value 'c'+3 is 99+3 = 102, which is the ASCII code for 'f'.

13. **The BNC connector is a miniature quick connect/disconnect connector that is used for ________ cable.** *[Sonali, Janata and RAKUB AE (IT)/ AHME/ AME 2020 compact it 178 (ET: N/A)]*  
   a) Ribbon Electric  
   b) Shielded/Twisted Pair  
   c) Coaxial  
   d) Fibre Optics

   answer: c — Coaxial  
   explanation: BNC is the bayonet twist-lock connector used on thin coaxial Ethernet and video cable.

14. **Which information is wrong for Switch?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 165 (ET: N/A)]*  
   a) Stores MAC address table  
   b) Operates of Data Link Layer  
   c) Forward the packet to intendent computer  
   d) Has no memory

   answer: d — Has no memory  
   explanation: A switch does have memory — it stores the MAC address table and buffers frames — so this statement is wrong.

15. **Which of the following statements about connecting device between LANs is accurate?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 184 (ET: N/A)]*  
   a) Gateway converts the protocols of the first to third layers of the OSI basic reference model  
   b) Bridge relays frames based on IP address  
   c) Repeater extends transmission distance by amplifying the signal between segments of the same type  
   d) Router relays frames based on MAC address

   answer: c — Repeater extends transmission distance by amplifying the signal between segments of the same type  
   explanation: A repeater is a layer-1 amplifier; bridges relay on MAC not IP, routers relay on IP not MAC, and a gateway converts all layers.

16. **A system connects a server, two clients and a printer via LAN as shown in the figure below. This system provides access to the data stored in the server from the printer based on the commands issued by a client. If the availability of the server, each of the client and the printer is a, b and c, respectively, what is the availability of the system?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 185 (ET: N/A)]*  
   entire system? Note that only one of the two clients need to be in operation and the availability of the LAN is 1.
   ```
   +--------+
   | Server |
   +---+----+
   |
   +-------+-------+
   |               |
   +--+-----+   +-----+--+       +---------+
   | Client |   | Client |       | Printer |
   +--------+   +--------+       +----+----+
   ```
   a) abc  
   b) ab^2c  
   c) a(1-b)^2c  
   d) a(1-(1-b)^2)c

   answer: d — a(1-(1-b)^2)c  
   explanation: The server and printer must both work (a × c) and at least one of the two clients must work, whose probability is 1-(1-b)².

17. **How many pairs of stations can simultaneously communicate on Ethernet LAN?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 206 (ET: AUST)], [Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 250 (ET: N/A)]*  
   A) 1  
   B) 2  
   C) 3  
   D) Multiple

   answer: A — 1  
   explanation: Classic Ethernet is a shared medium with CSMA/CD, so only one pair may transmit at a time; two at once is a collision.

18. **Device which converts digital signals into sound and sound from telephone handset into digital signals is classified as-** *[Probashi Kallyan Bank Programmer: 2019 compact it 211 (ET: AUST)]*  
   A) digital coupler  
   B) analogue coupler  
   C) acoustic coupler  
   D) terminal coupler

   answer: C — acoustic coupler  
   explanation: An acoustic coupler turns digital signals into sound for a telephone handset and converts the returning sound back to digital.

19. **A device that allows one of several analog or digital input signals which are to be selected and transmits input that is selected into a single medium is called-** *[Probashi Kallyan Bank Programmer: 2019 compact it 213 (ET: AUST)]*  
   A) signal changer  
   B) multiplexer  
   C) de-multiplexer  
   D) digital transmitter

   answer: B — multiplexer  
   explanation: A multiplexer selects one of several inputs and passes it onto a single shared output line.

20. **Any hardware or software which is used to connect two devices by enabling them to communicate is classified as-** *[Probashi Kallyan Bank Programmer: 2019 compact it 213 (ET: AUST)]*  
   A) analogue modem  
   B) digital modem  
   C) analogue interface  
   D) interface

   answer: D — interface  
   explanation: An interface is the hardware or software boundary that lets two devices exchange information.

21. **What device separates a single network into two segments but lets the two segments appear as one to higher protocols?** *[BREB Assistant Junior Engineer (IT) 2019 compact it 219 (ET: N/A)]*  
   A) Switch  
   B) Bridge  
   C) Gateway  
   D) Router

   answer: B — Bridge  
   explanation: A bridge splits a LAN into two collision domains but keeps it as one logical network to the layers above.

22. **কোন device টি Broadcast traffic আটকাতে পারে?** *[BPSC Assistant Network Engineer 2019 compact it 195 (ET: N/A)]*  
   A) Hub  
   B) Router  
   C) Switch  
   D) RJ45

   answer: B — Router  
   explanation: Routers do not forward broadcasts, so each router interface bounds a broadcast domain.

23. **সাধারণত Star topology LAN এর central controller কে কি বলা হয়?** *[BPSC Assistant Network Engineer 2019 compact it 198 (ET: N/A)]*  
   A) Node  
   B) Hub  
   C) Router  
   D) Modem

   answer: B — Hub  
   explanation: In a star topology every node connects to a central hub (or switch) that relays the traffic.

24. **Bridge is a ________ device.** *[BPSC Assistant Maintenance Engineer 2019 compact it 190 (ET: N/A)]*  
   (a) Layer-2  
   (b) Layer-3  
   (c) Layer-1  
   (d) Layer-2 and Layer-3

   answer: a — Layer-2  
   explanation: A bridge forwards frames using MAC addresses, which is the data link layer.

25. **Server machine is connected to—** *[Bangladesh Bank Assistant Programmer 2016 compact it 245 (ET: N/A)]*  
   A) Network  
   B) Client  
   C) supercomputer  
   D) Host

   answer: B — Client  
   explanation: In the client-server model the server exists to answer requests from its clients over the network. 

26. **Which of the following devices can be used to break-up a broadcast domain?** *[Pubali Bank Limited Officer (IT) 2012 compact it 262 (ET: N/A)]*  
   a. Unmanaged switch  
   b. Router  
   c. DHCP Server  
   d. Bridge

   answer: b — Router  
   explanation: A router does not pass broadcasts, so it separates one broadcast domain from another.

27. **A media converter is also known as a-** *[Pubali Bank Limited Officer (IT) 2012 compact it 262 (ET: N/A)]*  
   a. transceiver  
   b. hub  
   c. modem  
   d. repeater

   answer: a — transceiver  
   explanation: A media converter transmits and receives on both media types (for example copper to fibre), which makes it a transceiver.

28. **Which of the following commands can be used to find the MAC address of a connecting router?** *[Pubali Bank Limited Officer (IT) 2012 compact it 263 (ET: N/A)]*  
   a. arp  
   b. tracer oute  
   c. ping  
   d. ping sweep

   answer: a — arp  
   explanation: arp -a lists the IP-to-MAC mappings the host has learned, including the router's.

29. **An administrator is troubleshooting network connectivity and would like to view the path that packets are taking from workstation A to server: 1. Which of the following command line tools is MOST appropriate to use?** *[Pubali Bank Limited Officer (IT) 2012 compact it 263 (ET: N/A)]*  
   a. nslookup  
   b. route  
   c. traceroute  
   d. ping

   answer: c — traceroute  
   explanation: traceroute sends packets with increasing TTL so each router along the path reports itself.

30. **Which of the following commands would MOST likely be used to list the status of all established TCP connections on port 80?** *[Pubali Bank Limited Officer (IT) 2012 compact it 264 (ET: N/A)]*  
   a. netstat-p tcp  
   b. netstat-aupn  
   c. netstat-1  
   d. netstat-p top

   answer: a — netstat-p tcp  
   explanation: netstat -p tcp restricts the output to TCP connections, which can then be filtered for port 80.

31. **A new LAN switch is installed with on fiber ports. Which of the following would a technician need on the new switch to allow compatibility to the existing fiber network?** *[Pubali Bank Limited Officer (IT) 2012 compact it 265 (ET: N/A)]*  
   a. Router  
   b. Repeater  
   c. Media converter  
   d. Hub

   answer: c — Media converter  
   explanation: A media converter bridges the new switch's port type to the existing fibre, letting the two connect.

32. **The task of replacing hubs with switches reduces retransmissions by increasing which of the following?** *[Pubali Bank Limited Officer (IT) 2012 compact it 266 (ET: N/A)]*  
   a. Frequency domains  
   b. Broadcast domains  
   c. Domain kiting  
   d. Collision domains

   answer: d — Collision domains  
   explanation: Every switch port is its own collision domain, so more domains means fewer collisions and fewer retransmissions.

33. **Which of the following network components would be used to create VLANs?** *[Pubali Bank Limited Officer (IT) 2012 compact it 267 (ET: N/A)]*  
   a. Routers  
   b. Gateways  
   c. Switches  
   d. Bridges

   answer: c — Switches  
   explanation: VLANs are created on managed switches, which tag ports into separate logical broadcast domains.

34. **Which of the following cables is used to connect multiple layer 2 switches?** *[Pubali Bank Limited Officer (IT) 2012 compact it 267 (ET: N/A)]*  
   a. Loopback  
   b. Crossover  
   c. Serial  
   d. Rollover

   answer: b — Crossover  
   explanation: Connecting two like devices such as two switches needs a crossover cable, unless the ports support auto-MDIX.

35. **Which of the following devices will segment a network and help cut down on network congestion?** *[Pubali Bank Limited Officer (IT) 2012 compact it 268 (ET: N/A)]*  
   a. Switch  
   b. Repeater  
   c. Gateway  
   d. Hub

   answer: a — Switch  
   explanation: A switch gives each port its own collision domain and sends frames only where they are needed, cutting congestion.

36. **Which of the following devices uses the IEEE 1394 standard?** *[Pubali Bank Limited Officer (IT) 2012 compact it 268 (ET: N/A)]*  
   a. FireWire  
   b. USB 2.0  
   c. ISCSI  
   d. Parallel

   answer: a — FireWire  
   explanation: IEEE 1394 is the standard known commercially as FireWire.

37. **Which of the following devices is used to extend the signal strength on network segment?** *[Pubali Bank Limited Officer (IT) 2012 compact it 268 (ET: N/A)]*  
   a. Repeater  
   b. NIC  
   c. Transceiver  
   d. Modem

   answer: a — Repeater  
   explanation: A repeater regenerates a weakened signal so the segment can run further.

38. **Which of the following will list the destination MAC addresses?** *[Pubali Bank Limited Officer (IT) 2012 compact it 268 (ET: N/A)]*  
   a. arp  
   b. ping  
   c. dig  
   d. nbtstat

   answer: a — arp  
   explanation: The ARP cache lists the destination MAC addresses learned for the IP addresses the host has contacted.

39. **Which device regenerates network signals to extend a transmission distance?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) Router  
   B) Firewall  
   C) Repeater  
   D) Gateway

   answer: C — Repeater  
   explanation: A repeater regenerates or retimes a signal so it can travel farther.

## Subnetting & IP Addressing (35)

1. **An IP address is given 192.168.3.0, need to 254 useable host. What is the CIDR value and subnet mask?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xxii (ET: DU)]*  
   a) 255.255.255.0  
   b) 255.255.255.128  
   c) 255.255.255.192  
   d) 255.255.254.0

   answer: a — 255.255.255.0  
   explanation: 254 usable hosts needs 8 host bits (2⁸-2 = 254), which is /24, or 255.255.255.0.

2. **What is IP class and number of sub-networks if the subnet mask is 255.224.0.0?** *[Combined Bank Assistant Programmer 09.02.2024 compact it 21 (ET: BIBM)]*  
   (A) Class A, 3  
   (B) Class A, 8  
   (C) Class B, 3  
   (D) Class B, 32

   answer: A — Class A, 3  
   explanation: The first octet 255 means a Class A default mask of /8, and 224 = 11100000 borrows 3 more bits for subnetting.

3. **What is the maximum number of IP addresses that can be assigned to be the host on a local subnet that uses the 255.255.255.224 subnet mask?** *[NPCBL Executive Trainee (Software) 2023 compact it 38 (ET: N/A)]*  
   a) 16  
   b) 32  
   b) 31  
   d) 30

   answer: d — 30  
   explanation: /27 leaves 5 host bits, giving 32 addresses, minus the network and broadcast addresses = 30 usable.

4. **How many address is there 200.10.10.10/20** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 25 (ET: BIBM)]*  
   (a) 4096  
   (b) 1024  
   (c) 2048  
   (d) 1022

   answer: a — 4096  
   explanation: /20 leaves 12 host bits, so the block holds 2¹² = 4096 addresses (4094 of them usable).

5. **Which is suitable subnet mask for 200 host?** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 26 (ET: BIBM)]*  
   (a) 255.255.0.200  
   (b) 255.255.255.0  
   (c) 255.0.0.0  
   (d) 255.255.200.0

   answer: b — 255.255.255.0  
   explanation: 200 hosts need at least 8 host bits, which /24 provides with 254 usable addresses.

6. **Which of the following cannot be used as a public IP address?** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 compact it 24 (ET: BIBM)], [Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 76 (ET: N/A)]*  
   a. 17.0.0.1  
   b. 168.172.19.34  
   c. 172.15.29.63  
   d. 192.168.13.18

   answer: d — 192.168.13.18  
   explanation: 192.168.0.0–192.168.255.255 is reserved for private use, so it is never routed on the public internet.

7. **Which one is Private IP address?** *[BREB Assistant Programmer 2023 compact it 31 (ET: N/A)]*  
   (a) 192.168.10.10  
   (b) 11.15.10.10  
   (c) 1.1.1.1  
   (d) 172.16.5.3

   answer: a — 192.168.10.10  
   explanation: 192.168.0.0/16 is a reserved private range; note 172.16.5.3 in option (d) is private too, so the option set is loose.

8. **An organization is granted a block; one address is 2.2.2.64/20. The organization needs 10 subnets. What is the subnet prefix length?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 45 (ET: N/A)]*  
   (ক) /20  
   (খ) /24  
   (গ) /23  
   (ঘ) /21

   answer: খ — /24  
   explanation: Ten subnets need 4 borrowed bits (2⁴ = 16 ≥ 10), so /20 + 4 = /24.

9. **Which of the following is a private IP address?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 45 (ET: N/A)]*  
   (ক) 12.0.0.1  
   (খ) 168.172.19.39  
   (গ) 172.15.14.36  
   (ঘ) 192.168.24.43

   answer: ঘ — 192.168.24.43  
   explanation: Only 192.168.x.x falls in a private range here — 172.15.x.x is outside the 172.16–172.31 private block.

10. **What is the network address for the IP address 178.112.13.10/8?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 126 (ET: N/A)]*  
   a) 178.0.0.0  
   b) 178.112.0.0  
   c) 255.0.0.0  
   d) 255.255.0.0

   answer: a — 178.0.0.0  
   explanation: /8 keeps only the first octet as network, so the rest is zeroed to give 178.0.0.0.

11. **Which one is the loopback address?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 131 (ET: N/A)], [Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 181 (ET: N/A)]*  
   a) 255.255.255.0  
   b) 127.0.0.1  
   c) 255.0.0.0  
   d) 127.127.127.0

   answer: b — 127.0.0.1  
   explanation: 127.0.0.1 is the loopback address a host uses to reach its own TCP/IP stack.

12. **On a class B network, how many hosts are available at each site with subnet mask of 248?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 100 (ET: N/A)]*  
   (a) 16,382  
   (b) 8,190  
   (c) 4,094  
   (d) 2,046

   answer: d — 2,046  
   explanation: A mask ending in 248 makes it /21, leaving 11 host bits, so 2¹¹ - 2 = 2046 hosts per subnet.

13. **Which of the following is not a valid IP address?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 77 (ET: N/A)]*  
   a. 3FFE::1:200:F8FF:FE75:50DF  
   b. 10.25.26.24  
   c. ABCD::100::F8FF:FE75:50DF  
   d. 13.15.17.19

   answer: c — ABCD::100::F8FF:FE75:50DF  
   explanation: The :: shorthand for a run of zeros may appear only once in an IPv6 address; this one uses it twice.

14. **Suppose you need to assign IPv4 address to two computers of your company so that the both computers belong to the subnet. 255.255.255.240. Which of the following is a valid assignment?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 81 (ET: N/A)], [Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 185 (ET: N/A)]*  
   a. 172.16.5.14 and 172.16.5.17  
   b. 172.16.5.17 and 172.16.5.29  
   c. 172.16.5.29 and 172.16.5.33  
   d. 172.16.5.33 and 172.16.5.4

   answer: b — 172.16.5.17 and 172.16.5.29  
   explanation: /28 gives a block size of 16, so 16–31 is one subnet and both .17 and .29 fall inside it.

15. **Network 10.20.30.0 was assigned to the ITGod company to connect its ISP. The administrator of ITGod would like to configure one router with commands to access the internet. Which commands could be configured on the Gateway Router to allow internet access to the center network?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 82 (ET: N/A)]*  
   A. Gateway(config)# ip route 0.0.0.0 0.0.0.0 10.20.30.2  
   B. Gateway(config)# router rip  
   C. Gateway(config)# network 10.20.30.0  
   D. Gateway(config)# ip default-network 10.20.30.0  
   a. A only  
   b. C only  
   c. A, B and D  
   d. A and D

   answer: d — A and D  
   explanation: A static default route (ip route 0.0.0.0 0.0.0.0) and ip default-network both give the router a path of last resort to the ISP.

16. **Classless Inter Domain Routing (CIDR) receives a packet with address 131.23.151.76. The routers routing table has the following entries** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 82 (ET: N/A)]*  
   | Prefix | Output Interface |  
   |---|---|  
   | 131.16.0.0/12 | 3 |  
   | 131.28.0.0/14 | 5 |  
   | 131.19.0.0/16 | 2 |  
   | 131.22.0.0/15 | 1 |  
   In which output interface the packet is forwarded to?  
   a. 1  
   b. 2  
   c. 3  
   d. 5

   answer: a — 1  
   explanation: CIDR uses the longest matching prefix: 131.23.151.76 matches both /12 and 131.22.0.0/15, and the /15 is longer, so interface 1.

17. **How many IP addresses can be assigned using IPv4 techniques?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 167 (ET: N/A)]*  
   a) 2^{32}  
   b) 2^{64}  
   c) 4^{32}  
   d) 4^{64}

   answer: a — 2^32  
   explanation: IPv4 addresses are 32 bits, giving about 4.3 billion possible addresses.

18. **Class C IP address is for ________ bit network.** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 159 (ET: N/A)]*  
   A) 24  
   B) 32  
   C) 64  
   D) 128

   answer: A — 24  
   explanation: Class C uses the first three octets — 24 bits — for the network and the last 8 for hosts.

19. **Suppose, a Class C network address is 192.168.10.0 and subnet mask is 255.255.255.192. How many valid hosts per subnet can be obtainable?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 153 (ET: DU)]*  
   a) 62  
   b) 30  
   c) 14  
   d) 6

   answer: a — 62  
   explanation: 255.255.255.192 is /26, leaving 6 host bits, so 2⁶ - 2 = 62 usable hosts.

20. **উল্লেখিত কোনটি Private IP address?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 188 (ET: N/A)], [BPSC Assistant Network Engineer 2019 compact it 197 (ET: N/A)]*  
   A) 192.169.10.10  
   B) 11.5.10.10  
   C) 1.1.1.1  
   D) 172.16.5.3

   answer: D — 172.16.5.3  
   explanation: 172.16.0.0–172.31.255.255 is private; note 192.169.10.10 is public because the private block is 192.168, not 192.169.

21. **Which of the following TCP/IP addresses constitute the loopback address?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 208 (ET: AUST)]*  
   A) 1.1.1.1  
   B) 255.255.255.255  
   C) 127.0.0.0  
   D) 127.0.0.1

   answer: D — 127.0.0.1  
   explanation: 127.0.0.1 is the loopback address used to test the local TCP/IP stack.

22. **To divide a class C network into a maximum of 14 subnets – each capable of having up to 14 hosts, the subnet mask used should be:** *[Probashi Kallyan Bank Programmer: 2019 compact it 209 (ET: AUST)]*  
   A) 255.255.255.0  
   B) 255.255.255.192  
   C) 255.255.255.240  
   D) 255.255.255.78

   answer: C — 255.255.255.240  
   explanation: 4 borrowed bits give 16 subnets and the remaining 4 host bits give 14 usable hosts each, which matches the requirement.

23. **192.168.1.100 এই IP address টি কোন class এর অন্তর্ভুক্ত?** *[BPSC Assistant Network Engineer 2019 compact it 194 (ET: N/A)]*  
   A) Class A  
   B) Class B  
   C) Class C  
   D) Class D

   answer: C — Class C  
   explanation: A first octet from 192 to 223 is Class C, and 192 falls in that range.

24. **Which class of IP address provides a maximum of only 254 host address per network ID?** *[BPSC Assistant Maintenance Engineer 2019 compact it 192 (ET: N/A)]*  
   (a) Class A  
   (b) Class B  
   (c) Class C  
   (d) Class D

   answer: c — Class C  
   explanation: Class C leaves 8 host bits, so 2⁸ - 2 = 254 hosts per network.

25. **To divide a class C network into a maximum of 14 subnets- each capable of having up to 14 hosts. The subnet mask used should be ____** *[Combined Bank Maintenance Engineer 2018 compact it 225 (ET: N/A)]*  
   A) 255.255.255.240  
   B) 255.255.255.192  
   C) 255.255.255.78  
   D) 255.255.255.0

   answer: A — 255.255.255.240  
   explanation: /28 gives 16 subnets and 14 usable hosts in each, satisfying both limits.

26. **To divide a class C network into a maximum of 14 subnets – each capable of having up to 14 hosts, the subnet mask use should be-** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 246 (ET: N/A)]*  
   A) 255.255.255.0  
   B) 255.255.255.192  
   C) 255.255.255.78  
   D) 255.255.255.240

   answer: D — 255.255.255.240  
   explanation: Four subnet bits and four host bits produce 16 subnets of 14 hosts each.

27. **What is the maximum number of IP addresses that can be assigned to hosts on a local subnet that uses the 255.255.255.224 subnet mask?** *[Pubali Bank Limited Officer (IT) 2012 compact it 263 (ET: N/A)]*  
   a. 14  
   b. 15  
   c. 16  
   d. 30

   answer: d — 30  
   explanation: The /27 mask leaves 5 host bits, so 32 addresses of which 30 can be assigned to hosts.

28. **You need to subnet a network that has 5 subnets, each with at least 16 hosts. Which classful subnet mask you use?** *[Pubali Bank Limited Officer (IT) 2012 compact it 264 (ET: N/A)]*  
   a. 255.255.255.192  
   b. 255.255.255.248  
   c. 255.255.255.224  
   d. 255.255.255.240

   answer: c — 255.255.255.224  
   explanation: /27 gives 8 subnets (≥5) and 30 usable hosts each (≥16), so it meets both requirements.

29. **The network address of 172.16.0.0/19 provides how many subnets and hosts?** *[Pubali Bank Limited Officer (IT) 2012 compact it 264 (ET: N/A)]*  
   a. 7 subnets, 30 hosts each  
   b. 8 subnets, 8190 hosts each  
   c. 8 subnets, 2046 hosts each  
   d. 7 subnets, 2046 hosts each

   answer: b — 8 subnets, 8190 hosts each  
   explanation: /19 borrows 3 bits from the Class B /16 giving 8 subnets, and the 13 remaining host bits give 2¹³ - 2 = 8190 hosts.

30. **What is the subnetwork number of a host with an IP address of 172.16.66.0/21?** *[Pubali Bank Limited Officer (IT) 2012 compact it 264 (ET: N/A)]*  
   a. 172.16.36.0  
   b. 172.16.48.0  
   c. 172.16.64.0  
   d. 172.16.0.0

   answer: c — 172.16.64.0  
   explanation: /21 makes the third-octet block size 8, and 66 falls in the block starting at 64.

31. **Which of the following classes is the address 208.177.23.1?** *[Pubali Bank Limited Officer (IT) 2012 compact it 265 (ET: N/A)]*  
   a. Class A  
   b. Class B  
   c. Class C  
   d. Class D

   answer: c — Class C  
   explanation: A first octet between 192 and 223 is Class C, and 208 is in that range.

32. **Two networks in different offices have been using DHCP set up for 192.168.00/24. After consolidating the offices networks, they have run out of IP Addresses. Which of the following is the MOST cost effect solution?** *[Pubali Bank Limited Officer (IT) 2012 compact it 265 (ET: N/A)]*  
   a. Request another class C IP scope from the ISP  
   b. Switch to static IP addressing  
   c. Change the subnet mask to 255.255.254.0  
   d. Add a router to connect both networks

   answer: c — Change the subnet mask to 255.255.254.0  
   explanation: Widening the mask to /23 doubles the address pool to 510 usable hosts without buying anything or adding hardware.

33. **Which of the following subnet masks identifies 192.168.7.1 and 192.168.8.1 as being on the same subnet?** *[Pubali Bank Limited Officer (IT) 2012 compact it 266 (ET: N/A)]*  
   a. 255.255.240.0  
   b. 255.255.255.128  
   c. 255.255.255.0  
   d. 255.255.255.240

   answer: a — 255.255.240.0  
   explanation: /20 makes the third-octet block size 16, so both 192.168.7.1 and 192.168.8.1 sit in the 192.168.0.0 block.

34. **How many usable host addresses are available in a conventional IPv4 /27 subnet?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) 14  
   B) 30  
   C) 32  
   D) 62

   answer: B — 30  
   explanation: A /27 has 32 total addresses; subtract network and broadcast addresses: 32 − 2 = 30.

35. **Which IPv4 address belongs to a private IP address range?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) 8.8.8.8  
   B) 172.20.10.5  
   C) 203.0.113.10  
   D) 1.1.1.1

   answer: B — 172.20.10.5  
   explanation: The private IPv4 ranges are 10.0.0.0/8, 172.16.0.0/12, and 192.168.0.0/16.

## Wireless & Mobile Communication (23)

1. **Bluetooth is a type of radio wave information transmission system that is good for about-** *[Combined Bank Officer (IT) 04.10.2024 compact it 17 (ET: BIBM)]*  
   (a) 30 feet  
   (b) 30 yards  
   (c) 30 miles  
   (d) 300 miles

   answer: a — 30 feet  
   explanation: Class 2 Bluetooth, used in phones and headsets, reaches about 10 metres, roughly 30 feet.

2. **LTE এর পূর্ণ নাম কি?** *[BTRC Assistant Director (Technical) 2022 compact it 64 (ET: MIST)]*  
   উত্তর: Long Term Evolution

   answer: Long Term Evolution  
   explanation: LTE is the 4G mobile broadband standard that followed 3G/UMTS.

3. **নিচের networking technology গুলোর মধ্যে কোনটি সাধারণত সবচেয়ে কম দূরত্বে (বা সবচেয়ে কাছাকাছি) তথ্য প্রেরণের জন্য ব্যবহৃত হয়?** *[BTCL Junior Assistant Manager (JAM) 2022 compact it 61 (ET: BUET)]*  
   a) Wimax  
   b) GSM  
   c) WiFi  
   d) Bluetooth

   answer: d — Bluetooth  
   explanation: Bluetooth is a personal area network technology covering about 10 metres, far less than Wi-Fi, GSM or WiMAX.

4. **VSAT বলতে বুঝায়?** *[BDCCL Assistant Manager (Transmission) 2022 compact it 71 (ET: N/A)], [BDCCL Assistant Manager (Transmission) 2022 compact it 35 (ET: BUET)]*  
   (ক) Virtual Small Aperture Satellite  
   (খ) Very Small Aperture Terminal  
   (গ) Very Small Application Terminal  
   (ঘ) Vertical Satellite  
   **Ans: খ**

   answer: খ — Very Small Aperture Terminal  
   explanation: A VSAT is a small dish earth station used for two-way satellite data links.

5. **Which one of the following is false with respect to 4G and 5G cellular network?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 100 (ET: N/A)]*  
   (a) 5G supports faster bandwidth compared to 4G.  
   (b) Latency in 4G networks is much higher than 5G network.  
   (c) 4G uses a narrow slice of the available spectrum from 600 MHz to 2.5 GHz  
   (d) There will be data session handoff feature in 5G network which is not available in 4G network

   answer: d — There will be data session handoff feature in 5G network which is not available in 4G network  
   explanation: Handoff between cells already exists in 4G, so claiming it is new in 5G is false; the other three statements are correct.

6. **What is the maximum data rate in IEEE 802.11n?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 105 (ET: N/A)]*  
   (a) 300 Mbps  
   (b) 600 Mbps  
   (c) 1 Gbps  
   (d) 832 Mbps

   answer: b — 600 Mbps  
   explanation: 802.11n reaches 600 Mbps using four MIMO streams on 40 MHz channels.

7. **An Access point operates in which layer of OSI model?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 107 (ET: N/A)]*  
   (a) Data link Layer  
   (b) Presentation layer  
   (c) Physical layer  
   (d) Transport layer

   answer: a — Data link Layer  
   explanation: An access point bridges wireless and wired frames using MAC addresses, so it works at layer 2 (with a layer 1 radio).

8. **বিশ্ব টেলিকমিউনিকেশন দিবস কবে পালিত হয়?** *[BTRC Sub-Assistant Director (Tech.) 2021 compact it 148 (ET: IBA)]*  
   A. 7 May  
   B. 14 May  
   C. 17 May  
   D. 21 May

   answer: C — 17 May  
   explanation: World Telecommunication and Information Society Day is observed on 17 May, marking the founding of the ITU in 1865.

9. **GPRS এর পূর্ণরূপ কি?** *[BREB Assistant General Manager (O&M/E&C) 2021 compact it 135 (ET: N/A)]*  
   a) General Packet Ratio Server  
   b) General Purpose Reduction Service  
   c) General Packet Radio Service  
   d) General Purpose Radio Server

   answer: c — General Packet Radio Service  
   explanation: GPRS added packet-switched data to GSM networks, often called 2.5G.

10. **কোনটা ওয়্যারলেস নেটওয়ার্ক হটস্পট?** *[BREB Assistant General Manager (O&M/E&C) 2021 compact it 135 (ET: N/A)]*  
   a) Wi-Fi Hotspot  
   b) Ethernet Hotspot  
   c) Fiber Hotspot  
   d) None

   answer: a — Wi-Fi Hotspot  
   explanation: A hotspot is a public place where a Wi-Fi access point gives wireless internet.

11. **Bluetooth কোন ধরনের device?** *[BREB Assistant General Manager (O&M/E&C) 2021 compact it 135 (ET: N/A)]*  
   a) WAN  
   b) PAN  
   c) LAN  
   d) MAN

   answer: b — PAN  
   explanation: Bluetooth covers only a few metres around a person, which is a Personal Area Network.

12. **Wi-fi কোন ধরনের নেটওয়ার্ক?** *[BREB Assistant General Manager (O&M/E&C) 2021 compact it 135 (ET: N/A)]*  
   a) Wifi LAN  
   b) Wireless PAN  
   c) Wifi MAN  
   d) Wifi WAN

   answer: a — Wifi LAN  
   explanation: Wi-Fi covers a home, office or campus, so it forms a wireless LAN.

13. **Wi-Fi for?** *[BREB Assistant General Manager (O&M/E&C) 2021 compact it 136 (ET: N/A)]*  
   a) Wireless MAN  
   b) Wireless PAN  
   c) Wireless LAN  
   d) all of these

   answer: c — Wireless LAN  
   explanation: Wi-Fi is the IEEE 802.11 wireless local area network technology.

14. **Group sms is ________** *[BREB Assistant General Manager (O&M/E&C) 2021 compact it 136 (ET: N/A)]*  
   a) Unicast  
   b) Multicast  
   c) Telecast  
   d) Broadcast

   answer: b — Multicast  
   explanation: A group SMS goes to one defined group of recipients, not to everyone, which is multicast.

15. **Which of the following modulation is used in data communication?** *[BREB Assistant General Manager (O&M/E&C) 2021 compact it 136 (ET: N/A)]*  
   a) Pulse Modulation  
   b) Amplitude Modulation  
   c) Phase Modulation  
   d) Frequency Modulation

   answer: c — Phase Modulation  
   explanation: Modems carry digital data mainly with phase shift keying and QAM; amplitude and frequency shift keying are also used, so the option set is loose. 

16. **What is the current popular technology for Maintaining smooth Wi-Fi performance and throughput for gaming, video streaming, and smart home devices?** *[Sonali, Janata and RAKUB AE (IT)/ AHME/ AME 2020 compact it 178 (ET: N/A)]*  
   a) Wi-Fi Star Network Systems  
   b) Wi-Fi Bus Network Systems  
   c) Wi-Fi Mesh Network Systems  
   d) Wi-Fi Ring Network Systems

   answer: c — Wi-Fi Mesh Network Systems  
   explanation: Mesh systems use several nodes that cooperate to cover the whole home evenly, keeping throughput steady as devices move.

17. **When an ongoing call or data session can communicate with two base stations at the same time, the phenomenon is known as-** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 149 (ET: DU)]*  
   a) Soft Roaming  
   b) Hard Roaming  
   c) Soft Handoff  
   d) Hard Handoff

   answer: c — Soft Handoff  
   explanation: In a soft handoff the phone keeps links to both the old and new base station during the switch, so the call is never dropped.

18. **LTE means -** *[BPSC Assistant Maintenance Engineer 2019 compact it 190 (ET: N/A)]*  
   (a) Long Term Evaluation  
   (b) Long Time Evaluation  
   (c) Long Term Evolution  
   (d) Long Terminal Evolution

   answer: c — Long Term Evolution  
   explanation: LTE is the 4G standard developed by 3GPP.

19. **What is hotspot?** *[BREB Assistant General Manager (IT) 2016 compact it 255 (ET: N/A)]*  
   A) Special Security System  
   B) Cable connected internet system  
   C) Wireless internet system  
   D) A program

   answer: C — Wireless internet system  
   explanation: A hotspot is a location offering internet access over a Wi-Fi access point.

20. **A frequency range 1\text{ GHz to }30\text{ GHz} is referred to as ________.** *[Bangladesh Bank Assistant Maintenance Engineer 2013 compact it 262 (ET: N/A)]*  
   a. Medium wave  
   b. Micro wave  
   c. Long wave  
   d. None

   answer: b — Micro wave  
   explanation: The microwave band runs roughly from 1 GHz to 30 GHz (and beyond to 300 GHz).

21. **Which of the following wireless networks is configured without an access point?** *[Pubali Bank Limited Officer (IT) 2012 compact it 267 (ET: N/A)]*  
   a. Ad-hoc  
   b. Multiport repeating  
   c. Local  
   d. Extended

   answer: a — Ad-hoc  
   explanation: In ad-hoc mode the wireless clients talk to each other directly, with no access point in the middle.

22. **A small office home office (SOHO) wireless user reports their new laptop is 802.11h and 802.11g capable but with not wirelessly connect faster than 11mbps. Which of the following is the cause of the problem?** *[Pubali Bank Limited Officer (IT) 2012 compact it 268 (ET: N/A)]*  
   a. The laptop wireless card is running on a different frequency  
   b. The wireless router needs a firmware update  
   c. The wireless router is 802.11b only  
   d. The Wireless router is defective

   answer: c — The wireless router is 802.11b only  
   explanation: 11 Mbps is the maximum of 802.11b, so the router is the bottleneck even though the laptop supports faster standards.

23. **What medium is used to communicate by mobile phones?** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 271 (ET: N/A)]*  
   a. Optical device  
   b. Laser device  
   c. LED source  
   d. Radio waves

   answer: d — Radio waves  
   explanation: Mobile phones exchange data with the base station over radio frequency electromagnetic waves.

## OSI & TCP-IP Model (17)

1. **Which of the following pairs is an example of transport layer protocols of the OSI model?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 43 (ET: N/A)]*  
   (ক) IP, ICMP  
   (খ) ARP, IP  
   (গ) TCP, IP  
   (ঘ) UDP, TCP

   answer: ঘ — UDP, TCP  
   explanation: TCP and UDP are the transport layer protocols; IP, ICMP and ARP work at the network layer and below.

2. **TCP দিয়ে কোনটি বোঝানো হয়?** *[BCIC Assistant Programmer 2022 compact it 61 (ET: BUET)]*  
   (ক) প্রোগ্রাম  
   (খ) প্রোটোকল  
   (গ) প্রোগ্রামিং  
   (ঘ) ফ্লোচার্ট

   answer: খ — প্রোটোকল  
   explanation: TCP (Transmission Control Protocol) is a communication protocol, not a program or a language.

3. **Major function of a transport layer in the OSI model is to perform** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 105 (ET: N/A)]*  
   (a) Peer to peer message encryption  
   (b) Node to node message delivery  
   (c) Transparent transfer of data between end users  
   (d) None of the above

   answer: c — Transparent transfer of data between end users  
   explanation: The transport layer gives end-to-end delivery between processes, hiding segmentation, error recovery and flow control from the application.

4. **In the diagram shown below. L1 is an Ethernet LAN and L2 is a Token-Ring LAN. An IP packet originates from sender S and traverses to R, as shown. The link within each ISP, and across two ISPs, are all point to point optical links. The initial value of TTL is 32. The maximum possible value of TTL field when R receives the datagram is-** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 76 (ET: N/A)]*  
   a. 25  
   b. 24  
   c. 26  
   d. 28

   answer: c — 26  
   explanation: TTL drops by one at each router on the path; with the maximum possible routing the datagram passes 6 routers, leaving 32 - 6 = 26.

5. **Assume that Source S and Destination D are connected through an intermediate router R. How many times a packet has to visit the network layer and data link layer during a transmission from S to D?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 79 (ET: N/A)]*  
   a. Network layer -4 times, Data link layer -4 times  
   b. Network layer -4 times, Data link layer -6 times  
   c. Network layer -2 times, Data link layer -4 times  
   d. Network layer -3 times, Data link layer -4 times

   answer: d — Network layer -3 times, Data link layer -4 times  
   explanation: The packet reaches the network layer at S, R and D (3), but crosses a data link on each of the two hops, so the data link layer is used twice per hop at the ends and once each way at R — 4 in total.

6. **Open System Interconnection (OSI) model has ________ layer.** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 160 (ET: N/A)]*  
   A) 6  
   B) 5  
   C) 9  
   D) 7

   answer: D — 7  
   explanation: OSI has seven layers: physical, data link, network, transport, session, presentation and application.

7. **________ Provides a connection oriented reliable service for sending message.** *[Probashi Kallyan Bank Programmer: 2019 compact it 211 (ET: AUST)]*  
   A) TCP  
   B) IP  
   C) UDP  
   D) None of these

   answer: A — TCP  
   explanation: TCP sets up a connection with a handshake and guarantees ordered, error-checked delivery; UDP does neither.

8. **Which layer of OSI determines the interface of the system with the user?** *[BREB Assistant Junior Engineer (IT) 2019 compact it 218 (ET: N/A)]*  
   A) Network  
   B) Application  
   C) Data-link  
   D) Session

   answer: B — Application  
   explanation: The application layer is the topmost layer and is where user programs interact with the network.

9. **Congestion Control কোন layer-এ করা হয়?** *[BPSC Assistant Network Engineer 2019 compact it 196 (ET: N/A)]*  
   A) Physical  
   B) Data link  
   C) Network  
   D) Transport

   answer: C — Network  
   explanation: Congestion control belongs to the network layer, which decides how much traffic the subnet can carry (TCP adds its own control at transport).

10. **Which is not work of Data link layer?** *[Bangladesh Bank Assistant Programmer 2016 compact it 244 (ET: N/A)]*  
   A) Error control  
   B) Adding MAC address  
   C) Cabling  
   D) None

   answer: C — Cabling  
   explanation: Cabling is physical layer work; the data link layer does framing, MAC addressing and error control.

11. **In TCP/IP model, which one is not a valid layer?** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 258 (ET: N/A)]*  
   A) Application Layer  
   B) Internet Layer  
   C) Transport Layer  
   D) Protocol Layer

   answer: D — Protocol Layer  
   explanation: TCP/IP has Application, Transport, Internet and Network Access layers — there is no "Protocol Layer".

12. **The end-to-end delivery of the entire message is the responsibility of the ________ layer.** *[Bangladesh Bank Assistant Maintenance Engineer 2013 compact it 262 (ET: N/A)]*  
   a. Network  
   b. Transport  
   c. Session  
   d. Presentation

   answer: b — Transport  
   explanation: The transport layer takes responsibility for delivering the complete message from the source process to the destination process.

13. **Which of the following BEST explains the functions of OSI layer 4?** *[Pubali Bank Limited Officer (IT) 2012 compact it 265 (ET: N/A)]*  
   a. Connecting hosts on the same segment  
   b. Specifying signal timing and amplitude  
   c. Reliable delivery of packets  
   d. Routing packets across segments

   answer: c — Reliable delivery of packets  
   explanation: Layer 4 is transport, which handles segmentation, flow control, error recovery and reliable end-to-end delivery.

14. **Which of the following transport protocols should be used to avoid retransmitting lost packets?** *[Pubali Bank Limited Officer (IT) 2012 compact it 266 (ET: N/A)]*  
   a. UDP  
   b. TCP  
   c. ARP  
   d. IGMP

   answer: a — UDP  
   explanation: UDP does not acknowledge or retransmit, so lost packets are simply dropped — which suits voice and video.

15. **In Which layer basic packet filtering firewall works of OSI model?** *[Pubali Bank Limited Officer (IT) 2012 compact it 267 (ET: N/A)]*  
   a. Layer 1  
   b. Layer 3  
   c. Layer 7  
   d. Layer 4

   answer: b — Layer 3  
   explanation: A basic packet filter inspects the IP header — source and destination addresses — which is the network layer.

16. **Which of the following OSI layers handles the routing of data across segments?** *[Pubali Bank Limited Officer (IT) 2012 compact it 267 (ET: N/A)]*  
   a. Network  
   b. Transport  
   c. Session  
   d. Data Link

   answer: a — Network  
   explanation: The network layer chooses paths and forwards packets between different network segments.

17. **Which OSI layer is responsible for logical addressing and routing?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) Data Link layer  
   B) Network layer  
   C) Transport layer  
   D) Session layer

   answer: B — Network layer  
   explanation: The Network layer (Layer 3\) handles logical addressing and packet routing; IP operates at this layer.

## Data Transmission & Modes (16)

1. **Communication between a computer and a keyboard involves ______ transmission.** *[NPCBL Executive Trainee (Software) 2023 compact it 39 (ET: N/A)]*  
   a) Automatic  
   b) Half-duplex  
   c) Full-duplex  
   d) Simplex

   answer: d — Simplex  
   explanation: A keyboard only sends to the computer and never receives from it, so the data flows in one direction.

2. **The _______ is an HFC network device installed inside the distribution hub that receives data from the internet and passes them to the combiner.** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 101 (ET: N/A)]*  
   (a) CM  
   (b) CMTS  
   (c) DOCSIS  
   (d) MCNS

   answer: b — CMTS  
   explanation: The Cable Modem Termination System sits in the distribution hub, takes data from the internet and hands it to the combiner for downstream transmission.

3. **If the end office receives two bursts of analog signals with frequencies of 697 and 1477 Hz, then the number ____ has been punched.** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 103 (ET: N/A)]*  
   (a) 1  
   (b) 2  
   (c) 3  
   (d) 4

   answer: c — 3  
   explanation: In DTMF the 697 Hz row crossed with the 1477 Hz column is the key "3".

4. **_______ is a standard to allow telephones on the public telephone network to talk to computers connected to the Internet.** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 105 (ET: N/A)]*  
   (a) SIP  
   (b) H.323  
   (c) IEEE 802.3  
   (d) V.90bis

   answer: b — H.323  
   explanation: H.323 is the ITU standard that lets telephones on the PSTN carry voice calls with computers on an IP network.

5. **A sine wave is offset \frac{1}{6} cycle with respect to time 0. What is its phase in degrees and radians?** *[Sonali, Janata and RAKUB AE (IT)/ AHME/ AME 2020 compact it 178 (ET: N/A)]*  
   a) 60^{\circ} and 1.046\text{ rad}  
   b) 30^{\circ} and 0.5236\text{ rad}  
   c) 90^{\circ} and 2.046\text{ rad}  
   d) 360^{\circ} and 6.2832\text{ rad}

   answer: a — 60° and 1.046 rad  
   explanation: One sixth of a full cycle is 360/6 = 60°, and 60 × π/180 ≈ 1.046 radians.

6. **Which one is the bandwidth for a signal transmitting at 12 Mbps for QPSK (d=0)?** *[Sonali, Janata and RAKUB AE (IT)/ AHME/ AME 2020 compact it 178 (ET: N/A)]*  
   a) 2MHz  
   b) 4MHz  
   c) 6 MHz  
   d) None of the above

   answer: c — 6 MHz  
   explanation: QPSK carries 2 bits per symbol, so 12 Mbps is 6 Mbaud, and with d = 0 the bandwidth equals the baud rate, 6 MHz.

7. **Which one is not the purpose of modulation in a communication system?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 182 (ET: N/A)]*  
   a) To reduce antennas size  
   b) To saves energy to transmit information  
   c) To transmit signals from various sources  
   d) To make the system simpler and cost effective

   answer: d — To make the system simpler and cost effective  
   explanation: Modulation shrinks antennas, saves transmit energy and allows many sources to share a medium, but it makes the system more complex, not simpler.

8. **A line coding scheme of digital to digital conversion in given below. What is the name of this line coding technique?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 151 (ET: DU)]*  
   a) NRZ  
   b) RZ  
   c) Manchester  
   d) AMI

   answer: [None/Missing]
   explanation: প্রশ্নের সাথে প্রয়োজনীয় চিত্র বা ডায়াগ্রাম অনুপস্থিত থাকায় সঠিক উত্তর দেওয়া সম্ভব নয়।

9. **ইন্টারনেটে নেটওয়ার্কে Media Access করার জন্য কোন পদ্ধতি ব্যবহৃত হয়?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 188 (ET: N/A)], [BPSC Assistant Network Engineer 2019 compact it 196 (ET: N/A)]*  
   A) CSMA/CD  
   B) CSMA/CA  
   C) Demand Priority  
   D) Polling

   answer: A — CSMA/CD  
   explanation: Wired Ethernet uses Carrier Sense Multiple Access with Collision Detection: listen first, transmit, and back off if a collision is heard.

10. **Five components that make up a data communications system are message, sender, receiver, medium and-** *[Probashi Kallyan Bank Programmer: 2019 compact it 214 (ET: AUST)]*  
   A) Code  
   B) Connecting device  
   C) Protocol  
   D) All of these

   answer: C — Protocol  
   explanation: The five components are message, sender, receiver, transmission medium and protocol.

11. **The technique that is used to digitize analog signal by a codec is called-** *[BPSC Assistant Maintenance Engineer 2019 compact it 191 (ET: N/A)]*  
   (a) PCM  
   (b) Demodulation  
   (c) CDMA  
   (d) NRZ

   answer: a — PCM  
   explanation: Pulse Code Modulation samples the analog signal, quantises each sample and encodes it in binary.

12. **Which one of the following is the source of data communication?** *[BPSC Assistant Maintenance Engineer 2019 compact it 192 (ET: N/A)]*  
   (a) Modem  
   (b) Cable  
   (c) Router  
   (d) Computer

   answer: d — Computer  
   explanation: The source is the device that creates the data to be sent; modems, cables and routers only carry it.

13. **If the frequency spectrum of a signal has a bandwidth of 500Hz with the highest frequency is 600Hz. What should be the sampling rate according to the Nyquist theorem?** *[BPSC Assistant Maintenance Engineer 2019 compact it 192 (ET: N/A)]*  
   (a) 200 samples/S  
   (b) 500 samples/S  
   (c) 1000 samples/S  
   (d) 1200 samples/S

   answer: d — 1200 samples/S  
   explanation: Nyquist requires sampling at twice the highest frequency, so 2 × 600 = 1200 samples per second.

14. **The action of decoding a modulated signal is known as -** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 249 (ET: N/A)]*  
   A) Simulation  
   B) Emulation  
   C) Binary  
   D) None of the above

   answer: D — None of the above  
   explanation: Recovering the original information from a modulated carrier is called demodulation, which is not among the choices.

15. **Which of the following is a digital modulation technique?** *[Bangladesh Bank Assistant Maintenance Engineer 2013 compact it 262 (ET: N/A)]*  
   a. DM  
   b. PCM  
   c. PSK  
   d. All

   answer: c — PSK  
   explanation: Phase Shift Keying varies the carrier phase to carry digital bits; DM and PCM are techniques for digitising an analog signal, not modulation of a carrier.

16. **The three major components of a communication system are ________.** *[Bangladesh Bank Assistant Maintenance Engineer 2013 compact it 262 (ET: N/A)]*  
   a. Source, data rate and response time  
   b. Source, Link and receiver  
   c. Transmitter, link and receiver  
   d. Source, link and detector

   answer: c — Transmitter, link and receiver  
   explanation: Every communication system needs something to send, a medium to carry the signal, and something to receive.

## Physical Layer & Transmission Media (16)

1. **অপটিক্যাল ফাইবারে আলোর কোন ঘটনাটি ঘটে?** *[PGCB Assistant Engineer (CSE) 05.04.2024 compact it 2 (ET: BUET)]*  
   ক. প্রতিসরণ  
   খ. বিচ্ছুরণ  
   গ. অপবর্তন  
   ঘ. অভ্যন্তরীণ প্রতিসরণ

   answer: ঘ — অভ্যন্তরীণ প্রতিসরণ (পূর্ণ অভ্যন্তরীণ প্রতিফলন)  
   explanation: Light stays inside the fibre core because it strikes the cladding beyond the critical angle and is totally internally reflected.

2. **An optical fiber has a signal solid dielectric cylinder knowns as the core which is surrounded by a solid dielectric ______ is called?** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*  
   **Ans:** cladding

   answer: cladding  
   explanation: The cladding is the lower-refractive-index layer around the core that keeps the light trapped inside by total internal reflection.

3. **অপটিক্যাল ফাইবার আলোর কোন নীতিতে কাজ করে?** *[BPSC Instructor 31.10.2022 compact it 68 (ET: N/A)]*  
   (ক) প্রতিফলন  
   (খ) প্রতিসরন  
   (গ) অপবর্তন  
   (ঘ) পূর্ণ অভ্যন্তরীণ প্রতিফলন  
   **উত্তর: ঘ**

   answer: ঘ — পূর্ণ অভ্যন্তরীণ প্রতিফলন  
   explanation: Optical fibre works on total internal reflection at the core-cladding boundary.

4. **Which of the following communication medium requires ‘line-of-sight’?** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 54 (ET: N/A)]*  
   (ক) Micro wave  
   (খ) Fiber optic cable  
   (গ) Twisted-pair cable  
   (ঘ) Co-axial cable

   answer: ক — Micro wave  
   explanation: Terrestrial microwave travels in a straight beam, so the transmitting and receiving antennas must see each other.

5. **Submarine ক্যাবল কয়টি?** *[BDCCL; Assistant Manager (Cloud) 14/10/2022 compact it 73 (ET: N/A)]*  
   ক) ২  
   খ) ৩  
   গ) 8  
   ঘ) ৬  
   **Ans: ক**

   answer: ক — ২  
   explanation: At the time of the exam Bangladesh was connected by two submarine cables, SEA-ME-WE 4 and SEA-ME-WE 5.

6. **Which is the disadvantage of Optical Fiber?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 130 (ET: N/A)], [Sonali, Janata and RAKUB AE (IT)/ AHME/ AME 2020 compact it 177 (ET: N/A)]*  
   a) Resistance to corrosive materials  
   b) Greater immunity to tapping  
   c) Unidirectional light propagation  
   d) None of these

   answer: c — Unidirectional light propagation  
   explanation: Light travels one way in a fibre, so two-way communication needs two fibres or two wavelengths — that is a drawback, while corrosion resistance and tap immunity are advantages.

7. **Which one of the following have higher bandwidth?** *[Sonali, Janata and RAKUB AE (IT)/ AHME/ AME 2020 compact it 177 (ET: N/A)]*  
   a) Shielded Twisted Pair  
   b) Unshielded Twisted Pair  
   c) Coaxial Cables  
   d) Fiber Optic Cables

   answer: d — Fiber Optic Cables  
   explanation: Optical fibre carries light and offers far more bandwidth than any copper medium.

8. **Which type of cable is used to connect the COM port of a host to the COM port of a router or switch?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 234 (ET: N/A)]*  
   A) Crossover  
   B) Straight through  
   C) Rolled  
   D) Shield twisted pair

   answer: C — Rolled  
   explanation: A rollover (console) cable connects a PC's COM/serial port to the console port of a router or switch.

9. **Which type of cable is used to connect the COM port of a host to the COM port of a router or switch?** *[Sonali Bank Limited Assistant Programmer 2016 compact it 252 (ET: N/A)]*  
   A) Crossover  
   B) Straight-through  
   C) Rolled  
   D) Shielded twisted pair

   answer: C — Rolled  
   explanation: The rollover cable reverses all the pins and is the standard console cable for router and switch management.

10. **Fiber optical cable is used for-** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 251 (ET: N/A)]*  
   A) LAN in an office  
   B) telephone lines  
   C) data connectivity among the branches of offices  
   D) None of the above

   answer: C — data connectivity among the branches of offices  
   explanation: Fibre's high bandwidth and long reach without repeaters make it the choice for linking sites over distance.

11. **Which of the following wiring standards would most likely be used to connect a single network node to a switch?** *[Pubali Bank Limited Officer (IT) 2012 compact it 263 (ET: N/A)]*  
   a. Loopback  
   b. Straight  
   c. Rollover  
   d. Crossover

   answer: b — Straight  
   explanation: Connecting unlike devices — a PC to a switch — uses a straight-through cable; crossover is for like devices.

12. **Which of the following WAN technologies requires fiber optics?** *[Pubali Bank Limited Officer (IT) 2012 compact it 263 (ET: N/A)]*  
   a. POTS  
   b. SONET  
   c. ADSL  
   d. PSTN

   answer: b — SONET  
   explanation: SONET is an optical carrier standard and runs only over fibre; POTS, ADSL and PSTN use copper.

13. **Which of the following WAN technology types does not use an Ethernet cable as a medium for communication and is used for long distances?** *[Pubali Bank Limited Officer (IT) 2012 compact it 265 (ET: N/A)]*  
   a. DSL  
   b. WiMAX  
   c. E3/T3  
   d. ATM

   answer: b — WiMAX  
   explanation: WiMAX is a wireless broadband technology for long distances, so it uses radio rather than any cable.

14. **Which of the following is strictly used to convert analog to digital signals?** *[Pubali Bank Limited Officer (IT) 2012 compact it 267 (ET: N/A)]*  
   a. NIC  
   b. Modem  
   c. Repeater  
   d. Hub

   answer: b — Modem  
   explanation: A modem is the only listed device that converts between analog and digital signals; NIC, repeater and hub do not.

15. **Which small-form-factor fiber connector is commonly used in SFP/SFP+ transceivers?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) ST  
   B) SC  
   C) LC  
   D) BNC

   answer: C — LC  
   explanation: LC (Lucent Connector) is a small-form-factor fiber connector commonly used with SFP/SFP+ optics.

16. **Which connector is commonly used for a wired Ethernet network connection?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) VGA  
   B) HDMI  
   C) RJ-45  
   D) PS/2

   answer: C — RJ-45  
   explanation: An 8P8C connector commonly called RJ-45 is used for Ethernet twisted-pair cabling.

## Multiplexing & Data Rate (15)

1. **If link transmits 4000 frames per second and each slot has 8 bits, the transmission rate of circuit of this TDM is _____** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 8 (ET: BIBM)]*  
   a) 64 Kbps  
   b) 32 Mbps  
   c) 32 Kbps  
   d) 64 MbpS

   answer: c — 32 Kbps  
   explanation: 4000 frames per second × 8 bits per slot = 32,000 bps = 32 Kbps.

2. **Assume we need to download text documents at the rate of 100 pages per second. A page is an average of 24 lines with 80 characters in each line and one character requires 8 bits. What is the required bit rate of the channel?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 130 (ET: N/A)]*  
   a) 25600 bps  
   b) 25800 bps  
   c) 4000 bps  
   d) 10000 bps

   answer: 1.536 Mbps — none of the four options matches  
   explanation: 100 pages × 24 lines × 80 characters × 8 bits = 1,536,000 bps; the printed options (25600, 25800, 4000, 10000 bps) belong to a different question. 

3. **What is the propagation time for a 2.5-kbyte message (an e-mail) if the bandwidth of the network is 1Gbps? Assume that the distance between the sender and the receiver is 12,000 km and that light travels at 2.4 \times 10^8\text{ m/s}.** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 100 (ET: N/A)]*  
   (a) 50ms  
   (b) 0.020ms  
   (c) 100ms  
   (d) 0.040ms

   answer: a — 50ms  
   explanation: Propagation time is distance ÷ speed = 12,000,000 m ÷ 2.4×10⁸ m/s = 0.05 s = 50 ms; the bandwidth does not affect it.

4. **What is the maximum data rate of a channel with a bandwidth of 200 KHz if we use four levels of digital signaling?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 102 (ET: N/A)]*  
   (a) 400 Kbps  
   (b) 800 Kbps  
   (c) 1000 Kbps  
   (d) 1200 Kbps

   answer: b — 800 Kbps  
   explanation: Nyquist gives C = 2 × B × log₂L = 2 × 200,000 × log₂4 = 2 × 200,000 × 2 = 800 kbps.

5. **Suppose we want to download text documents at the rate of 100 pages per second. Assume that a page consists of an average of 24 lines with 80 characters in each line. What is the required bit rate of the channel?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 77 (ET: N/A)]*  
   a. 182 kbps  
   b. 512 kbps  
   c. 1.248 Mbps  
   d. 1.536 Mbps

   answer: d — 1.536 Mbps  
   explanation: 100 × 24 × 80 × 8 = 1,536,000 bits per second.

6. **Consider a 50 Mbps satellite channel with a 500 milliseconds round top propagation delay. If the sender wants to transmit 1000 bit frames, how much time will it take for the receiver to receive the frame?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 79 (ET: N/A)]*  
   a. 250 milliseconds  
   b. 20 milliseconds  
   c. 520 milliseconds  
   d. 270 milliseconds

   answer: a — 250 milliseconds  
   explanation: One-way propagation is half the 500 ms round trip = 250 ms, and sending 1000 bits at 50 Mbps takes only 0.02 ms, so the total is about 250 ms.

7. **A complex bandpass signal has a bandwidth of 300kHz. What is the minimum sampling rate for this signal?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 181 (ET: N/A)]*  
   a) 600,000 samples per second  
   b) 600,00 samples per second  
   c) 600kHz  
   d) None of the above

   answer: a — 600,000 samples per second  
   explanation: Nyquist requires twice the bandwidth, so 2 × 300 kHz = 600,000 samples per second.

8. **The human voice normally contains frequencies from 0 to 4000Hz. If bits per sample?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 181 (ET: N/A)]*  
   a) 8000 samples/second  
   b) 8000kbps  
   c) 64kbps  
   d) 64 samples/second

   answer: c — 64kbps  
   explanation: Voice up to 4000 Hz is sampled 8000 times per second and each sample is coded in 8 bits, giving 8000 × 8 = 64 kbps.

9. **Five channels, each with a 100-kHz bandwidth, are to be multiplexed together. What is the minimum bandwidth of the link if there is a need for a guard band of 5 kHz between the channels to prevent interference?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 182 (ET: N/A)]*  
   a) 500 kHz  
   b) 520 kHz  
   c) 540 kHz  
   d) 525 kHz

   answer: b — 520 kHz  
   explanation: Five 100 kHz channels need 500 kHz, plus four 5 kHz guard bands between them = 500 + 20 = 520 kHz.

10. **Assume we need to download text documents at the rate of 100 pages per sec. Each page contains an average of 24 lines with 80 characters in each line. If we assume that one character requires 8 bit, what is the required bit rate of the channel?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 182 (ET: N/A)]*  
   a) 1.92 Mbps  
   b) 1.636Mbps  
   c) 1.82 Mbps  
   d) 1.56Mbps

   answer: d — 1.56Mbps  
   explanation: 100 × 24 × 80 × 8 = 1,536,000 bps = 1.536 Mbps, which the option prints rounded as 1.56 Mbps.

11. **Consider an extremely noisy channel in which the value of the signal-to-noise ratio is almost zero. For this channel, is the bandwidth is B then what is the channel capacity?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 182 (ET: N/A)]*  
   a) 0.137B  
   b) 0  
   c) 0.137  
   d) Infinity

   answer: b — 0  
   explanation: Shannon gives C = B log₂(1 + SNR); with SNR ≈ 0 this is B log₂1 = 0, so no data can get through.

12. **A number of signal can be carried simultaneously if each signal is modulated that a different carried frequency called:** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 172 (ET: N/A)]*  
   a) TDM  
   b) FDM  
   c) Frequency modulation  
   d) Pulse modulation

   answer: b — FDM  
   explanation: Frequency Division Multiplexing gives each signal its own carrier frequency so they share the link at the same time.

13. **Which multiplexing technique transmits digital signals?** *[BPSC Assistant Maintenance Engineer 2019 compact it 190 (ET: N/A)]*  
   (a) WDM  
   (b) FDM  
   (c) TDM  
   (d) All of the above

   answer: c — TDM  
   explanation: Time Division Multiplexing interleaves digital bit streams in separate time slots on one link.

14. **The bandwidth of a channel is 1MHz. The SNR for this channel is 63. What is the bit rate?** *[BPSC Assistant Maintenance Engineer 2019 compact it 190 (ET: N/A)]*  
   (a) 4 Mbps  
   (b) 6 Mbps  
   (c) 8 Mbps  
   (d) 10 Mbps

   answer: b — 6 Mbps  
   explanation: Shannon gives C = B log₂(1+SNR) = 1,000,000 × log₂64 = 1,000,000 × 6 = 6 Mbps.

15. **Maximum speed of voice band is ---** *[BREB Assistant General Manager (IT) 2016 compact it 253 (ET: N/A)]*  
   A) 6900 bps  
   B) 6900 kbps  
   C) 9600 bps  
   D) 9600 kbps

   answer: C — 9600 bps  
   explanation: A standard analog voice-band telephone channel supports up to about 9600 bps with conventional modulation.

## Routing Protocols (14)

1. **Which of the following pairs is an example of intra-domain routing protocols?** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 compact it 24 (ET: BIBM)]*  
   (a) ALOHA, RIP  
   (b) OSPF, RIP  
   (c) RIP, FTP  
   (d) BGP, SMTP

   answer: b — OSPF, RIP  
   explanation: Intra-domain (interior gateway) protocols run inside one autonomous system, and both OSPF and RIP do; BGP is inter-domain.

2. **Count-to-infinity problem occurs in ______.** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 56 (ET: N/A)]*  
   (ক) Distance vector routing  
   (খ) Shortest path first  
   (গ) Link state routing  
   (ঘ) Hierarchical routing

   answer: ক — Distance vector routing  
   explanation: Each router only knows its neighbours' distances, so bad news about a failed link spreads slowly and metrics creep upward towards infinity.

3. **Which of the following pairs is an example of routing protocols?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 44 (ET: N/A)]*  
   (ক) ALOHA, SMTP  
   (খ) BGP, RIP  
   (গ) OSPF, FTP  
   (ঘ) FTP, SMTP

   answer: খ — BGP, RIP  
   explanation: BGP and RIP are both routing protocols; SMTP, FTP and ALOHA are not.

4. **Which of the following pairs is an example of intra-domain routing protocols?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 45 (ET: N/A)]*  
   (ক) ALOHA, RIP  
   (খ) OSPF, RIP  
   (গ) RIP, FTP  
   (ঘ) BGP, SMTP

   answer: খ — OSPF, RIP  
   explanation: OSPF and RIP are interior gateway protocols used within a single autonomous system.

5. **Which of following statements is connected with managed switch?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 48 (ET: N/A)]*  
   (ক) It can configure each port differently and make VLAN  
   (খ) It can manage traffic like a router  
   (গ) It can ensure transport layer security  
   (ঘ) None of the above

   answer: ক — It can configure each port differently and make VLAN  
   explanation: A managed switch allows per-port settings, VLANs, trunking and monitoring, which an unmanaged switch cannot do.

6. **In a comparatively small organization if you want data forwarding among departments based on IP address which one of the following will be a better bet for networking?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 115 (ET: N/A)]*  
   a) Using Layer-3 routers  
   b) Using Layer-3 switches  
   c) Using Unmanaged switches  
   d) Combining a and b

   answer: b — Using Layer-3 switches  
   explanation: A layer-3 switch routes between VLANs at wire speed in hardware, which is cheaper and faster than a router for traffic inside one building.

7. **Distance vector routing algorithm is a dynamic routing algorithm. The routing tables in distance vector routing algorithm are updated ____.** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 77 (ET: N/A)]*  
   a. automatically  
   b. by server  
   c. with back up database  
   d. by exchanging information with neighbor nodes

   answer: d — by exchanging information with neighbor nodes  
   explanation: Each router periodically sends its whole distance table to its direct neighbours, and they update their own tables from it.

8. **কোন Routing Protocol এ Dijkstra Algorithm ব্যবহার করা হয়?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 188 (ET: N/A)], [BPSC Assistant Network Engineer 2019 compact it 196 (ET: N/A)]*  
   A) ARP  
   B) OSPF  
   C) RIP  
   D) IGRP

   answer: B — OSPF  
   explanation: OSPF is a link-state protocol that runs Dijkstra's shortest path first algorithm over the link-state database.

9. **Routing is clearly the major issue for:** *[BPSC Assistant Maintenance Engineer 2019 compact it 190 (ET: N/A)]*  
   (a) Transport layer  
   (b) Network layer  
   (c) Data-link layer  
   (d) Physical layer

   answer: b — Network layer  
   explanation: Choosing the path a packet takes between networks is the defining job of the network layer.

10. **Which of the following is the metric used for OSPF?** *[Pubali Bank Limited Officer (IT) 2012 compact it 264 (ET: N/A)]*  
   a. Latency  
   b. Cost  
   c. Bandwidth  
   d. Next hop

   answer: b — Cost  
   explanation: OSPF picks the path with the lowest total cost, which is normally derived from interface bandwidth.

11. **Which of the following describes a routing table that needs to be maintained manually?** *[Pubali Bank Limited Officer (IT) 2012 compact it 266 (ET: N/A)]*  
   a. Hop count based  
   b. Link state  
   c. Static  
   d. Dynamic

   answer: c — Static  
   explanation: Static routes are typed in by the administrator and never change on their own; dynamic protocols update themselves.

12. **How the router makes decisions for SQL server database logs?** *[Pubali Bank Limited Officer (IT) 2012 compact it 267 (ET: N/A)]*  
   a. Call router  
   b. Response Router  
   c. Automatic Router  
   d. Static Router

   answer: a — Call router  
   explanation: In Cisco ICM the Call Router makes the routing decisions and the Logger writes those records into the SQL Server database. 

13. **Which of the following routing protocols uses As-path as one of the methods to build the routing table?** *[Pubali Bank Limited Officer (IT) 2012 compact it 268 (ET: N/A)]*  
   a. OSPF  
   b. ISIS  
   c. BGP  
   d. EIGRP

   answer: c — BGP  
   explanation: BGP is a path-vector protocol that records the list of autonomous systems (the AS-path) a route has crossed and uses it to choose and to avoid loops.

14. **কোন Routing Protocol টি Dijkstra Algorithm ব্যবহার করা হয়?** *[BPSC-AP-2020 nipu bhai mcq 123]*  
   (a) ARP  
   (b) OSPF  
   (c) RIP  
   (d) IGRP

   answer: b — OSPF

## IPv6 Addressing (13)

1. **How long is an IPv6 address?** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 6 (ET: BIBM)]*  
   a) 32 bits  
   b) 128 bits  
   c) 64 bits  
   d) 132 bits

   answer: b — 128 bits  
   explanation: IPv6 uses 128-bit addresses, written as eight groups of four hex digits.

2. **IPv6 does not support which of the following addressing modes?** *[Combined Bank Assistant Programmer 09.02.2024 compact it 21 (ET: BIBM)]*  
   (A) unicast addressing  
   (B) multicast addressing  
   (C) broadcast addressing  
   (D) anycast addressing

   answer: C — broadcast addressing  
   explanation: IPv6 dropped broadcast entirely and uses multicast (including all-nodes multicast) in its place, along with unicast and anycast.

3. **The IPv4 is encapsulated to IPv6 which is known as ______.** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 27 (ET: BIBM)]*  
   (a) Tunneling  
   (b) hashing  
   (c) NAT  
   (d) Trasversing

   answer: a — Tunneling  
   explanation: Tunnelling wraps one protocol's packet inside another so it can cross a network that does not speak it natively.

4. **How many bits of IPv6 address?** *[BREB Assistant Programmer 2023 compact it 31 (ET: N/A)]*  
   (a) 128  
   (b) 32  
   (c) 12  
   (d) 48

   answer: a — 128  
   explanation: An IPv6 address is 128 bits long.

5. **IPv6 is how many bits?** *[BCC Assistant Programmer 11.11.2023 compact it 35 (ET: N/A)]*  
   **Ans:** 128 bit

   answer: 128 bit  
   explanation: IPv6 expanded the address from IPv4's 32 bits to 128 bits, giving about 3.4×10³⁸ addresses.

6. **How long is an IPv6 address?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 43 (ET: N/A)]*  
   (ক) 32 bits  
   (খ) 128 bits  
   (গ) 64 bits  
   (ঘ) 132 bis

   answer: খ — 128 bits  
   explanation: IPv6 addresses are 128 bits.

7. **How many bits in IPv6?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 131 (ET: N/A)], [Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 181 (ET: N/A)]*  
   a) 32  
   b) 64  
   c)128  
   d) 156

   answer: c — 128  
   explanation: IPv6 uses 128-bit addressing.

8. **An IPv6 basic header is fixed as-** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 105 (ET: N/A)]*  
   (a) 32 bytes long  
   (b) 40 bytes long  
   (c) 64 bits long  
   (d) 128-bit long

   answer: b — 40 bytes long  
   explanation: The IPv6 base header is a fixed 40 bytes; anything extra goes into optional extension headers.

9. **How many bit addresses of IPv6 version?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 159 (ET: N/A)]*  
   A) 24  
   B) 32  
   C) 64  
   D) 128

   answer: D — 128  
   explanation: IPv6 addresses are 128 bits wide.

10. **একটি IPv6 address এর দৈর্ঘ্য কত?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 187 (ET: N/A)]*  
   A) 32 bits  
   B) 128 bits  
   C) 64 bits  
   D) 256 bits

   answer: B — 128 bits  
   explanation: An IPv6 address is 128 bits long.

11. **What is not the advantage of IPv6 over IPv4?** *[Probashi Kallyan Bank Programmer: 2019 compact it 210 (ET: AUST)], [Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 251 (ET: N/A)]*  
   A) longer address  
   B) Classification of traffic  
   C) More real IP addresses  
   D) Jumbo Payload

   answer: B — Classification of traffic  
   explanation: IPv4 already classifies traffic through its Type of Service field, so this is not something new IPv6 brings; longer addresses, more real IPs and jumbo payloads are.

12. **How long is an IPv6 address?** *[BPSC Assistant Maintenance Engineer 2019 compact it 192 (ET: N/A)]*  
   (a) 32-bits  
   (b) 128-byts  
   (c) 64-bits  
   (d) 128-bits

   answer: d — 128-bits  
   explanation: IPv6 addresses are 128 bits.

13. **Which of the following is the number of bits used for IPv6?** *[Pubali Bank Limited Officer (IT) 2012 compact it 267 (ET: N/A)]*  
   a. 128  
   b. 32  
   c. 64  
   d. 256

   answer: a — 128  
   explanation: IPv6 uses 128 bits per address.

## Error Detection & Correction (3)

1. **Full meaning of CRC is-** *[BREB Assistant Programmer 2023 compact it 32 (ET: N/A)]*  
   (a) Cyclic Redundancy Check  
   (b) Cyclic Redundant Check  
   (c) Cyclic Redundancy Cycle  
   (d) Cyclic Redundancy Club

   answer: a — Cyclic Redundancy Check  
   explanation: CRC divides the data by a generator polynomial and sends the remainder, which the receiver uses to detect errors.

2. **Which error detection method involves the use of parity bits?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 104 (ET: N/A)]*  
   (a) Simple parity check  
   (b) Two-dimensional parity check  
   (c) CRC  
   (d) a and b

   answer: d — a and b  
   explanation: Both the simple parity check and the two-dimensional parity check add parity bits; CRC uses polynomial division instead.

3. **Type of error which occurs when data is transferred from one device to another is classified as-** *[Probashi Kallyan Bank Programmer: 2019 compact it 212 (ET: AUST)]*  
   A) transmission error  
   B) interval error  
   C) software error  
   D) discontinued error

   answer: A — transmission error  
   explanation: Errors introduced while data travels between devices — from noise, attenuation or interference — are transmission errors.

## Switching Techniques (3)

1. **In which type of circuit switching, delivery of data is delayed because data must be stored and retrieved from RAM.** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 102 (ET: N/A)]*  
   (a) Space-division  
   (b) Time-division  
   (c) Virtual  
   (d) Packet

   answer: b — Time-division  
   explanation: A time-division switch writes incoming samples into RAM and reads them out in a different order, and that store-and-read step adds delay.

2. **The ________ was the first wide-area packet-switching network with distributed control and one of the first networks to implement the TCP/IP protocol suite.** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 166 (ET: N/A)]*  
   a) INTRANET  
   b) UCLA  
   c) CREN  
   d) ARPANET

   answer: d — ARPANET  
   explanation: ARPANET was the first wide-area packet-switched network with distributed control and the first to adopt TCP/IP.

3. **The direct connection is made between sender & Receiver so data can be transmitted ________** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 271 (ET: N/A)]*  
   a. Packet switching  
   b. Circuit switching  
   c. Message switching  
   d. Data switching

   answer: b — Circuit switching  
   explanation: Circuit switching sets up a dedicated end-to-end path that stays reserved for the whole conversation.
