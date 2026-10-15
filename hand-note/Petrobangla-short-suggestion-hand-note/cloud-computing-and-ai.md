# Data Center, Virtualization, AI & Cloud Computing — Short Suggestion Hand-Note

> **Petrobangla Short Suggestion & AD (ICT) Course Fast Revision Note**

### Course Outline Coverage:
- **Data Center & Server Virtualization Lec-01:** Data Center, Virtualization
- **AI, Cloud Computing, Fintech, Big Data Lec-01:** Supervised vs Unsupervised, Gradient Descent Algorithm, Cloud Computing, Big Data

---

## Table of Contents

- [Virtualization, Virtual Machines & Hypervisors (Source: `cloud-computing.md`)](#virtualization-virtual-machines-hypervisors)
- [Cloud Computing Fundamentals, Characteristics, Benefits & Risks (Source: `cloud-computing.md`)](#cloud-computing-fundamentals-characteristics-benefits-risks)
- [Cloud Service Models (IaaS, PaaS, SaaS) (Source: `cloud-computing.md`)](#cloud-service-models-iaas-paas-saas)
- [Cloud Storage, Cloud Database & Colocation (Data Center) (Source: `cloud-computing.md`)](#cloud-storage-cloud-database-colocation-data-center)
- [Distributed, Cluster & Grid Computing (with MapReduce) (Source: `cloud-computing.md`)](#distributed-cluster-grid-computing-with-mapreduce)
- [Supervised, Unsupervised & Reinforcement Learning (Source: `ai-and-ml.md`)](#supervised-unsupervised-reinforcement-learning)
- [Neural Networks & Deep Learning (Gradient Descent & Activation) (Source: `ai-and-ml.md`)](#neural-networks-deep-learning-gradient-descent-activation)
- [Machine Learning Basics & Applications (Source: `ai-and-ml.md`)](#machine-learning-basics-applications)
- [Big Data (Source: `computer-fundamental.md`)](#big-data)

---

## Virtualization, Virtual Machines & Hypervisors

### What is virtualization?
- Virtualization creates **many simulated computers (virtual machines)** from **one physical server**.
- Before virtualization, one server ran **one OS and often one task**, so most of its CPU and RAM sat unused.
- Virtualization is the **foundation of cloud computing**: it also does the "sharing and pooling of resources" (MCQ answer: virtualization).
- Virtualization = the **tool** (software that abstracts hardware). Cloud computing = the **service** built with that tool and delivered over the internet.

| Feature | Virtualization | Cloud computing |
|---|---|---|
| Definition | Technology that makes virtual versions of hardware | Service delivering shared computing resources over the internet |
| Relationship | The tool (technology) | The service built on it |
| Ownership | User usually owns and manages the hardware | User rents; provider owns hardware |
| Focus | Use hardware efficiently | Give users agility and scalability |

### Three layers
| Layer | Role |
|---|---|
| **Physical hardware (host)** | Real CPU, RAM, storage, network |
| **Hypervisor** | Software that creates VMs and divides hardware among them |
| **Virtual machine (guest)** | A software computer with its own OS and apps |

### Characteristics of virtualization
Isolation, encapsulation (a VM is a set of files), hardware independence, resource sharing, snapshot and cloning, dynamic resource allocation, high availability and fault tolerance, scalability.

### What is a virtual machine (VM)?
- A VM is a **software-based computer inside a physical computer** (the host). It behaves like a real machine with its own OS (guest OS), apps and libraries.
- Each VM has a **virtual CPU, virtual memory, virtual disk and virtual network card (NIC)**.
- **Working:** the hypervisor takes the real CPU/RAM/disk and gives slices to each VM. Each VM thinks it has its own dedicated hardware, but they are **isolated** from each other. One host can run many guests, each with a different OS.
- **Types of VM:**
  - **Process VM:** runs one program (Java Virtual Machine, lets Java run on any platform).
  - **System VM:** full computer running a full OS (VirtualBox, VMware, Hyper-V).
- **Steps to set up a VM:** create the VM -> give virtual disk -> attach virtual network adapter -> install guest OS -> register/activate it -> install drivers/guest additions.
- **Benefits of a VM:** isolation, run many OS on one machine, lower cost and energy, easy backup/clone/restore, run old (legacy) apps, safe testing and debugging.

Neat diagram (for the "define VM with diagram" question):
```
+-----------+  +-----------+  +-----------+
|   App A   |  |   App B   |  |   App C   |
| Guest OS 1|  | Guest OS 2|  | Guest OS 3|
|  (VM 1)   |  |  (VM 2)   |  |  (VM 3)   |
+-----------+  +-----------+  +-----------+
+-------------------------------------------+
|          Hypervisor (VMM)                 |
+-------------------------------------------+
|   Physical hardware: CPU, RAM, Disk, NIC  |
+-------------------------------------------+
```

### Hypervisor types
- A hypervisor (also called Virtual Machine Monitor, VMM) is virtualization software that runs VMs on one host and manages resource allocation and isolation.

| Point | Type 1 (bare-metal) | Type 2 (hosted) |
|---|---|---|
| Runs on | Directly on hardware | On top of a host OS (as an application) |
| Performance | High, direct hardware access | Lower, requests go through host OS |
| Security | Better isolation (no middle OS) | Weaker; if host OS is hacked, VMs are at risk |
| Used in | Data centers, cloud (AWS, Azure) | Personal PCs, labs, testing |
| Needs | A dedicated machine | Any normal PC with an OS |
| Examples | VMware ESXi, Microsoft Hyper-V, KVM, Xen, Citrix XenServer | VirtualBox, VMware Workstation/Player, Parallels |

- **Type 2 hypervisor (written question):** installed like a normal app in Windows/macOS/Linux; guest VMs run above the host OS. Pros: easy multitasking between host and guest, simple to install. Cons: slower because of the OS layer, vulnerable if the host OS is compromised.
- **Type 1 vs Type 2 figure:**
```
Type 1                    Type 2
VM1  VM2  VM3             VM1  VM2  VM3
 Hypervisor                Hypervisor
 Hardware                  Host OS
                           Hardware
```

### Hypervisor advantages (GfG)
- **Live migration** (move a running VM to another host with no downtime), **snapshots**, **security isolation**, **disaster recovery** (replicate VMs to another site), cross-platform support (different OS on one box), license optimisation, DevOps automation via APIs, green computing (fewer physical servers).
- **Evolution:** 1970s IBM CP/CMS and VM/370 on mainframes; 1990s-2000s x86 Type 1/Type 2; 2010s cloud, KVM/Xen, containers alongside.
- **Vendors:** VMware (vSphere, ESXi, vCenter), Microsoft (Hyper-V), Red Hat (KVM-based RHV), Citrix (XenServer), Oracle (VirtualBox, Oracle VM), Nutanix (AHV).

### Server virtualization
- One physical server is divided into **many virtual servers**, each with its own OS, CPU, RAM and storage.
- Example: VMware vSphere running a Linux web server, a Windows database server and a Linux mail server on the same box.
- **How it helps the physical server:** higher hardware use (from ~10-15 percent idle servers to well-used ones), server consolidation, lower cost, less power and cooling and space, easy disaster recovery, each virtual server restarts separately, faster provisioning.
- **Disadvantages:** if the host fails all VMs go down (single point of failure); needs lots of RAM; complex setup; some old apps do not work well.

### Benefits of virtualization
- Better hardware utilization and lower cost.
- Faster deployment of servers.
- Isolation and security between VMs.
- Easy scalability and flexibility.
- Live migration, snapshots, disaster recovery, high availability.
- Easier cloud migration; energy saving.
- **Top virtual platform software (top 5):** VMware vSphere/ESXi, Microsoft Hyper-V, Oracle VirtualBox, KVM, Citrix XenServer/Xen. (VMware is the software most used for virtualization — MCQ answer.)

### Disadvantages of virtualization
- High initial cost (servers and storage).
- Management gets complex as VM count grows.
- Security risks from the extra hypervisor layer.
- Needs skilled staff.
- Data sits on shared resources, exposed if the host is attacked.

### Types of virtualization
| Type | Idea | Example |
|---|---|---|
| Server (hardware) | One server -> many VMs | VMware vSphere |
| Desktop | Desktops run on central servers, used from any device | Amazon WorkSpaces |
| Storage | Many disks -> one logical pool | SAN, Amazon S3 |
| Network | Virtual networks on physical network (routing, switching, firewall in software) | AWS VPC, SDN |
| Application | Apps run remotely, no local install | Microsoft App-V, Citrix Virtual Apps |
| Data | One unified view over many data sources | Denodo |
| Software (other source) | Run one OS or app in a foreign environment | BlueStacks (Android on Windows) |

### Worked example 1: how many VMs fit? (Officer IT question)
- Server: **32 cores, 96 GB RAM, 4 TB (4000 GB) storage**. Each VM: **4 cores, 16 GB RAM, 500 GB storage**.
- CPU limit = 32 / 4 = **8 VMs**.
- RAM limit = 96 / 16 = **6 VMs**.
- Storage limit = 4000 / 500 = **8 VMs**.
- Maximum VMs = the smallest = **6 VMs**. The **RAM** is the limiting resource.
- After 6 VMs: uses 24 cores, 96 GB RAM, 3000 GB. Left: 8 cores, 0 GB RAM, 1000 GB storage.
- Formula: `Max VMs = min( floor(cores/cores per VM), floor(RAM/RAM per VM), floor(storage/storage per VM) )`. (The calculation method is the writer's own worked example, **not from GfG**.)

### Worked example 2 (same style, different numbers)
- Server: 64 cores, 256 GB RAM, 10 TB. VM: 8 cores, 32 GB, 1 TB.
- CPU: 64/8 = 8. RAM: 256/32 = 8. Storage: 10/1 = 10.
- Max = min(8, 8, 10) = **8 VMs**; CPU and RAM both limit (tie); storage has 2 TB spare.
- Tip: if a division is not whole, round **down** (you cannot host part of a VM).

### Common exam traps & quick MCQ facts
- Sharing and pooling of resources in cloud = **virtualization**.
- Hypervisor = VMM = creates and runs VMs. **Host** = physical machine; **guest** = VM.
- **Type 1 = bare-metal** (ESXi, Hyper-V, Xen, KVM); **Type 2 = hosted** (VirtualBox, VMware Workstation).
- Type 1 is faster and more secure than Type 2.
- Most-used virtualization software in the exam key = **VMware**.
- JVM is a **process VM**; VirtualBox is a **system VM**.
- Virtualization is the foundation of cloud (EC2, Azure VMs, Compute Engine are built on it).
- Max-VM questions: compute each resource, divide, round down, take the **minimum**; the minimum resource is the bottleneck.
- Live migration = move running VM with zero downtime.
- Hyper-V is Microsoft's; ESXi/vSphere is VMware's; Xen is open source and also Citrix XenServer.
- Server virtualization downside: host failure takes down all its VMs.

### How to answer the previous questions
- **"What is virtualization? Benefits? Top 5 platform software"** -> definition, hypervisor idea, 5-6 benefits, then VMware, Hyper-V, VirtualBox, KVM, Xen/Citrix.
- **"What is server virtualization? Example"** -> one server split into many VMs; VMware vSphere example with web/DB/mail servers.
- **"How does virtualization help a physical server?"** -> utilization, consolidation, lower cost and power, easy recovery, isolation.
- **"Define VM with diagram, explain working, benefits"** -> draw the stack above; explain hypervisor slices CPU/RAM/disk; list benefits.
- **"Type 2 hypervisor?"** -> hosted on an OS; examples; pros and cons.
- **"Type 1 and Type 2 with figure"** -> comparison table + figure above.
- **"Max VMs on a server, find the limiting resource"** -> use worked example 1: answer 6 VMs, RAM is limiting.
- **MCQ "sharing and pooling resources"** -> virtualization. **MCQ "software mostly used for virtualization"** -> VMware.

![Type 1 bare-metal virtualization: three guest VMs each with their own application and guest OS sit on top of a hypervisor (VMM), which sits directly on the physical computer hardware of CPU, RAM and storage](../images/hypervisor-type1-gfg.webp)
The hypervisor splits one physical server into many isolated virtual machines.

*Source (GfG): Virtualization in Cloud Computing and Types; What is a Hypervisor; Virtual Machines in Operating System; Server Virtualization; Pros and Cons of Virtualization — https://www.geeksforgeeks.org/cloud-computing/virtualization-cloud-computing-types/ ; https://www.geeksforgeeks.org/cloud-computing/what-is-a-hypervisor/ ; https://www.geeksforgeeks.org/operating-systems/virtual-machines-in-operating-system/ ; https://www.geeksforgeeks.org/computer-networks/server-virtualization/ ; https://www.geeksforgeeks.org/cloud-computing/pros-and-cons-of-virtualization-in-cloud-computing/. The VM-count calculation (both examples) is not from GfG. The "10-15 percent idle servers" remark is not from GfG.*

**Previous MCQ questions:**
- **Which one of the following cloud concepts is related to sharing and pooling the resources?** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 compact it 24 (ET: BIBM)]*
- **Which of the following cloud concept is related to pooling and sharing of resources?** *[BPSC Assistant Maintenance Engineer 2019 compact it 193 (ET: N/A)]*
- **Which software is mostly used for virtualization?** *[Combined Bank Maintenance Engineer 2018 compact it 225 (ET: N/A)], [Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 247 (ET: N/A)]*

**Previous Written questions:**
- **What is Virtualization? Write down the benefits of Virtualization. Write down the top 5 virtual platform software.** *[Sonali & Janata Bank Officer (IT) 14.10.2023 compact it 529 (ET: MIST)]*
- **What is Server Virtualization? Explain with example of its.** *[RAKUB Assistant Network System Engineer 03.11.2023 compact it 551 (ET: BIBM)]*
- **How virtualization help physical server.** *[Pubali Bank Limited Hardware Engineer 18.03.2023 compact it 566 (ET: N/A)]*
- **Define a virtual machine with a neat diagram, explain the working of VM. What are the benefits of a VM?** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 compact it 442 (ET: BIBM)]*
- **What is type 2 hypervisors in virtual machine?** *[Probashi Kallyan Bank Programmer 2019 compact it 1157 (ET: AUST)]*
- **Explain Type 1 and Type 2 hypervisors in virtual machine operating system with figure.** *[Agrani Bank Ltd. Senior Officer (IT) 2017 compact it 1220 (ET: N/A)]*
- **A physical server has 32 CPU cores, 96\text{ GB} RAM, and 4\text{ TB} storage. Each virtual machine (VM) requires 4 CPU cores, 16\text{ GB} RAM, and 500\text{ GB} storage. Calculate the maximum number of VMs that can be hosted on the server without overcommitting resources. Identify which hardware resource limits the number of VMs.** *[Officer (IT) 31 Jul 2026 bscs 02 (ET: N/A)]*

---

## Cloud Computing Fundamentals, Characteristics, Benefits & Risks

### What is cloud computing?
- Cloud computing means using computing resources **over the internet** instead of owning them. Resources are servers, storage, databases, networking, software and analytics.
- You **rent** what you need and pay only for what you use. This is called **pay-as-you-go**.
- The provider owns and looks after the hardware. The user just uses it from a browser or app.
- Cloud computing is a **stateless-style, service-oriented** system: many users send requests to shared services (one exam MCQ said it is a "Stateless" system).
- Technical definition (for MCQ): "services and applications that typically run on a **distributed network through virtualized resources**" = cloud computing.
- **Real-life analogy:** electricity. You do not build a power plant at home. You plug in and pay the meter bill. Cloud is the same for computing.

### The problem cloud solves
| Traditional (on-premises) problem | Cloud solution |
|---|---|
| Large upfront money for servers and equipment | Rent resources, pay-as-you-go (operational cost) |
| You must guess peak usage, so you over-buy and waste | Resources grow and shrink on demand |
| Buying and setting up hardware takes weeks or months | New resources ready in minutes |
| Your own team must repair and update everything | Provider maintains hardware |
| Data only on one office machine | Access from anywhere with internet |

### Traditional computing vs cloud computing
| Point | Cloud computing | Traditional (on-premises) |
|---|---|---|
| Where it runs | Remote servers of a provider | Local servers and hard drives |
| Cost | Pay-as-you-go (OpEx), shared cost | Big hardware purchase (CapEx) |
| Access | Anywhere, anytime with internet | Only on that device or network |
| Scalability | Scale up or down easily | Hard, need to buy more hardware |
| Maintenance | Done by provider | Done by your own team |
| Internet need | Required | Not needed |
| Software | Subscription (SaaS) | Buy and update yourself |
| Control | Limited control | Full control |

### How cloud computing works (step by step)
1. A user opens a browser or app on a device (front end).
2. The request travels over the internet to the provider's data center.
3. The back end finds a free server (a virtual machine made by virtualization).
4. The server runs the program or reads the data from storage.
5. The result returns to the user's screen.
6. The provider **measures** the usage (CPU hours, GB stored) and bills the user for exactly that.

### Architecture of cloud computing
- Cloud architecture combines **Service-Oriented Architecture (SOA)** and **Event-Driven Architecture (EDA)**. (An MCQ asked: "Cloud computing architecture is a combination of ____" -> SOA and event-driven architecture.)
- It has two parts that talk through the internet:
  - **Front end (client side):** laptop, phone, browser or app that the user sees (thin client or fat client).
  - **Back end (provider side):** servers, storage, databases, virtualization, management and security.
- Main back-end parts: application, service (SaaS/PaaS/IaaS), runtime cloud, storage, infrastructure, management, security, database, networking and analytics.
- GfG also lists three layers: **front end**, **back-end platforms** (servers and storage), and **cloud-based delivery network** (internet, intranet, intercloud).

### Shared responsibility model
- Provider secures the cloud itself: data centers, hardware, host software. This is **security OF the cloud**.
- Customer secures what they put in it: user access, data encryption, application settings. This is **security IN the cloud**.
- The more managed the service (SaaS), the more the provider handles.

### Five essential characteristics (NIST)
| Characteristic | Meaning | Example |
|---|---|---|
| **On-demand self-service** | User creates and manages resources without asking the provider | Launch a VM from a web console |
| **Broad network access** | Use it from any device (laptop, phone) over the network | Open Google Docs on a phone |
| **Resource pooling** | One pool of resources shared by many users (multi-tenant) | Many companies on the same physical server |
| **Rapid elasticity** | Resources grow or shrink quickly with demand | Add servers on sale day, remove after |
| **Measured service** | Usage is metered and billed | Billed per GB-month |

### Other characteristics (GfG list of 12)
The five above plus: **multi-tenancy** (many organizations share one infrastructure), **virtualization** (hardware is abstracted into logical resources), **resilient computing** (redundancy and fault tolerance for high availability), **flexible pricing** (pay-per-use, subscription, spot pricing), **security**, **automation** (deploy with little manual work), **sustainability** (energy-efficient, renewable-powered data centers).
- The idea of **"sharing and pooling of resources"** is done through **virtualization** (MCQ answer).

### Types of cloud (short)
- **Service models:** IaaS, PaaS, SaaS (and FaaS/serverless).
  - IaaS example: Amazon EC2. PaaS example: AWS Elastic Beanstalk. SaaS example: Google Docs. FaaS example: AWS Lambda.
- **Deployment models:** public, private, hybrid, community, multi-cloud.
- Cloud service examples: Amazon EC2, Google Docs, Microsoft Azure, Dropbox, AWS.
- **Not** a cloud service: a normal web portal hosted on your own server (MCQ), or a hardware item like a keyboard (MCQ: "not related to cloud computing").
- Leading providers: Amazon (AWS), Microsoft (Azure), Google (GCP), Alibaba Cloud, Oracle Cloud.

### Advantages (7 main ones)
1. **On-demand scalability** - grow or shrink as needed.
2. **Cost-effectiveness** - CapEx becomes OpEx; no data center to run.
3. **Enhanced security** - encryption, firewalls, 24/7 monitoring by provider.
4. **Access to modern technology** - AI, ML, big data, containers without buying servers.
5. **Enterprise mobility** - work from anywhere.
6. **Seamless collaboration** - many people edit the same file at once.
7. **Predictive analytics** - use past data to forecast trends.
- Also: fast deployment, disaster recovery, automatic updates.
- **Cloud is a "rental" option for small firms** (MCQ answer). Small firms rent instead of buying servers.

### Disadvantages and risks
- **Security and privacy:** you share sensitive data with a third party.
- **Downtime risk:** if the provider has an outage, you are affected.
- **Internet dependency:** needs a fast, stable connection.
- **Limited control** and **vendor lock-in** (hard to switch provider, e.g. AWS to Google Cloud).
- **Compliance** and data-location issues (laws differ by country).
- **Lack of skill:** staff may not know how to manage the platform.
- **Main threat of cloud-based provisioning = Security** (the MCQ answer, asked twice).

### Security issues in cloud computing (GfG list, grouped)
| Group | Issues |
|---|---|
| Data | Data loss/leakage, weak encryption of data at rest, data location and sovereignty, backup and recovery |
| Access | **User account hijacking** (GfG calls it the most serious issue), insider threats, social engineering and phishing |
| Interfaces and attacks | Insecure APIs and hacker interference, **DoS attacks**, IoT/edge devices widening the attack surface |
| Shared platform | Shared resources in multi-tenant systems (one tenant's problem may reach others) |
| Management | Loss of control, vendor lock-in, lack of skilled staff, compliance and legal issues, incident response and forensics, vendor security practices, inadequate monitoring |
- **Best practices:** data encryption, access control, multi-factor authentication (MFA), regular monitoring, independent backups.

### Worked answer: 5 advantages and 5 threats
- **Advantages:** (1) scalability, (2) low cost with pay-as-you-go, (3) access from anywhere, (4) backup and disaster recovery, (5) automatic updates.
- **Threats:** (1) security and data leakage, (2) privacy and compliance, (3) downtime, (4) vendor lock-in, (5) internet dependency.

![Cloud computing architecture: the client infrastructure at the front end connects over the Internet to the back end, which contains application, service, cloud runtime, storage and infrastructure layers, with management down one side and security down the other](../images/cloud-architecture-gfg.png)

*The two halves of every cloud system. The **front end** is whatever the user holds — a browser, a mobile app, a thin client — and it contains **only the interface**. The **back end** is the provider's side, and it stacks up as **infrastructure** (the physical servers, storage and network), **cloud runtime** (the virtualisation and hypervisors that carve that hardware into VMs and containers), **storage**, **service** and **application**. The two are joined **only by the Internet**, which is why a cloud service can be reached from anywhere and why **network connectivity is the single biggest dependency** — no link, no service. Notice **management and security run down the sides, spanning every layer**: management handles provisioning, scheduling and metering (which is what makes **pay-as-you-go** billing possible), while security covers encryption, identity and access control at every level rather than at one point. **NIST's five essential characteristics** map onto this picture: **on-demand self-service, broad network access, resource pooling, rapid elasticity and measured service**. (Diagram: GeeksforGeeks, "Architecture of Cloud Computing".)*
The user works on the front end. Everything else runs on the provider's back end and is reached through the internet.

### Common exam traps & quick MCQ facts
- Cloud architecture = **SOA + event-driven architecture**.
- Sharing and pooling of resources = **virtualization** (resource pooling characteristic).
- NIST has **5** essential characteristics: on-demand self-service, broad network access, resource pooling, rapid elasticity, measured service.
- Main threat/thread of cloud provisioning = **security**.
- Cloud is a **rental** option for small firms.
- Cloud needs internet; traditional computing does not.
- Cloud money model = **OpEx** (operating cost); traditional = **CapEx** (capital cost).
- A web portal on your own server, or a keyboard, is **not** a cloud service.
- Google Docs, Dropbox, Gmail = SaaS; Amazon EC2 = IaaS.
- Security OF the cloud = provider; security IN the cloud = customer.
- Google Docs on mobile supports document/spreadsheet/presentation-style files but not database files, and the iAWSManager iPhone app controls AWS services such as EC2, S3 and others (these two facts are **not from GfG**; taken from the question bank's answers).
- Cloud is "necessarily unidirectional" in the MCQ wording -> the accepted answer is the "stateless" one in the key; do not overthink, pick Stateless.

### How to answer the previous questions
- **"What is cloud computing? Mention service models."** -> 2-line definition (internet, pay-as-you-go), then IaaS/PaaS/SaaS (and FaaS) with one example each.
- **"Advantages and disadvantages / five advantages and threats"** -> use the lists above; give 5-7 points with one short line each. Bangla question ("সুবিধা ও অসুবিধা") uses the same points.
- **"Characteristics" / "features"** -> the five NIST characteristics as a table, then mention multi-tenancy and virtualization.
- **"Types of cloud computing"** -> service models (IaaS, PaaS, SaaS) and deployment models (public, private, hybrid, community).
- **"Describe IaaS, PaaS, SaaS"** -> see the service models topic.
- **MCQ "type of computing on distributed network via virtualized resources"** -> cloud computing.
- **MCQ "architecture is a combination of"** -> SOA and event-driven architecture.
- **MCQ "not a cloud service / not related to cloud"** -> pick the local item (own web portal, hardware like a keyboard).
- **MCQ "main threat of cloud provisioning"** -> security.
- **MCQ "small firms option"** -> rental.

*Source (GfG): Introduction to Cloud Computing, Characteristics of Cloud Computing, Advantages of Cloud Computing, Architecture of Cloud Computing, Cloud Computing vs Traditional Computing, Security Issues in Cloud Computing — https://www.geeksforgeeks.org/cloud-computing/cloud-computing/ ; https://www.geeksforgeeks.org/cloud-computing/characteristics-of-cloud-computing/ ; https://www.geeksforgeeks.org/cloud-computing/advantages-of-cloud-computing/ ; https://www.geeksforgeeks.org/cloud-computing/architecture-of-cloud-computing/ ; https://www.geeksforgeeks.org/software-engineering/difference-between-cloud-computing-and-traditional-computing/ ; https://www.geeksforgeeks.org/cloud-computing/security-issues-in-cloud-computing/. The Google Docs and iAWSManager facts are not from GfG.*

**Previous MCQ questions:**
- **What type of computing technology refers to services and applications that typically run on a distributed network through virtualized resources?** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 compact it 23 (ET: BIBM)]*
- **Cloud Computing architecture is a combination of ______.** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 compact it 23 (ET: BIBM)]*
- **Which of the following will not be treated as a cloud service?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 44 (ET: N/A)]*
- **Which of the following type is not supported for mobile application viewing for Google docs?** *[Probashi Kallyan Bank Programmer: 2019 compact it 212 (ET: AUST)]*
- **Which of the following web service can be controlled by iAWSManager cloud app from an iPhone?** *[Probashi Kallyan Bank Programmer: 2019 compact it 214 (ET: AUST)]*
- **কোনটি Cloud Computing এর সাথে সম্পৃক্ত নয়?** *[BPSC Assistant Network Engineer 2019 compact it 198 (ET: N/A)]*
- **Cloud computing is a ________ system and it is necessarily unidirectional in nature.** *[BPSC Assistant Maintenance Engineer 2019 compact it 192 (ET: N/A)]*
- **Cloud computing is ________ option for small firms.** *[Sonali & Janata Bank Assistant Programmer 2018 compact it 239 (ET: N/A)]*
- **The main thread of cloud-based provisioning is-?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 238 (ET: N/A)]*
- **The main threat of cloud-based provisioning is—** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 246 (ET: N/A)]*

**Previous Written questions:**
- **What is cloud computing? Mention its service models.** *[Combined Bank Officer (IT) 03.01.2026 debug it (ET: N/A)]*
- **ক্লাউড কম্পিউটিং এর সুবিধা ও অসুবিধা লিখুন।** *[BREB Junior Assistant Manager (ICT) 2021 compact it 949 (ET: N/A)]*
- **What is cloud computing? Mention five advantages threat of cloud computing. Describe IaaS, PaaS and SaaS.** *[Combined 3 Banks Assistant Programmer 2018 compact it 1196 (ET: N/A)]*
- **What is Cloud Computing? What are its characteristics? Briefly describe the types of cloud computing.** *[Senior Officer IT (Job ID: 10225) Date: 22-05-2026 (ET: N/A)]*
- **Explain cloud computing and evaluate its advantages and disadvantages.** *[NPCBL Sub Assistant Engineer: Cyber Security Analyst Date: 11 July 2026 (ET: N/A)]*
- **(খ) Cloud computing কী? উহার বৈশিষ্ট্য ও সুবিধা বর্ণনা করুন ।** *[17th NTRCA Lecturer (ICT) (CSE): 2023 compact it 616 (ET: N/A)]*
- **What is Cloud Computing? Write its adventages and Disadventages?** *[NPCBL Junior Assistant Manager (ICT) 2022 compact it 642 (ET: BUET)]*

---

## Cloud Service Models (IaaS, PaaS, SaaS)

### The three main models
- Cloud providers offer services at three levels. Each level gives you a different amount of control and a different amount of work.
- The model defines **how much the provider manages and how much you manage**. More provider work = less user control = easier to use.
- **Analogy (GfG):** IaaS = renting vacant land (you build everything). PaaS = renting an unfurnished house (you bring the furniture). SaaS = a fully furnished hotel room (you just use it).
- Another analogy: **IaaS** = buy flour and cook. **PaaS** = a kitchen with tools, you cook. **SaaS** = order ready food.

| Model | Full name | What you get | Who uses it |
|---|---|---|---|
| **IaaS** | Infrastructure as a Service | Virtual machines, storage, network | IT admins, network architects, DevOps |
| **PaaS** | Platform as a Service | Tools + runtime to build and deploy apps | Software developers |
| **SaaS** | Software as a Service | Ready-to-use application in a browser | End users, business staff |

### IaaS — Infrastructure as a Service
- Provider gives **virtualized hardware** (servers, storage, networking) over the internet on a pay-as-you-go basis.
- You control the **OS, middleware, runtime and applications**. Provider controls the physical hardware and the virtualization layer.
- **Features:** no hardware purchase (no CapEx), instant scaling, highest control and flexibility.
- **Use case:** a tech startup quickly adds servers when traffic grows, without buying machines.
- **Examples:** AWS EC2, Microsoft Azure Virtual Machines, Google Compute Engine, DigitalOcean.
- The MCQ "service that focuses on hardware" = **IaaS**.

### PaaS — Platform as a Service
- A managed environment to **develop, test, run and manage** apps. The provider handles servers, OS patching, networking and scaling.
- You manage only **your code and data**.
- **Features:** ready tools and libraries, faster development, auto scaling, team collaboration, built-in database connections.
- **Use case:** a mobile app team writes code and connects to a managed database without setting up backend servers.
- **Examples:** AWS Elastic Beanstalk, Google App Engine, Heroku, Microsoft Azure App Service.

### SaaS — Software as a Service
- Fully working software delivered over the internet, usually by **subscription**. No install needed; use from a browser or mobile app.
- Provider handles infrastructure, updates, bugs and security.
- **Use case:** a global sales team uses a cloud CRM; nobody manages hosting.
- **Examples:** Google Workspace (Gmail, Docs), Microsoft 365, Salesforce, Zoom, Slack, Dropbox.

### FaaS / Serverless (fourth model)
- You upload small functions. They run only when an **event** happens and you pay per execution ("pay as you run").
- Developers do not provision servers; scaling is automatic.
- Example: AWS Lambda, Azure Functions, Google Cloud Functions.

### Comparison table
| Aspect | IaaS | PaaS | SaaS | Serverless (FaaS) |
|---|---|---|---|---|
| What it provides | Virtual hardware | Platform and tools | Finished software | Event-driven compute |
| Technical skill needed | High | Medium | Low / none | Medium (code only) |
| What user controls | OS, runtime, middleware, app, data | App and data only | Nothing (only settings) | Only function code |
| Customisation | High | Moderate | Minimal | High for code |
| Typical user | Skilled developers, admins | App developers | General users | Developers |
| Example | AWS EC2 | Google App Engine | Gmail | AWS Lambda |

### Who manages what? (stack view)
| Layer | IaaS | PaaS | SaaS |
|---|---|---|---|
| Physical infrastructure (network, storage, servers) | Provider | Provider | Provider |
| Virtualization | Provider | Provider | Provider |
| Operating system | **User** | Provider | Provider |
| Middleware / runtime | **User** | Provider | Provider |
| Application | **User** | **User** | Provider |
| Data | **User** | **User** | Provider |

```
 More control for user                         Less work for user
 IaaS  ---------------->  PaaS  ---------------->  SaaS
 (VM)                     (platform)               (software)
```

### Layers of cloud computing (for "which is NOT a layer" MCQ)
- The standard cloud service layers are **IaaS, PaaS, SaaS** (plus FaaS/serverless as a newer fourth).
- In a "which is not a layer" question, the odd one out is the option that is not Infrastructure, Platform or Software as a Service.

### Worked exam answers
- **Startup does not want to manage hardware, OS or runtime; only writes and deploys code ->** **PaaS**. Two examples: **Google App Engine** and **Heroku** (also AWS Elastic Beanstalk, Azure App Service). Reason: PaaS hides servers, OS and runtime; the team only manages code and data.
- **Classify these services (BITAC question):**
  - Search-engine/web server platform to host sites -> PaaS/IaaS style hosting (a web server hosting service is usually **IaaS/PaaS**; write your reasoning).
  - **Google Docs -> SaaS**.
  - **Microsoft Azure -> PaaS/IaaS platform** (Azure offers all models; the platform itself is commonly labelled PaaS or IaaS).
  - **Dropbox -> SaaS** (cloud storage app).
  - **Amazon Web Services (AWS) -> IaaS** (EC2, S3 and more; also has PaaS and SaaS).
  (This mapping of the question's list is partly the writer's judgement, **not from GfG**. Only Google Docs and Dropbox as SaaS, and AWS EC2 as IaaS, are direct GfG examples.)
- **"Three basic functions/types of cloud services"** -> IaaS, PaaS, SaaS.
- **"Which is a Microsoft cloud platform?"** -> **Azure**.
- **"Which is a service related to cloud?"** -> PaaS (also IaaS and SaaS); "all of these" if listed.

### Choosing the right model (decision guide)
| Your need | Pick |
|---|---|
| Full control of OS and servers, custom setup | IaaS |
| Only write and deploy code, no server worry | PaaS |
| Just use email / office / CRM | SaaS |
| Run short code only when something happens | FaaS |

### Advantages and drawbacks (quick)
| Model | Good | Bad |
|---|---|---|
| IaaS | Full control, flexible, no hardware cost | Needs skills; you patch the OS |
| PaaS | Fast development, less admin work | Limited to provider's tools, lock-in |
| SaaS | Easy, no maintenance, auto updates | Little customisation, depends on provider |

| Model | Provider gives you | **You** still manage | Examples |
|---|---|---|---|
| **IaaS** | **virtual machines, storage, network** | **OS, runtime, apps, data** | **AWS EC2**, Azure VM, Google Compute Engine |
| **PaaS** | OS **+ runtime + database**, ready to deploy onto | **your app and its data** only | **Google App Engine**, Heroku, Azure App Service |
| **SaaS** | **the finished application** | **nothing but your data and settings** | **Gmail, Google Docs**, Office 365, Salesforce |

**Read the staircase: the further right you go, the more the provider takes over and the
less control you keep.** IaaS gives the most control and the most work; SaaS the least of
both. The pizza analogy is the standard mnemonic — **IaaS is the kitchen, PaaS is
take-and-bake, SaaS is delivered**.

**The newer models** worth naming: **FaaS/serverless** (you supply only a function; even the
runtime is managed — AWS Lambda), **DaaS** (desktop), **STaaS** (storage), **DBaaS**
(database — RDS).

**The security line follows the same staircase** and is examined under the **shared
responsibility model**: the **provider is responsible for security OF the cloud** (the
hardware, the hypervisor, the data centre), while the **customer is responsible for security
IN the cloud** (their data, access control, patching whatever they manage). Most real
breaches are **customer-side misconfiguration**, not provider failure.
Going from IaaS to SaaS, the provider does more and the user controls less.

### Common exam traps & quick MCQ facts
- IaaS = hardware-focused; user manages OS. PaaS = developers' platform. SaaS = end-user apps.
- Only **IaaS** gives control of the operating system. In PaaS and SaaS the provider patches the OS.
- Heroku and Google App Engine are **PaaS**, not IaaS.
- AWS EC2 = IaaS; AWS Lambda = FaaS; Elastic Beanstalk = PaaS.
- Azure is Microsoft's cloud platform (all questions with "Microsoft cloud" -> Azure).
- Gmail, Google Docs, Dropbox, Zoom, Slack, Salesforce = SaaS.
- GfG growth figures (approximate): IaaS ~12%, PaaS ~32%, SaaS ~27%.
- SaaS needs the least technical knowledge; IaaS the most.
- Three basic cloud service types = IaaS, PaaS, SaaS (written "three basic functions" question).
- Serverless is not "no servers"; the provider simply manages them.
- Hotel/house/land analogy: SaaS hotel, PaaS house, IaaS land.

### How to answer the previous questions
- **"Describe/Explain IaaS, PaaS, SaaS"** -> for each: definition, analogy, who manages what, 2 examples, one use case. Add the comparison table.
- **"Startup, no hardware/OS/runtime -> which model + 2 examples"** -> PaaS; Google App Engine, Heroku; explain provider handles infrastructure and runtime.
- **"Classify services in the table (BITAC)"** -> apply the rule: ready apps = SaaS; code platforms = PaaS; raw servers = IaaS; state your reasoning for mixed ones like Azure/AWS.
- **"Write the cloud services / three types / three basic functions"** -> list IaaS, PaaS, SaaS with one line each.
- **MCQ "not a layer of cloud computing"** -> pick the option that is not IaaS/PaaS/SaaS.
- **MCQ "services related to cloud"** -> IaaS, PaaS, SaaS (choose "all").
- **MCQ "hardware-focused model"** -> IaaS.
- **MCQ "Microsoft cloud platform"** -> Azure.

*Source (GfG): SaaS, PaaS and IaaS; Cloud Computing Service & Deployment Model; Introduction to Cloud Computing — https://www.geeksforgeeks.org/software-engineering/difference-between-iaas-paas-and-saas/ ; https://www.geeksforgeeks.org/cloud-computing/types-of-cloud/ ; https://www.geeksforgeeks.org/cloud-computing/cloud-computing/. The BITAC table classification is partly not from GfG.*

**Previous MCQ questions:**
- **Which one is not a layer of cloud computing?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 131 (ET: N/A)], [Sonali, Janata and RAKUB AE (IT)/ AHME/ AME 2020 compact it 177 (ET: N/A)]*
- **Which one of the following is related to the services provided by cloud?** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 compact it 22 (ET: BIBM)]*
- **Service that generally focuses on the hardware following which one of the following services models?** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 compact it 24 (ET: BIBM)]*
- **Which service(s) is/are related with Cloud Computing?** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 259 (ET: N/A)]*
- **Which of the following is Cloud Platform by Microsoft?** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 261 (ET: N/A)]*

**Previous Written questions:**
- **A startup company wants to launch a new web application. They do not want to manage any underlying hardware, operating systems, or even the runtime environment; they only want to focus on writing and deploying their code. Based on your understanding of Cloud Service Models, which model (IaaS, PaaS, or SaaS) is most appropriate for them? Provide two real-world examples of platforms that provide this specific type of service.** [SO IT 25-07-2026]
- **6.11 A startup company wants to launch a new web application. They do not want to manage any underlying hardware, operating systems, or even the runtime environment; they only want to focus on writing and deploying their code. Based on your understanding of Cloud Service Models, which model (IaaS, PaaS, or SaaS) is most appropriate for them? Provide two real-world examples of platforms that provide this specific type of service.** *[Bangladesh Bank Senior Officer (IT), Grade-9 (Job ID-25104) 2024 (ET: N/A)]*
- **Describe SaaS, IaaS and PaaS.** *[Dhaka Mass Transit Company Limited (DMTCL) Assistant Engineer (ICT) 27.01.2023 compact it 476 (ET: N/A)]*
- **Explain IaaS, PaaS, and SaaS with respect to cloud computing.** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 (ET: BIBM)]*
- **(ক) Cloud Computing এর সার্ভিসগুলো লিখুন।** *[BPSC Assistant Programmer (ICT Ministry) 2021 compact it 770 (ET: N/A)]*
- **Software as a Service is SaaS, Platform as a Service is PaaS and Infrastructure as a Service is IaaS. Those are three types of Cloud services. In the following table, there are some Cloud services. Write the category of those:** *[BITAC Assistant Maintenance Engineer (ICT) 2021 compact it 819-820 (ET: BUET)]*
- **(c) What are the three types of services provided by the cloud?** *[BPSC (Security Services Division) Assistant Programmer 13.12.2021 compact it 888 (ET: N/A)]*
- **Write the three basic function of cloud services?** *[BOF Assistant Engineer (EEE/ME/CSE) 2021 compact it 922 (ET: N/A)]*
Going from IaaS to SaaS, the provider does more and the user controls less.

### Common exam traps & quick MCQ facts
- IaaS = hardware-focused; user manages OS. PaaS = developers' platform. SaaS = end-user apps.
- Only **IaaS** gives control of the operating system. In PaaS and SaaS the provider patches the OS.
- Heroku and Google App Engine are **PaaS**, not IaaS.
- AWS EC2 = IaaS; AWS Lambda = FaaS; Elastic Beanstalk = PaaS.
- Azure is Microsoft's cloud platform (all questions with "Microsoft cloud" -> Azure).
- Gmail, Google Docs, Dropbox, Zoom, Slack, Salesforce = SaaS.
- GfG growth figures (approximate): IaaS ~12%, PaaS ~32%, SaaS ~27%.
- SaaS needs the least technical knowledge; IaaS the most.
- Three basic cloud service types = IaaS, PaaS, SaaS (written "three basic functions" question).
- Serverless is not "no servers"; the provider simply manages them.
- Hotel/house/land analogy: SaaS hotel, PaaS house, IaaS land.

### How to answer the previous questions
- **"Describe/Explain IaaS, PaaS, SaaS"** -> for each: definition, analogy, who manages what, 2 examples, one use case. Add the comparison table.
- **"Startup, no hardware/OS/runtime -> which model + 2 examples"** -> PaaS; Google App Engine, Heroku; explain provider handles infrastructure and runtime.
- **"Classify services in the table (BITAC)"** -> apply the rule: ready apps = SaaS; code platforms = PaaS; raw servers = IaaS; state your reasoning for mixed ones like Azure/AWS.
- **"Write the cloud services / three types / three basic functions"** -> list IaaS, PaaS, SaaS with one line each.
- **MCQ "not a layer of cloud computing"** -> pick the option that is not IaaS/PaaS/SaaS.
- **MCQ "services related to cloud"** -> IaaS, PaaS, SaaS (choose "all").
- **MCQ "hardware-focused model"** -> IaaS.
- **MCQ "Microsoft cloud platform"** -> Azure.

*Source (GfG): SaaS, PaaS and IaaS; Cloud Computing Service & Deployment Model; Introduction to Cloud Computing — https://www.geeksforgeeks.org/software-engineering/difference-between-iaas-paas-and-saas/ ; https://www.geeksforgeeks.org/cloud-computing/types-of-cloud/ ; https://www.geeksforgeeks.org/cloud-computing/cloud-computing/. The BITAC table classification is partly not from GfG.*

**Previous MCQ questions:**
- **Which one is not a layer of cloud computing?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / AE (IT)/ AME 25.10.2021 compact it 131 (ET: N/A)], [Sonali, Janata and RAKUB AE (IT)/ AHME/ AME 2020 compact it 177 (ET: N/A)]*
- **Which one of the following is related to the services provided by cloud?** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 compact it 22 (ET: BIBM)]*
- **Service that generally focuses on the hardware following which one of the following services models?** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 compact it 24 (ET: BIBM)]*
- **Which service(s) is/are related with Cloud Computing?** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 259 (ET: N/A)]*
- **Which of the following is Cloud Platform by Microsoft?** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 261 (ET: N/A)]*

**Previous Written questions:**
- **A startup company wants to launch a new web application. They do not want to manage any underlying hardware, operating systems, or even the runtime environment; they only want to focus on writing and deploying their code. Based on your understanding of Cloud Service Models, which model (IaaS, PaaS, or SaaS) is most appropriate for them? Provide two real-world examples of platforms that provide this specific type of service.** [SO IT 25-07-2026]
- **6.11 A startup company wants to launch a new web application. They do not want to manage any underlying hardware, operating systems, or even the runtime environment; they only want to focus on writing and deploying their code. Based on your understanding of Cloud Service Models, which model (IaaS, PaaS, or SaaS) is most appropriate for them? Provide two real-world examples of platforms that provide this specific type of service.** *[Bangladesh Bank Senior Officer (IT), Grade-9 (Job ID-25104) 2024 (ET: N/A)]*
- **Describe SaaS, IaaS and PaaS.** *[Dhaka Mass Transit Company Limited (DMTCL) Assistant Engineer (ICT) 27.01.2023 compact it 476 (ET: N/A)]*
- **Explain IaaS, PaaS, and SaaS with respect to cloud computing.** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 (ET: BIBM)]*
- **(ক) Cloud Computing এর সার্ভিসগুলো লিখুন।** *[BPSC Assistant Programmer (ICT Ministry) 2021 compact it 770 (ET: N/A)]*
- **Software as a Service is SaaS, Platform as a Service is PaaS and Infrastructure as a Service is IaaS. Those are three types of Cloud services. In the following table, there are some Cloud services. Write the category of those:** *[BITAC Assistant Maintenance Engineer (ICT) 2021 compact it 819-820 (ET: BUET)]*
- **(c) What are the three types of services provided by the cloud?** *[BPSC (Security Services Division) Assistant Programmer 13.12.2021 compact it 888 (ET: N/A)]*
- **Write the three basic function of cloud services?** *[BOF Assistant Engineer (EEE/ME/CSE) 2021 compact it 922 (ET: N/A)]*

---

## Cloud Storage, Cloud Database & Colocation (Data Center)

### What is cloud storage?
- Cloud storage is a method to save data on the internet instead of your own computer or hard drive. Data sits on **remote servers run by a provider**, reached over the internet. Examples: Google Drive, Dropbox, OneDrive, iCloud, Amazon S3.
- **Why used:** no hardware to buy, access from any device, easy sharing, automatic backup.
- **How it works (9 steps, GfG):**
  1. **Upload** files through a website or app (Google Drive, Dropbox).
  2. **Store** them in data centers with **many copies** in several places.
  3. **Access** from any device after login over the internet.
  4. **Sync** - a change on one device updates all devices.
  5. **Security** - encryption, login, optional two-factor authentication.
  6. **Backup and redundancy** - copies in many places stop data loss from one server failure.
  7. **Scalability** - buy a bigger plan any time.
  8. **Sharing and collaboration** - share a link; edit together in real time.
  9. **Disaster recovery** - copies in other locations survive fire, flood or hardware failure.

### Cloud storage models
| Model | Description | Typical users |
|---|---|---|
| Public | Third-party service on shared infrastructure (AWS, Google Cloud, Azure) | Startups, scalable business |
| Private | Dedicated to one organization | Banks, hospitals |
| Hybrid | Public + private mixed | Need balance of security and scale |
| Multi-cloud | Data spread over several providers | Performance and DR needs |
| Community | Shared by similar organizations | Government agencies, research |

### Types of storage
| Type | Idea | Use |
|---|---|---|
| Block | Raw disk-like volumes. The OS sees them as partitionable drives (a 1000 GB volume split into 800 GB + 200 GB) | Databases, fast apps |
| File | Shared folders, NAS; ready file system mapped as a drive letter | File sharing |
| Object | Objects uploaded to flat containers using HTTP (GET, PUT, POST, DELETE); all at the same level | Media, backups, logs (Amazon S3) |

### Architecture
- **Frontend layer:** apps, APIs, web dashboard, authentication and permissions.
- **Backend layer:** object, block and file storage plus **metadata** (names, sizes, access rules).
- **Control layer:** orchestration, monitoring, performance, lifecycle (auto archive and delete).
- **Network layer:** HTTPS and APIs move data; **CDN** caches data near users.

### Security
- **Encryption at rest and in transit.**
- **Access control:** MFA, role-based access control (RBAC).
- **Redundancy:** replication across data centers; provider disaster recovery.
- **Compliance and audits:** third-party checks, GDPR, HIPAA.
- **Secure sharing:** password-protected links, expiry dates.

### Popular services (GfG)
| Service | Free storage | Notes |
|---|---|---|
| Google Drive | 15 GB | Google Docs integration, real-time editing |
| Dropbox | 2 GB | Sync, version history |
| OneDrive | 5 GB | Built into Windows and Microsoft 365 |
| iCloud Drive | 5 GB | Apple devices |
| Amazon Drive | 5 GB (photos unlimited for Prime) | Prime members |

### Advantages and disadvantages
| Good | Bad |
|---|---|
| Pay only for use, no hardware | Needs internet and power |
| Easy sharing by link | Less physical control (data is remote) |
| Scale storage on demand | Slow internet = slow access |
| Auto backups, disaster recovery | Extra fees for transfer/overuse; support quality varies on free plans |
- **Pricing:** per GB-month or flat plan (GfG example: 100 GB about USD 1.99 to 10 a month). Data transfer may cost extra. **FinOps** = finance + DevOps to control cloud cost.

### Cloud storage vs traditional storage (exam table)
| Point | Cloud storage | Traditional storage |
|---|---|---|
| Location | Remote provider servers | Local hardware (HDD, SSD, USB) |
| Maintenance | Provider does it | Manual, by user |
| Access speed | Depends on network | Fast, no internet needed |
| Sharing | Easy, dynamic, by link | Needs physical media |
| Reliability | High, quick recovery | Needs big setup |
| Cost | Pay-as-you-go | Buy hardware up front |
| Scalability | Instant | Buy more disks |
| Security | Many security tools built in | Exposed to malware if unmanaged |
| Examples | Dropbox, Amazon Drive | HDD, SSD, USB |

### Cloud database
- A cloud database is a database **built, hosted and used through cloud infrastructure**. It gives scalability, flexibility and lower cost.
- **DBaaS (Database as a Service)** = self-service, on-demand managed database. Provider does setup, patching, backups and failover. You pay per use and use it through APIs.
- **Features:** auto scaling (no downtime), high availability (replication), automatic failover, caching, regular updates, many engines (MySQL, PostgreSQL, MongoDB), pay-as-you-go.
- **Who uses it:** SaaS providers, data analysts, startups, SMEs, large enterprises.
- **Examples:** Amazon RDS, Amazon Aurora, DynamoDB (NoSQL), Google Cloud SQL, BigQuery, Azure SQL Database, MongoDB Atlas, Snowflake, Oracle Autonomous DB.
- **Pros:** automatic scaling, high availability, automatic backups, provider tuning, many engines. **Cons:** shared resources can slow down, less customisation, hidden costs, hard and slow to move large data between providers.

| Parameter | DBaaS | IaaS | PaaS |
|---|---|---|---|
| Scalability | Automatic | Manual | Automatic |
| Setup complexity | Low | High | Medium |
| Provider handles | The database | Physical infrastructure | Platform, networking |
| User handles | Very little | A lot | Application development |

- **Short answer for "Describe cloud-based database briefly":** database hosted on a provider's cloud, used through internet/API, managed by the provider (DBaaS), pay-per-use, auto scale and backup; examples Amazon RDS, Google Cloud SQL.

### Colocation and disaster recovery (MCQ)
- **Colocation** = you rent space, power, cooling and network in someone's data center but bring **your own hardware**. (Not from GfG.)
- **Colocation for DR:** keep a backup site in another region so a flood, fire or power cut at the main site does not stop service. Common reasons to choose colocation instead of building a new data center: **lower cost, ready facility, geographic separation, reliable power and network, faster set-up.**
- MCQ: "Which is NOT a common reason to choose colocation for DR instead of building a new data center?" -> **Full control of hardware** (key answer; the exact colocation reasoning is **not from GfG** (verify)).
- Cloud DR uses **geo-redundant** data centers; if one site fails, another continues. Geographic redundancy and replication keep data available after a regional disaster.

| | **Object storage** | **Block storage** | **File storage** |
|---|---|---|
| Unit | an **object** = data + metadata + unique ID | fixed-size **blocks**, like a raw disk | **files in folders** |
| Accessed by | **HTTP REST API** | attached to a VM as a **drive** | network protocol (**NFS, SMB**) |
| Structure | **flat** — no real folders | none — the OS puts a filesystem on it | **hierarchical** |
| Edit in place? | **no** — rewrite the whole object | **yes** | yes |
| Scales to | **virtually unlimited** | limited by the volume | moderate |
| Best for | **backups, media, static websites, data lakes** | **databases, VM boot disks** | **shared drives**, legacy apps |
| Examples | **AWS S3**, Azure Blob | **AWS EBS**, Azure Disk | **AWS EFS**, Azure Files |

**Choose by the access pattern, which is what exams ask:** a **database needs block
storage**, because it must modify small pieces in place at low latency; **backups and media
want object storage**, because they are written once, read many times and must scale
without limit.

**Replication across data centres** is what gives cloud storage its famous durability — S3
quotes **99.999999999% (eleven nines)**, achieved by keeping copies in multiple
**availability zones**, so losing a disk, a rack or a whole building loses nothing.
**Durability** (will the data survive?) and **availability** (can I reach it right now?) are
deliberately different numbers.

**Storage classes** trade retrieval speed against price — **hot/standard** for frequent
access, **cool/infrequent** cheaper to store but dearer to read, and **archive (Glacier)**
cheapest of all but taking minutes to hours to restore.

**Colocation** is the different thing in this section: **you own the servers, the provider
rents you rack space, power, cooling and bandwidth.** It sits between on-premise and cloud —
you keep full hardware control and avoid building a data centre, but you get **no elasticity
and no pay-per-use**.
Users reach storage through an API. Data is stored in different formats and copied to other data centers for safety.

### Common exam traps & quick MCQ facts
- Three storage types: **block, file, object**. Object storage = Amazon S3, accessed over HTTP.
- File storage = NAS. Block storage = database volumes.
- DBaaS = managed database; examples Amazon RDS, Cloud SQL, Azure SQL, MongoDB Atlas.
- Cloud storage needs internet; traditional storage does not.
- Free sizes: Google Drive 15 GB; OneDrive and iCloud 5 GB; Dropbox 2 GB.
- Encryption at rest = stored data; in transit = moving data.
- Colocation = your hardware in someone else's facility.
- Geo-redundancy = copies in different regions.
- CDN caches data close to users.
- MFA and RBAC are the main access controls.

### How to answer the previous questions
- **"Colocation not a reason for DR" (MCQ)** -> pick the option about full control of hardware; the others (cost, ready facility, location, power) are valid reasons.
- **"What is cloud computing? Why used? Cloud vs traditional storage"** -> definition + reasons (cost, scale, access) + the comparison table above.
- **"Describe cloud-based database briefly"** -> definition, DBaaS, features, examples, pros/cons.

*Source (GfG): What is Cloud Storage; Difference between Cloud Storage and Traditional Storage; Overview of Database as a Service; Top 10 Cloud Databases; Data Backup and Disaster Recovery — https://www.geeksforgeeks.org/devops/storage-systems-in-cloud/ ; https://www.geeksforgeeks.org/dbms/difference-between-cloud-storage-and-traditional-storage/ ; https://www.geeksforgeeks.org/software-engineering/overview-of-database-as-a-service/ ; https://www.geeksforgeeks.org/blogs/cloud-databases/ ; https://www.geeksforgeeks.org/cloud-computing/what-is-data-backup-and-disaster-recovery/. The colocation definition and reasoning are not from GfG (GfG has no colocation page; DR geo-redundancy idea from its failover/HA pages).*

**Previous MCQ questions:**
- **Which of these is not a common reason businesses choose to go with a data center colocation service for disaster recovery instead of building a new data center?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 114 (ET: N/A)]*

**Previous Written questions:**
- **What is cloud computing? Why is it used? State the difference between cloud storage and traditional storage.** *[Combined Bank Officer (IT) 09.05.2026 debug it (ET: N/A)]*
- **Describe the cloud base database briefly.** *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 compact it 677 (ET: N/A)]*
Users reach storage through an API. Data is stored in different formats and copied to other data centers for safety.

### Common exam traps & quick MCQ facts
- Three storage types: **block, file, object**. Object storage = Amazon S3, accessed over HTTP.
- File storage = NAS. Block storage = database volumes.
- DBaaS = managed database; examples Amazon RDS, Cloud SQL, Azure SQL, MongoDB Atlas.
- Cloud storage needs internet; traditional storage does not.
- Free sizes: Google Drive 15 GB; OneDrive and iCloud 5 GB; Dropbox 2 GB.
- Encryption at rest = stored data; in transit = moving data.
- Colocation = your hardware in someone else's facility.
- Geo-redundancy = copies in different regions.
- CDN caches data close to users.
- MFA and RBAC are the main access controls.

### How to answer the previous questions
- **"Colocation not a reason for DR" (MCQ)** -> pick the option about full control of hardware; the others (cost, ready facility, location, power) are valid reasons.
- **"What is cloud computing? Why used? Cloud vs traditional storage"** -> definition + reasons (cost, scale, access) + the comparison table above.
- **"Describe cloud-based database briefly"** -> definition, DBaaS, features, examples, pros/cons.

*Source (GfG): What is Cloud Storage; Difference between Cloud Storage and Traditional Storage; Overview of Database as a Service; Top 10 Cloud Databases; Data Backup and Disaster Recovery — https://www.geeksforgeeks.org/devops/storage-systems-in-cloud/ ; https://www.geeksforgeeks.org/dbms/difference-between-cloud-storage-and-traditional-storage/ ; https://www.geeksforgeeks.org/software-engineering/overview-of-database-as-a-service/ ; https://www.geeksforgeeks.org/blogs/cloud-databases/ ; https://www.geeksforgeeks.org/cloud-computing/what-is-data-backup-and-disaster-recovery/. The colocation definition and reasoning are not from GfG (GfG has no colocation page; DR geo-redundancy idea from its failover/HA pages).*

**Previous MCQ questions:**
- **Which of these is not a common reason businesses choose to go with a data center colocation service for disaster recovery instead of building a new data center?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 114 (ET: N/A)]*

**Previous Written questions:**
- **What is cloud computing? Why is it used? State the difference between cloud storage and traditional storage.** *[Combined Bank Officer (IT) 09.05.2026 debug it (ET: N/A)]*
- **Describe the cloud base database briefly.** *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 compact it 677 (ET: N/A)]*

---

## Distributed, Cluster & Grid Computing (with MapReduce)

### Centralized vs distributed computing
- **Centralized computing:** one powerful central computer (mainframe or server) does all the processing and storage. Users connect through "dumb" terminals that only show input and output. (Definition and example are **not from GfG**.)
- **Distributed computing:** a network of **independent computers** that work together to finish a common task. Processing and storage are spread over many devices instead of one place.

| Point | Centralized | Distributed |
|---|---|---|
| Idea | One central computer does all work | Many independent computers work together on one task |
| Control | One boss machine | No single boss; peers cooperate |
| Failure | Single point of failure | Other nodes keep working if one fails |
| Scalability | Limited (buy a bigger machine: vertical) | Add nodes easily (horizontal) |
| Cost | Expensive big machine | Cheaper commodity machines |
| Security | Easier to protect one place | Harder, every node must be protected |
| Example | Old mainframe with dumb terminals | Web services, cloud, online games, Hadoop |

### Distributed computing in detail
- **Definition:** a network of independent computers (nodes) that communicate over a network and coordinate to complete a common task by sharing parallel processing. Each node has its own processor and may manage its own data.
- **Key components:** (1) devices/systems (nodes), (2) network for communication, (3) resource management (allocates shared CPU, storage, network).
- **Architecture:** usually peer-to-peer; a node can be both client and server.
- **Characteristics:**
  - **Multiple devices** share processing and storage.
  - **Shared resources:** CPU, memory, storage are pooled.
  - **Horizontal scaling:** add more nodes instead of upgrading one machine.
  - **Concurrency:** many parts run at the same time.
  - **Transparency (idea):** the user sees one system, not many machines.
- **Features / benefits (bangla "বৈশিষ্ট্য ও সুবিধা"):**
  - **Scalability** - add nodes easily.
  - **Fault tolerance / reliability** - other nodes continue if one fails.
  - **Resource sharing** - CPU, memory and storage are shared.
  - **Cost-effective** - use normal hardware instead of an expensive supercomputer.
  - **High speed** - the load is divided among many nodes.
  - **Flexibility** - configuration adapts to new needs.
- **Disadvantages:** complex to manage; security must be applied on every node; network delay and limited data-transfer rate; partial failures and concurrency are hard; results may be slower than a centralized system for tasks needing constant feedback.
- **Examples / applications:** web services over many servers, multiplayer games, cloud platforms, peer-to-peer file sharing, microservices, big data with Apache Hadoop.

### Cluster computing
- Two or more **homogeneous** (same type) computers joined as **one unified system**, usually by a fast **LAN**, in one place.
- A central server does scheduling; nodes cannot leave on their own.
- **Good:** easy to manage (same type), high performance by pooling, redundancy and fault tolerance.
- **Bad:** limited scalability (one location), costly identical hardware.
- **Use:** web/application servers (WebLogic), databases, high-performance computing.

### Grid computing
- A network of **homogeneous or heterogeneous** computers in **different locations** that share **unused** power to solve big problems.
- Connected by internet/slower networks; decentralized; nodes join voluntarily and work as autonomous machines.
- **Good:** very scalable, uses existing idle resources (cost efficient), flexible with mixed hardware and OS.
- **Bad:** hard to manage diverse machines, performance varies with hardware and network latency.
- **Use:** weather forecasting, drug discovery, predictive modelling, simulations, scientific projects.

### Cluster vs grid (exam table)
| Aspect | Cluster | Grid |
|---|---|---|
| Nodes | Homogeneous | Homogeneous or heterogeneous |
| Location | Close together | Geographically spread |
| Network | Fast LAN | Internet / slow links |
| Topology / control | Centralized | Decentralized |
| Scheduling | Central server controls | Independent nodes |
| Resources | Dedicated to the same task | Contributed spare (unused) capacity |
| Function | Acts as one single system | Autonomous nodes |
| Examples | WebLogic, databases | Simulations, prediction models |

### Distributed vs grid vs cloud (quick)
- Grid is a **special form of distributed computing** for large tasks with **heterogeneous** systems across locations. Distributed is broader (any independent computers, cloud, games).
- Cloud computing is a **service model** (rent resources over internet); it uses distributed computing and virtualization inside the data center.

### MapReduce (used for the "green, red, yellow, blue" question)
- MapReduce is a framework to write applications that run huge data **in parallel** on a **large cluster of commodity (normal) hardware**, reliably.
- **Phases:**
  1. **Map:** input is key-value pairs (k, v). Each mapper reads its part and outputs new (k', v') pairs.
  2. **Shuffle & sort:** same keys are grouped: (key, [values]).
  3. **Reduce:** reducer takes (k, v[]) and combines the values of each key into the final result.
  4. **Combine (optional):** small local reduce on each mapper to cut shuffle traffic and speed things up.
- **GfG numerical example (MovieLens):** ratings lines `196:242`, `186:302`, `196:377`, `244:51`, `166:346`, `186:274`, `186:265` (user:movie). After map, shuffle & sort groups by user: `166:346`; `186:302,274,265`; `196:242,377`; `244:51`. The reducer then aggregates per user (e.g. counts).
- **Design for the colours question (design is not from GfG; the phases are):**
  - Input: a big list like `green, red, yellow, blue, green, red, ...` split across several servers (parallel).
  - **Map:** each server emits `(green,1) (red,1) ...` for every colour it sees.
  - **Shuffle:** collect `green:[1,1,1]`, `red:[1,1]`, `yellow:[1]`, `blue:[1,1]`.
  - **Reduce:** add the numbers -> `green=3, red=2, yellow=1, blue=2`.
  - Write: input splitter, mappers (one per server), shuffle/sort, reducers, output store.
- **Mini code (word-count style, concept only):**
```python
def mapper(line):
    for word in line.split():
        yield word, 1          # emit (colour, 1)

def reducer(word, counts):
    yield word, sum(counts)    # add all 1s for that colour
```
- **Uses:** word count, log analysis, web indexing, ETL, recommendation and data mining. **Advantages:** simple abstraction, good for batch jobs, fault tolerant, scalable, works with HDFS. **Limits:** not real-time, hard to express complex flows, hard to debug, high disk latency in shuffle.

| Phase | What happens | Runs |
|---|---|---|
| **Split** | the input is divided into blocks (HDFS default **128 MB**) | — |
| **Map** | each mapper turns its block into **key-value pairs** | **in parallel**, on many machines |
| **Shuffle & sort** | all values for the **same key** are gathered onto one reducer | across the **network** |
| **Reduce** | each key's list is aggregated into the final value | in parallel, per key |

**The idea that makes it work is "move the computation to the data, not the data to the
computation".** Each mapper runs **on the machine that already holds its block**, so
terabytes are never shipped across the network — only the much smaller intermediate pairs
are, during shuffle. That is also why **shuffle is usually the bottleneck**.

**Word count is the canonical example** because it shows both halves: mapping is trivially
parallel, reducing needs all occurrences of a word in one place.

**Related terms:** **Hadoop** is the framework, **HDFS** its distributed file system (with
**3× replication** for fault tolerance), and **YARN** the resource manager. **Apache Spark**
has largely replaced MapReduce because it keeps intermediate data **in memory** instead of
writing it to disk between stages, making it far faster for iterative work.

**Distributed vs cluster vs grid:** a **cluster** is tightly coupled, usually identical
machines on **one LAN** under one administration; a **grid** is **geographically scattered,
heterogeneous** machines across administrative domains; **distributed computing** is the
umbrella term for both.
Mappers work in parallel on parts of the data. Shuffle groups keys and the reducer gives the final answer.

### Common exam traps & quick MCQ facts
- Cluster = **homogeneous**, LAN, one location, central control. Grid = **heterogeneous allowed**, internet, spread out, decentralized.
- Grid uses **unused** (idle) resources; cluster nodes are **dedicated**.
- Cluster acts as a **single system**; grid nodes are **autonomous**.
- Cluster examples: WebLogic, databases. Grid examples: simulations, prediction models.
- MapReduce phases in order: **Map -> Shuffle & Sort -> Reduce** (Combine optional).
- Map output = (k', v'); shuffle output = (k, v[]); reduce output = final aggregated result.
- MapReduce is for **batch** big data, not real-time.
- Centralized = single point of failure; distributed = fault tolerant.
- Distributed scales **horizontally** (add nodes).
- Hadoop (HDFS + MapReduce) is the common distributed big-data example.

### How to answer the previous questions
- **"Define distributed and centralized computing with example" (Bangla)** -> give both definitions, the comparison table, and examples (mainframe terminals vs web/cloud/Hadoop).
- **"Difference between cluster and grid computing"** -> definitions, the 8-row table, one advantage/disadvantage line each.
- **"Design a system with green/red/yellow/blue data using MapReduce on distributed servers"** -> draw the mapper -> shuffle -> reducer diagram, then show the (colour,1) emission and the counts result.
- **"Distributed processing: features and benefits" (Bangla)** -> use the characteristics and benefits lists above (scalability, fault tolerance, resource sharing, cost, speed).

*Source (GfG): Difference between Grid Computing and Cluster Computing; Distributed Computing vs Grid Computing; Map Reduce and its Phases; What is Distributed Computing; Advantages and Disadvantages of Distributed Systems — https://www.geeksforgeeks.org/computer-networks/difference-between-grid-computing-and-cluster-computing/ ; https://www.geeksforgeeks.org/system-design/distributed-computing-vs-grid-computing/ ; https://www.geeksforgeeks.org/big-data/mapreduce-understanding-with-real-life-example/ ; https://www.geeksforgeeks.org/devops/what-is-distributed-computing/ ; https://www.geeksforgeeks.org/computer-networks/advantages-and-disadvantages-of-distributed-systems/. Centralized computing, the colour-count design and the mini code are not from GfG.*

**Previous Written questions:**
- **(ক) উদাহরণসহ distributed এবং centralized computing -এর সংজ্ঞা লিখুন।** *[প্রাসঙ্গিক টেকনিক্যাল, বিষয় কোড: ১০৫, মান: ৮০ - পাসপোর্ট অফিস সহকারী প্রোগ্রামার এক্সাম: ২০২৪]*
- **Difference between cluster computing and grid computing.** *[BDCCL Assistant Manager (Cloud) 14.10.2022 compact it 750 (ET: N/A)]*
- **Imagine data in a system is green, red, yellow and blue in the system using distributed server in parallel. Design the system using reduce map.** *[BDCCL Assistant Manager (Cyber Security) 14.10.2022 compact it 755 (ET: N/A)]*
- **(খ) Distributed processing কী? উহার বৈশিষ্ট্য ও সুবিধাগুলো লিখুন।** *[16th NTRCA Lecturer (ICT) (ICT): 2019 compact it 1094 (ET: N/A)]*
Mappers work in parallel on parts of the data. Shuffle groups keys and the reducer gives the final answer.

### Common exam traps & quick MCQ facts
- Cluster = **homogeneous**, LAN, one location, central control. Grid = **heterogeneous allowed**, internet, spread out, decentralized.
- Grid uses **unused** (idle) resources; cluster nodes are **dedicated**.
- Cluster acts as a **single system**; grid nodes are **autonomous**.
- Cluster examples: WebLogic, databases. Grid examples: simulations, prediction models.
- MapReduce phases in order: **Map -> Shuffle & Sort -> Reduce** (Combine optional).
- Map output = (k', v'); shuffle output = (k, v[]); reduce output = final aggregated result.
- MapReduce is for **batch** big data, not real-time.
- Centralized = single point of failure; distributed = fault tolerant.
- Distributed scales **horizontally** (add nodes).
- Hadoop (HDFS + MapReduce) is the common distributed big-data example.

### How to answer the previous questions
- **"Define distributed and centralized computing with example" (Bangla)** -> give both definitions, the comparison table, and examples (mainframe terminals vs web/cloud/Hadoop).
- **"Difference between cluster and grid computing"** -> definitions, the 8-row table, one advantage/disadvantage line each.
- **"Design a system with green/red/yellow/blue data using MapReduce on distributed servers"** -> draw the mapper -> shuffle -> reducer diagram, then show the (colour,1) emission and the counts result.
- **"Distributed processing: features and benefits" (Bangla)** -> use the characteristics and benefits lists above (scalability, fault tolerance, resource sharing, cost, speed).

*Source (GfG): Difference between Grid Computing and Cluster Computing; Distributed Computing vs Grid Computing; Map Reduce and its Phases; What is Distributed Computing; Advantages and Disadvantages of Distributed Systems — https://www.geeksforgeeks.org/computer-networks/difference-between-grid-computing-and-cluster-computing/ ; https://www.geeksforgeeks.org/system-design/distributed-computing-vs-grid-computing/ ; https://www.geeksforgeeks.org/big-data/mapreduce-understanding-with-real-life-example/ ; https://www.geeksforgeeks.org/devops/what-is-distributed-computing/ ; https://www.geeksforgeeks.org/computer-networks/advantages-and-disadvantages-of-distributed-systems/. Centralized computing, the colour-count design and the mini code are not from GfG.*

**Previous Written questions:**
- **(ক) উদাহরণসহ distributed এবং centralized computing -এর সংজ্ঞা লিখুন।** *[প্রাসঙ্গিক টেকনিক্যাল, বিষয় কোড: ১০৫, মান: ৮০ - পাসপোর্ট অফিস সহকারী প্রোগ্রামার এক্সাম: ২০২৪]*
- **Difference between cluster computing and grid computing.** *[BDCCL Assistant Manager (Cloud) 14.10.2022 compact it 750 (ET: N/A)]*
- **Imagine data in a system is green, red, yellow and blue in the system using distributed server in parallel. Design the system using reduce map.** *[BDCCL Assistant Manager (Cyber Security) 14.10.2022 compact it 755 (ET: N/A)]*
- **(খ) Distributed processing কী? উহার বৈশিষ্ট্য ও সুবিধাগুলো লিখুন।** *[16th NTRCA Lecturer (ICT) (ICT): 2019 compact it 1094 (ET: N/A)]*

---

## Supervised, Unsupervised & Reinforcement Learning

### What is machine learning learning from?
Machine learning (ML) is a part of AI. GfG: ML lets systems "learn from data, identify patterns and make decisions with minimal human intervention." The three main ways of learning are supervised, unsupervised and reinforcement learning.

**One-line memory:**
- **Supervised** = learning **with a teacher** (answers given).
- **Unsupervised** = learning **without a teacher** (find groups yourself).
- **Reinforcement** = learning **by trial and error** (rewards and punishments, like training a dog with treats).

**Analogy — learning fruits:**
- Supervised: a parent shows a child 100 pictures and says "apple", "banana" for each. Later the child names a new fruit.
- Unsupervised: the child gets a basket of unknown fruits and sorts them into piles by colour and shape, without names.
- Reinforcement: the child tries tasting; sweet ones give a good feeling (reward), sour ones a bad one (penalty); over time the child learns which to pick.

### Supervised learning
- The model learns from **labelled data**. Every input already has the correct answer attached. It works like a teacher checking the student.
- The model learns a rule `y = f(x)` and then predicts the answer for new, unseen data.
- Two problem types:
  - **Classification:** the answer is a category (spam / not spam, diabetic / not diabetic).
  - **Regression:** the answer is a number (house price, stock price).
- Algorithms: Logistic Regression, Linear Regression, Decision Tree, Random Forest, KNN, Naive Bayes, SVM, Neural Networks.
- Examples: spam filter, medical diagnosis, fraud detection, stock forecast.
- Drawback: labelling large data costs time and money.
- **Exam trick:** "Given patient features with known diabetic / not-diabetic labels" → **supervised**, because labels exist and the output is a class.

#### How supervised learning works — steps
1. Collect labelled data: (features x, label y), e.g. (glucose=180, BMI=32, age=50) → "diabetic".
2. Split into **training set** and **test set** (e.g. 80% / 20%).
3. Choose an algorithm (e.g. Decision Tree).
4. **Train**: the algorithm adjusts itself so its predictions match the labels.
5. **Test**: measure accuracy on the unseen test set.
6. **Predict** for new patients.

#### Worked example — classification vs regression
| Question | Output | Type |
|---|---|---|
| Is this email spam? | Yes / No | Classification |
| Will this loan default? | Default / No default | Classification |
| What will this flat's rent be? | 25,000 Tk | Regression |
| Tomorrow's temperature? | 31.5 °C | Regression |

Rule: **category → classification; continuous number → regression.**

### Unsupervised learning
- The data has **no labels**. The model finds hidden structure by itself. No teacher.
- Three types:
  - **Clustering:** group similar items (K-Means, DBSCAN, Hierarchical).
  - **Association rule learning:** find items that go together (Apriori, FP-Growth).
  - **Dimensionality reduction:** keep fewer features but the same information (PCA, ICA, Autoencoders).
- Examples: customer segmentation, anomaly detection, market basket analysis.
- Drawback: results are hard to check because there is no "right answer".
- **Exam trick:** "class labels of the training set are unknown" → **clustering** (unsupervised).

#### Worked example — customer segmentation
A supermarket has data (monthly spend, visits per month) for 10,000 customers, **without** any labels. K-Means with k=3 finds three groups: "high spend, frequent", "low spend, frequent", "high spend, rare". Marketing then names and targets each group. Nobody told the algorithm these groups existed.

### Supervised vs unsupervised classification (data mining wording)
- **Supervised classification**: classes are known in advance and training examples are labelled → the model learns to assign new items to these classes. Example: classify bank loan applicants as "safe" or "risky" using past labelled loans.
- **Unsupervised classification (= clustering)**: classes are **not** known; the algorithm forms groups by similarity. Example: group news articles by topic without predefined topics.

### Data mining (needed for the BPSC question)
- **Definition (GfG):** Data mining is the process of **discovering useful patterns and insights from large amounts of data**. It is often a synonym for **KDD (Knowledge Discovery from Data / in Databases)**.
- **KDD process steps (GfG):**
  1. **Selection** — pick relevant data.
  2. **Pre-processing** — clean data, handle missing values, integrate sources.
  3. **Transformation** — convert to a mining-friendly format.
  4. **Data mining** — apply clustering, classification, association rules, anomaly detection.
  5. **Interpretation** — visualise and understand patterns.
  6. **Evaluation** — check the knowledge is useful and accurate.
  7. **Deployment** — use it for decisions.
- Data mining uses **both** supervised (classification, regression) and unsupervised (clustering, association) techniques.

### Reinforcement learning (RL)
- GfG: "RL is a branch of machine learning that focuses on how agents can learn to make decisions through **trial and error** to maximize **cumulative rewards**."
- An **agent** acts in an **environment**. It gets a **reward** for good actions and a **penalty** for bad ones.
- Main goal of RL: **learn the best actions (policy) by trial and error** to maximise long-term (cumulative) reward.
- Key terms:

| Term | Meaning |
|---|---|
| Agent | The decision maker |
| Environment | The world the agent lives in |
| State | Current situation |
| Action | A move the agent can make |
| Reward | Feedback after an action |
| Policy | Rule that maps state → action |
| Value function | Long-term benefit of a state |
| Model | Agent's simulation of the environment, used for planning |

**Four pillars of RL (GfG):** Policy, Reward signal, Value function, Model. Self-driving car example: policy = "if pedestrian detected, stop"; reward = fewer collisions, less travel time; value = skipping a risky overtake for long-term safety; model = predicting other cars' movement.

- Working loop: observe state → choose action by policy → environment gives new state and reward → agent updates its knowledge → repeat. It must balance **exploration** (try new things) and **exploitation** (use what is known). A common rule is **epsilon-greedy**: with probability ε pick a random action, otherwise the best known one.
- The problem is modelled as a **Markov Decision Process (MDP)** — the future depends only on the **current** state and action, not on the full history.
- **Q-learning update:** `Q(s,a) = Q(s,a) + α [ r + γ · max Q(s',a') − Q(s,a) ]` where s = current state, a = action, r = reward, s' = next state, α = learning rate, γ = discount factor (how much future rewards count).

#### Worked example — one Q-learning update
Q(s,a) = 0, α = 0.1, γ = 0.9, reward r = 10, best Q in next state = 5.
- Target = r + γ × maxQ(s') = 10 + 0.9 × 5 = 14.5
- Error = 14.5 − 0 = 14.5
- New Q(s,a) = 0 + 0.1 × 14.5 = **1.45**
The Q-value moves a little (α = 10%) towards the target each time.

- Algorithms: Q-learning, SARSA, Deep Q-Network (DQN).
- Types of reinforcement (GfG): **positive** (add a reward — strengthens behaviour) and **negative** (remove/avoid something unpleasant — also strengthens behaviour). Negative reinforcement is **not** punishment.
- **Online RL** learns by live interaction; **offline RL** learns only from a fixed, pre-collected dataset (useful when live trials are costly or dangerous).
- Uses: games (chess, Go, AlphaGo), robots, self-driving cars, traffic-signal control, industrial process control, personalised training.
- Advantages (GfG): solves sequential decision problems; adapts in real time; **needs no labelled data**; finds strategies humans never thought of; handles uncertainty.
- Weak points (GfG): needs lots of computing, reward design is hard (bad reward → strange behaviour), overkill for simple problems, hard to debug, exploration–exploitation tuning.

### Full comparison

| Point | Supervised | Unsupervised | Reinforcement |
|---|---|---|---|
| Data | Labelled | Unlabelled | No fixed data; experience from environment |
| Supervision | External supervision (teacher) | None | None; learns from feedback |
| Feedback | Correct answer | None | Reward / penalty (often delayed) |
| Problem | Classification, regression | Clustering, association, dim. reduction | Sequential decisions |
| Goal | Predict accurately | Find hidden patterns | Maximise total reward |
| Algorithms | SVM, Decision Tree, NN | K-Means, PCA, Autoencoders | Q-learning, DQN, SARSA |
| Example | Spam filter, medical diagnosis | Customer groups, anomaly detection | Robot, game AI, self-driving car |

**When to choose (GfG):** labelled data available → supervised; only unlabelled data, want structure → unsupervised; an agent must make a sequence of decisions in a dynamic environment → reinforcement.

### Two more learning types (good for "other" questions)
- **Semi-supervised:** small labelled data + large unlabelled data. Used when labelling is costly (e.g. a few hundred labelled X-rays + thousands unlabelled).
- **Self-supervised:** the model makes its own labels from raw data (BERT, GPT pre-training: hide a word and predict it).

### Deep learning (for the RL/DL/FL question)
- Deep learning = ML using **neural networks with many hidden layers**; trained by **backpropagation + gradient descent** on large (usually central) datasets. It can be used **inside** supervised, unsupervised or RL (e.g. DQN = RL + deep network). Uses: image recognition, speech, translation, ChatGPT.

### Federated learning (from the RL / DL / FL question)
- Model is trained **on each user's device**. Only the model updates go to a central server. Raw data never leaves the device.
- Steps: (1) devices download the model, (2) train locally, (3) send encrypted updates, (4) server **aggregates** them into a better model.
- Good: privacy, less data transfer, uses diverse data. Bad: network delay, different devices, uneven data quality.
- Types: horizontal (same features, different samples) and vertical (same samples, different features). Example: Google keyboard (Gboard).

#### RL vs DL vs FL

| Point | Reinforcement Learning | Deep Learning | Federated Learning |
|---|---|---|---|
| Learning mechanism | Trial and error with rewards | Many-layer neural network, backpropagation | Local training + server aggregation |
| Data usage | No fixed dataset; generated by interaction | Large central labelled/unlabelled dataset | Data stays distributed on devices |
| Main goal | Best policy (max reward) | Learn complex patterns/features | Train a shared model with privacy |
| Applications | Games, robots, self-driving | Vision, speech, NLP, LLMs | Mobile keyboard prediction, hospitals sharing models |

### Code sketch (Python scikit-learn, not from GfG)

```python
from sklearn.tree import DecisionTreeClassifier
from sklearn.cluster import KMeans

X = [[180, 32], [90, 22], [200, 35], [85, 20]]   # glucose, BMI
y = [1, 0, 1, 0]                                 # 1 = diabetic (labels)

clf = DecisionTreeClassifier().fit(X, y)         # supervised: uses y
print(clf.predict([[190, 30]]))                  # -> [1]

km = KMeans(n_clusters=2, n_init=10).fit(X)      # unsupervised: no y
print(km.labels_)                                # e.g. [1 0 1 0] (group ids)
```
- Line 4–5: features and labels. Line 7: `fit(X, y)` — supervised training needs **both**. Line 8: predicts class 1 (diabetic).
- Line 10: `fit(X)` — clustering gets **only X**. The output is group numbers, not names.

![Types of machine learning: supervised learning splits into classification and regression, unsupervised learning splits into clustering, dimension reduction and association rule learning, and reinforcement learning stands on its own](../images/ml-types-gfg.webp)

*The three families, and **the thing that separates them is what the data looks like**. **Supervised** learning gets **labelled data** — every example comes with its right answer — and splits by what it predicts: **classification** for a category (spam / not spam) and **regression** for a number (tomorrow's price). **Unsupervised** learning gets **no labels at all** and must find structure by itself: **clustering** (group similar customers), **dimension reduction** (PCA — fewer features, same information) and **association rule learning** (people who buy bread also buy butter). **Reinforcement** learning has neither — an **agent learns by trial and error from rewards and penalties**, which is how game-playing and robotics work. Two exam traps live here: **clustering is unsupervised but classification is supervised** (both sort things into groups, but only one is told the groups in advance), and **semi-supervised** learning is the fourth case, with a few labels and a lot of unlabelled data. (Diagram: GeeksforGeeks, "Types of Machine Learning".)*
ML has three main branches. The branch depends on what feedback the learner gets: answers, nothing, or rewards.

![Reinforcement learning in ML: raw data feeds an environment, the agent and environment form a closed loop in which the agent acts and the environment returns a new state, and the output is the learned grouping](../images/reinforcement-learning-gfg.webp)

*The loop is the whole algorithm. The **agent** chooses an **action**; the **environment** returns a **new state** and a **reward or penalty**; the agent updates its **policy** and goes round again. Nobody ever tells it the correct action — it only ever learns from **consequences**, which is why RL is neither supervised nor unsupervised. The vocabulary to have ready: **agent, environment, state, action, reward, policy** (the strategy mapping state to action) and **value function** (expected future reward). The central difficulty is the **exploration vs exploitation trade-off** — try something new, or repeat what has worked? Delayed reward is the other hard part: in chess the only real reward comes at the end, so credit must be spread back over every earlier move. **Q-learning** is the classic algorithm and **Deep Q-Networks** the neural version; the famous demonstrations are **AlphaGo** and self-driving and robotic control. (Diagram: GeeksforGeeks, "What is Reinforcement Learning?".)*

### Common exam traps & quick MCQ facts
- Labels unknown → **unsupervised** (clustering). Labels known → **supervised**.
- Main goal of RL → **maximise cumulative reward** by learning the best policy through trial and error.
- RL is modelled as an **MDP**; Q-learning is **model-free** and **off-policy**; SARSA is **on-policy** (not from GfG).
- In Q-learning, α = learning rate, γ = **discount factor**.
- Classification = category output; regression = continuous output.
- K-Means, PCA, Apriori = unsupervised; SVM, Decision Tree, KNN, Naive Bayes = supervised.
- Negative reinforcement ≠ punishment; it strengthens behaviour by removing something bad.
- Exploration = try new actions; exploitation = use best known action.
- Data mining ≈ KDD; KDD starts with **selection** and **pre-processing**.
- Semi-supervised = little labelled + much unlabelled data.
- GPT/BERT pre-training is **self-supervised**.
- Federated learning keeps raw data **on the device**.

### How to answer the previous questions
- **"Main goal of reinforcement learning?"** (MCQ): learn the best policy by trial and error to **maximise cumulative reward**.
- **"Class labels of training data unknown — called?"** (MCQ): **unsupervised learning / clustering**.
- **"Supervised vs unsupervised (with examples)"**: definition of each + comparison table rows (data, feedback, problem, algorithms) + examples (spam filter vs customer segmentation).
- **"Define data mining; explain supervised and unsupervised classification"**: data mining definition + KDD steps + loan safe/risky example vs news-clustering example.
- **"Explain supervised, unsupervised & reinforcement learning" / "differentiate the three"**: one-line memory + analogy + full 3-column table.
- **"Explain reinforcement learning"**: definition, key terms table, loop diagram, MDP, Q-learning formula + worked update, applications.
- **"Explain RL, DL and FL; how do they differ"**: RL vs DL vs FL table (mechanism, data usage, applications).
- **"Diabetic patient labelled data — supervised or unsupervised?"**: "Supervised, because the training data has labels (diabetic / not) and we predict a class."
- **"Describe the following terms"** (BPSC): define each term in 2–3 lines using the key-terms table and the definitions above (ML, supervised, unsupervised, RL, agent, reward, policy, clustering).

*Source (GfG): supervised-vs-reinforcement-vs-unsupervised, what-is-reinforcement-learning, types-of-machine-learning, collaborative-learning-federated-learning, KDD Process in Data Mining — https://www.geeksforgeeks.org/machine-learning/supervised-vs-reinforcement-vs-unsupervised/, https://www.geeksforgeeks.org/machine-learning/what-is-reinforcement-learning/, https://www.geeksforgeeks.org/dbms/kdd-process-in-data-mining/. Fruit analogy, Q-learning numeric example, scikit-learn code, on/off-policy note and the RL/DL/FL table layout are (not from GfG).*

**Previous MCQ questions:**
- **What is the main goal of reinforcement learning?** *[Combined Bank Officer (IT) 04.10.2024 compact it 13 (ET: BIBM)]*
- **If the class levels of training data set are unknown in machine learning, then it is called:** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 172 (ET: N/A)]*

**Previous Written questions:**
- **(a) Describe the following terms: 3** *[Bangladesh Public Service Commission Ministry of Power, Energy and Mineral Resources Assistant Maintenance Engineer; Date: 30 May, 2025 Exam Taker: BPSC; Written [bitbox it book 69]]*
- **What is the difference between Supervised and Unsupervised learning?** *[Dhaka Power Distribution Company (DPDC) Post: Junior Assistant Manager Exam Taker: BUET Date: 27.06.2025 [bitbox it book 82]]*
- **(a) Describe the following terms:** *[BPSC (Ministry of Power, Energy & Mineral Resources) Assistant Director (ICT) (CS/CSE) 29.05.2025 compact it 1353 (ET: N/A)]*
- **a) Define the term "Data Mining". Explain supervised and unsupervised classification with suitable example.** *[BPSC (Ministry of Food) Network/Website Manager (ICT) 21.05.2025 compact it 1345 (ET: N/A)]*
- **Briefly explain supervised learning, unsupervised learning & reinforcement learning.** *[BPSC (Ministry of Food) Network/Website Manager (CSE) 21.05.2025 compact it 1341 (ET: N/A)]*
- **(b) What is the difference between supervised and unsupervised learning? Explain with examples.** *[BPSC (Security Services Division) Assistant Programmer 13.12.2021 compact it 887 (ET: N/A)], [SGFL Assistant General Engineer 2021 compact it 936 (ET: BUET)], [DPDC Junior Assistant Manager (JAM) 27.06.2025 compact it 1440 (ET: BUET)]*
- **Given some features of diabetic patient dataset with some labeled data. From this it can be predict whether this patient is diabetic or not. Is this supervised learning or unsupervised learning problem. Explain in one sentence.** *[Bangladesh Submarine Cables PLC (BSCPLC) Assistant Manager (Engineering) 13.12.2024 compact it 433 (ET: BUET)]*
- **What is machine learning? Differentiate among supervised learning vs unsupervised learning vs reinforcement learning.** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 339 (ET: BIBM)]*
- **Explain the concepts of Reinforcement Learning (RL), Deep Learning (DL), and Federated Learning (FL) in the context of Machine Learning. Briefly describe how each approach differs in its learning mechanism, data usage, and real-world applications.** *[Combined Bank Senior Officer (IT) 17.10.2025 compact it 1427 (ET: E-Zone)]*
- **Explain reinforcement learning in the field of Machine Learning?** *[BTCL Assistant Manager (Technical) 2023 compact it 593 (ET: BUET)]*

---

## Neural Networks & Deep Learning (Gradient Descent & Activation)

### What is an Artificial Neural Network (ANN)?
An ANN is a computer model inspired by the human brain. It has many small units called **neurons** joined by **weights**. It learns patterns from data. GfG: "ANNs are the fundamental building blocks of modern deep learning systems." They are the base of CNNs, RNNs and Transformers.

**Analogy:** a team of voters. Each voter (neuron) listens to some inputs, gives each input a different importance (weight), adds them up, and then decides whether to "speak up" (activation). The final layer's decision is the network's answer. Training = teaching each voter how much to trust each input.

### Biological neuron vs artificial neuron

| Biological neuron | Artificial neuron (ANN) |
|---|---|
| Dendrites — receive signals | Inputs x1, x2, … |
| Synapse strength | Weights w1, w2, … |
| Cell body (soma) — adds signals | Summation Σ xi·wi + b |
| Firing threshold | Activation function |
| **Axon** — carries the output signal to other neurons | Output / connection to the next layer |

- **Biological link (not from GfG):** dendrites take input, the **axon** carries the neuron's output signal to other neurons. In an ANN the connection/output plays the axon's role: it passes the neuron's output to the neurons of the next layer.

### Structure of an ANN
- **Input layer:** receives raw data (pixels, numbers). It does no calculation — one neuron per feature.
- **Hidden layer(s):** do the calculation. Each neuron takes inputs, multiplies by **weights**, adds a **bias**, and passes the sum through an **activation function**.
- **Output layer:** gives the final answer (one neuron for yes/no, k neurons for k classes).
- **Weight:** strength (importance) of a connection. Learning means changing weights.
- **Bias:** a small shift added to the sum, so the neuron can fire even when all inputs are 0 (like the intercept *c* in y = mx + c).
- **Single layer ANN (single perceptron):** inputs `x1, x2, x3` → weights `w1, w2, w3` → sum + bias → activation → output.

#### Drawing: single-layer ANN (perceptron)

```
  x1 ----w1----\
                \
  x2 ----w2------> [ Σ xi·wi + b ] --> [ activation f ] --> y (output)
                /         ^
  x3 ----w3----/          |
                       bias b
```

![A perceptron: inputs x1, x2 up to xn each multiplied by a weight w1, w2, wn, summed at a weighted-sum node, passed through an activation function, and emitted as the output y-hat](../images/perceptron-struct-gfg.webp)

*One artificial neuron, which is the unit every neural network is built from. The computation is exactly two steps: **(1) a weighted sum, z = Σ(xᵢ·wᵢ) + b**, and **(2) an activation function, ŷ = f(z)**. The **weights** say how much each input matters and are what training actually changes; the **bias b** shifts the threshold so the neuron can fire even when all inputs are zero. The **activation function is the part that matters most conceptually** — without it the neuron is just a linear equation, and stacking a thousand linear layers still gives you a line, so a network with no activation **cannot learn anything non-linear**. The usual choices: **sigmoid** (squashes to 0-1, used for binary output probabilities), **tanh** (−1 to 1), **ReLU = max(0, x)** (the default in hidden layers, because it is fast and avoids the vanishing-gradient problem) and **softmax** (turns the final layer into probabilities over several classes). A single perceptron can only draw a **straight line**, which is why it famously **cannot solve XOR** — that limitation is what forced the move to multi-layer networks. (Diagram: GeeksforGeeks, "What is Perceptron, the Simplest Artificial Neural Network".)*

#### Worked example — one neuron's output
Inputs x = (1, 0, 1), weights w = (0.5, −0.6, 0.4), bias b = −0.2.
- Weighted sum z = 1(0.5) + 0(−0.6) + 1(0.4) − 0.2 = **0.7**
- With step activation (threshold 0): z ≥ 0 → **output 1**
- With sigmoid: 1/(1+e^−0.7) ≈ **0.668**
- With ReLU: max(0, 0.7) = **0.7**

### McCulloch–Pitts neuron (1943)
Weighted sum `y_in = Σ xi·wi`. If `y_in ≥ threshold Θ`, output 1, else 0. It is a **linear threshold gate** and can only solve **linearly separable** problems.

**Worked example — AND gate with M-P neuron:** w1 = w2 = 1, Θ = 2. Inputs (1,1) → sum 2 ≥ 2 → 1. Inputs (1,0) → sum 1 < 2 → 0. So it acts as AND. With Θ = 1 it acts as OR. **XOR cannot be made** with one such neuron (not linearly separable).

Perceptron (Rosenblatt, 1950s — not from GfG) had the same limit (fails on XOR). **Multi-layer perceptron (MLP)** added hidden layers and non-linear activation, and is trained by backpropagation.

### How an ANN learns (step by step, GfG)
1. Set random weights and bias; choose a learning rate α.
2. Feed the input.
3. **Forward propagation:** data moves input → hidden → output.
4. **Loss:** compare prediction with the true value (Mean Squared Error or Cross-Entropy).
5. **Backpropagation:** compute gradients and update `w = w − α × (∂Error/∂w)` (gradient descent).
6. Repeat for many **epochs** (one epoch = one pass over the full training data).
7. Test on new data.

**Optimisers (GfG):** Gradient Descent (basic), **SGD** (one sample at a time — faster, noisier), **RMSprop** (good for RNNs), **Adam** (adaptive learning rate — most common in deep learning).

### Activation function
- **What:** a function applied to a neuron's weighted sum before it outputs. GfG: it "introduces non-linearity, allowing the network to learn complex patterns."
- **Usability / why needed:** Without it, many layers collapse into **one linear model** (a line/plane), no matter how deep. Real data (images, speech, language) is not linearly separable, so non-linear activation lets the network draw **curved decision boundaries**. It also squashes outputs into useful ranges (probabilities for sigmoid/softmax).

| Function | Formula | Range | Use |
|---|---|---|---|
| Linear | f(x) = x | −∞ to ∞ | Regression output layer only |
| Sigmoid | 1/(1+e^−x) | 0 to 1 | Binary output layer |
| Tanh | (e^x−e^−x)/(e^x+e^−x) | −1 to 1 | Hidden layers (zero-centred) |
| ReLU | max(0, x) | 0 to ∞ | Default for hidden layers, fast |
| Leaky ReLU | x, or 0.01x if x<0 | −∞ to ∞ | Fixes "dying ReLU" |
| ELU | x, or α(e^x−1) if x≤0 | −α to ∞ | Smooth, zero-centred, less vanishing gradient |
| SELU | λx or λα(e^x−1) | −λα to ∞ | Self-normalising deep nets |
| Softplus | log(1+e^x) | 0 to ∞ | Smooth version of ReLU |
| Softmax | e^zi / Σe^zj | 0 to 1, sum = 1 | Multi-class output |

- Sigmoid and tanh suffer **vanishing gradient** in deep nets (their slope is almost 0 for large |x|, so early layers stop learning). ReLU avoids it (slope 1 for x > 0) but neurons can "die" (stuck at 0).

#### Worked example — softmax
Output scores z = (2, 1, 0). e² = 7.39, e¹ = 2.72, e⁰ = 1. Sum = 11.11.
Probabilities = 7.39/11.11 = **0.665**, 2.72/11.11 = **0.245**, 1/11.11 = **0.090** → they add to 1; class 1 is predicted.

#### Worked example — ReLU vs Leaky ReLU
x = −3 → ReLU = 0, Leaky ReLU (α=0.01) = −0.03. x = 4 → both = 4.

### Deep learning (DL)
- DL = neural networks with **many hidden layers** ("deep"). It learns features **automatically** from raw data (images, audio, text).
- Needs big data and GPU/TPU. Works as a "black box" (hard to explain). Can overfit on small data.
- Examples: face unlock, Google Translate, voice assistants, ChatGPT, self-driving cars.

| Point | Machine Learning (traditional) | Deep Learning |
|---|---|---|
| Features | Chosen by hand (feature engineering) | Learned automatically |
| Data | Small–medium | Very large |
| Hardware | CPU is enough | GPU / TPU |
| Training time | Short | Long |
| Best data | Structured (tables) | Unstructured (image, sound, text) |
| Interpretability | Easy | Hard (black box) |
| Algorithms | Decision tree, SVM, KNN, linear regression | CNN, RNN, LSTM, Transformer |
| Performance with more data | Plateaus | Keeps improving |

### Types of neural networks

| Type | Idea | Use |
|---|---|---|
| Feedforward (FNN / MLP) | One-way flow | Basic classification, regression |
| CNN | Convolution + pooling + fully connected layers | Images, video |
| RNN | Loop keeps a memory of past input | Text, speech, time series |
| LSTM | RNN with gates and a cell state | Long sequences, translation |
| GRU | Simpler LSTM, fewer parameters (update + reset gates) | Speech, text |
| Autoencoder | Encoder compresses, decoder rebuilds | Compression, denoising |
| GAN | Generator vs Discriminator | Fake-but-real images |
| Transformer | Self-attention, parallel | GPT, BERT, translation |
| SOM | Unsupervised map of data | Clustering, visualisation |

- **Supervised or unsupervised?** MLP (backpropagation, labelled data) = **supervised**. CNN, RNN, LSTM are normally trained supervised too. Self-Organising Map is unsupervised (GfG). Hopfield network is also unsupervised (not from GfG).

### CNN in short
Inspired by human vision; learns features from simple edges up to whole objects. Layers (GfG):
1. **Input** — image as width × height × depth (e.g. 32×32×3 for RGB).
2. **Convolution** — small filters (3×3, 5×5) slide over the image making **feature maps**. 12 filters on 32×32×3 → 32×32×12.
3. **Activation** — ReLU, same size.
4. **Pooling** — shrink size; 2×2 max-pool, stride 2: 32×32×12 → 16×16×12.
5. **Flatten** — 16×16×12 → vector of 3,072.
6. **Fully connected** — reasoning on features.
7. **Output** — softmax/sigmoid probabilities.

Output size of a conv layer (not from GfG): **(W − F + 2P)/S + 1**, W = input size, F = filter size, P = padding, S = stride. Example: W=32, F=5, P=0, S=1 → (32−5)/1+1 = **28**.

Uses: image classification, object detection, medical imaging, self-driving. Strengths: automatic feature learning, robust to shifts. Weaknesses: heavy computation, needs many labelled images.

### RNN in short
An RNN feeds its **hidden state** back into itself at the next time step: `h_t = f(W·x_t + U·h_{t−1} + b)` (not from GfG notation). This gives memory for sequences (sentences, time series). Problem: over long sequences gradients vanish or explode → solved by LSTM/GRU.

### LSTM in detail
- **Why:** plain RNNs forget old information because of **vanishing gradients** (and sometimes exploding gradients).
- LSTM (Long Short-Term Memory) has a **cell state** (long-term memory, like a conveyor belt) and **three gates**. Each gate uses a sigmoid (0 = block, 1 = pass):
  1. **Forget gate:** `f_t = σ(W_f·[h_{t−1}, x_t] + b_f)`. Decides what old information to throw away.
  2. **Input gate:** `i_t = σ(...)` picks what to add; a tanh layer makes candidate values `Ĉ_t`. New cell state `C_t = f_t ⊙ C_{t−1} + i_t ⊙ Ĉ_t`.
  3. **Output gate:** `o_t = σ(...)`, then `h_t = o_t ⊙ tanh(C_t)`. Decides what goes out as the hidden state.
- Memory trick: **"FIO" — Forget, Input, Output.**
- Example: in "The boys, who were playing in the park all day, **were** tired", LSTM remembers "boys" (plural) across many words to choose "were".
- Uses: translation, speech-to-text, stock and weather forecast, fraud detection.
- Cost: higher computation than RNN.

| Point | RNN | LSTM | GRU |
|---|---|---|---|
| Gates | None | 3 (forget, input, output) | 2 (update, reset) |
| Long-term memory | Poor | Good (cell state) | Good |
| Parameters | Fewest | Most | Medium |

### Advantages and limits of ANN (GfG)
- Good: handles noisy or incomplete data, fast after training (real-time use), learns complex patterns, can process huge data in parallel.
- Bad: overfits, needs lots of data, slow and costly to train, hard to explain.
- Applications: classification (spam, fraud, sentiment), regression (price, sales), healthcare diagnosis, recommendations.

![A fully connected neural network: an input layer of three nodes, two hidden layers of four nodes each, and a single output node, with every node joined to every node in the next layer](../images/neural-network-gfg.webp)

![A worked backpropagation example: inputs x1 = 0.35 and x2 = 0.7 with weights 0.2, 0.2, 0.3, 0.3 feed hidden nodes h1 and h2 producing 0.5522 and 0.5781, which feed the output node through weights 0.3 and 0.9 to give 0.665](../images/backprop-gfg.webp)

***Top:** the structure. An **input layer** (one node per feature), one or more **hidden layers**, and an **output layer**; every node connects to every node in the next layer, which is why it is called **fully connected**. The definition that gets asked: **"deep learning" simply means a network with more than one hidden layer** — nothing more exotic than that, and each extra layer lets the network learn a more abstract feature (edges → shapes → faces). **Bottom:** the same thing with real numbers, which is how training works. The **forward pass** pushes inputs through the weights to produce an output (here 0.665); the **loss function** measures how wrong that is against the true answer; then **backpropagation** uses the **chain rule** to push the error **backwards**, working out how much each individual weight contributed to it; and **gradient descent** nudges every weight in the direction that reduces the loss, by an amount set by the **learning rate**. Repeat for many **epochs** and the network learns. Two facts worth memorising: **backpropagation computes the gradients, gradient descent applies them** — they are different steps — and a **learning rate too large overshoots the minimum while one too small takes forever**. (Diagrams: GeeksforGeeks, "Introduction to Deep Learning" and "Backpropagation in Neural Network".)*
Data goes forward to make a prediction. The error goes backward to fix the weights.

### Common exam traps & quick MCQ facts
- Axon (biological) ↔ **output connection** of an artificial neuron (passes signal to next neurons).
- Dendrite ↔ input; synapse ↔ weight; soma ↔ summation.
- MLP with backpropagation = **supervised**; SOM = **unsupervised**.
- Without activation, a deep network = **one linear model**.
- Default hidden-layer activation = **ReLU**; multi-class output = **Softmax**; binary output = **Sigmoid**.
- Sigmoid range (0,1); tanh range (−1,1); ReLU range [0,∞).
- Vanishing gradient → sigmoid/tanh; dying ReLU → fixed by Leaky ReLU.
- LSTM gates: **forget, input, output** (3). GRU gates: update, reset (2).
- Single perceptron cannot solve **XOR**.
- McCulloch–Pitts neuron = **1943**.
- CNN pooling reduces size; flatten converts to 1-D vector.
- Deep learning needs **GPU** and big data; learns features automatically.

### How to answer the previous questions
- **"What does the axon of a neural network do?"** (MCQ/written): it **transmits the neuron's output signal** to other neurons; in ANN the output connection passes the activation to the next layer.
- **"Which neural network uses supervised learning?"**: **Multi-layer perceptron / backpropagation network** (not SOM/Hopfield).
- **"What is activation function in DNN? Usability?"**: definition + "adds non-linearity" + table of sigmoid/tanh/ReLU/softmax + vanishing gradient note.
- **"Difference between ML and DL" / "DL vs traditional ML"**: the 8-row table.
- **"What is deep learning?"**: many hidden layers, automatic feature learning, big data + GPU, examples.
- **"What is ANN? Describe input & hidden layer, weight and activation"**: structure bullets + worked neuron example.
- **"Write LSTM gate names"**: Forget gate, Input gate, Output gate (+ cell state), with one formula each.
- **"Draw the single layer of ANN"**: draw the ASCII/mermaid perceptron with x, w, Σ, bias, activation, y.

*Source (GfG): artificial-neural-networks-and-its-applications, types-of-neural-networks, activation-functions-neural-networks, deep-learning-introduction-to-long-short-term-memory, difference-between-machine-learning-and-deep-learning, introduction-deep-learning, introduction-convolution-neural-network — https://www.geeksforgeeks.org/deep-learning/artificial-neural-networks-and-its-applications/, https://www.geeksforgeeks.org/machine-learning/activation-functions-neural-networks/, https://www.geeksforgeeks.org/deep-learning/introduction-convolution-neural-network/. Biological table, worked neuron/softmax/AND examples, conv output-size formula, RNN equation, GRU table and Rosenblatt credit are (not from GfG).*

**Previous MCQ questions:**
- **What s the axon of neural network do?** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*
- **Which of the following neural networks uses supervised learning?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 106 (ET: N/A)]*

**Previous Written questions:**
- **(c) What is activation function in Deep Neural Network? What is the usability of this?** *[Bangladesh Public Service Commission Ministry of Power, Energy and Mineral Resources Assistant Maintenance Engineer; Date: 30 May, 2025 Exam Taker: BPSC; Written [bitbox it book 70]]*
- **(c) What is activation function in Deep Neural Network? What is the usability of this?** *[BPSC (Ministry of Power, Energy & Mineral Resources) Assistant Director (ICT) (CS/CSE) 29.05.2025 compact it 1353 (ET: N/A)]*
- **What does the axon of neural network do?** *[BCC Assistant Programmer 11.11.2023 compact it 546 (ET: N/A)]*
- **Write difference between machine learning and deep learning.** *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 compact it 681 (ET: N/A)]*
- **What is Deep learning?** *[BARC Data Entry Officer 10.09.2022 compact it 703 (ET: N/A)]*
- **What is Artificial Neural Network (ANN)? Difference between deep learning technique and Traditional machine learning technique.** *[RAKUB Maintenance Engineer (PO) 05.10.2021 compact it 856 (ET: N/A)]*
- **Write LSTM gates name in AI.** *[JGTDSL Assistant Engineer (CSE) 08.10.2021 compact it 858 (ET: N/A)]*
- **Draw the single layer of ANN.** *[NWPGCL Assistant Engineer (IT) 03.12.2021 compact it 880 (ET: BUET)]*
- **What is artificial Neural Network (ANN)? Based on ANN, describe input & hidden layer, weight and activation function.** *[ICT Ministry Assistant Programmer 2017 compact it 1237-1238 (ET: N/A)]*

---

## Machine Learning Basics & Applications

### What is machine learning?
Machine learning lets computers **learn from data** and make decisions **without being explicitly programmed** for every rule. GfG: ML "allows computers to learn from data and make decisions without explicit programming." It finds patterns in data and uses them to predict.
- **Teaching a computer by example** (not explicit code) = **machine learning**, specifically **supervised learning** (examples with answers).

**Classic definitions (not from GfG):**
- **Arthur Samuel (1959)** — who also coined the term — "field of study that gives computers the ability to learn without being explicitly programmed."
- **Tom Mitchell (1997)** — "A program learns from **experience E** with respect to **task T** and performance measure **P** if its performance at T, measured by P, improves with E." Example: spam filter — T = classify emails, E = emails labelled spam/not spam, P = % correctly classified.

**Analogy:** a child learns what a "cat" is not from a written rule ("4 legs, whiskers, meows") but from seeing many cats. ML does the same with data.

### Traditional programming vs machine learning

| Point | Traditional programming | Machine learning |
|---|---|---|
| Input | Data + **rules** (program) | Data + **answers** (labels) |
| Output | Answers | **Rules** (the model) |
| Who writes the logic | Programmer | Learned from data |
| Change in data pattern | Programmer rewrites code | Retrain on new data |
| Good for | Clear fixed rules (tax calculation) | Fuzzy patterns (face, speech, spam) |

```
Traditional:  Data + Program  --> Computer --> Output
ML:           Data + Output   --> Computer --> Program (model)
```

### Why do we need ML? (GfG)
1. **Solve complex problems** too hard for fixed rules (image, speech, translation, medical diagnosis).
2. **Process very large data** — spot patterns, anomalies, forecasts (fraud, traffic, demand).
3. **Automate** boring work (spam filter, chatbot, document processing).
4. **Personalise** (music and product suggestions).

### Key terms
| Term | Meaning | Example (house price) |
|---|---|---|
| Dataset | Collection of examples | 5,000 past house sales |
| Feature (attribute, input x) | A measurable property | Area, rooms, location |
| Label (target, output y) | The answer to predict | Sale price |
| Training | Letting the algorithm learn from data | Fitting a regression line |
| Model | The learned pattern/function | price = 5,000 × area + … |
| Prediction (inference) | Using the model on new data | Price of a new flat |

### The learning process (5 steps, GfG)
1. **Data:** collect good, relevant data (text, images, numbers) — quality matters most.
2. **Algorithm:** choose one by task type (classification, regression, clustering).
3. **Training:** the algorithm learns patterns from training data and builds a **model**.
4. **Prediction:** the trained model applies learned patterns to new data.
5. **Evaluation:** test on unseen data to check generalisation.

(A fuller ML project life-cycle adds data **cleaning/pre-processing** and **feature engineering** before training, and **deployment + monitoring** after evaluation — not from GfG list.)

- MCQ "Which is **not** part of the learning phase?" → **Model**. Collecting data, training data and the algorithm are steps; the **model is the output** of the learning phase.

#### Worked example — learning a simple rule
Data (hours studied → marks): (1, 35), (2, 45), (3, 55), (4, 65).
Each extra hour adds 10 marks, starting from 25 → the model learns **marks = 10 × hours + 25**.
Prediction: 5 hours → 10×5 + 25 = **75 marks**. Nobody wrote this rule; it was learned from data.

```python
from sklearn.linear_model import LinearRegression
X = [[1], [2], [3], [4]]          # hours studied (feature)
y = [35, 45, 55, 65]              # marks (label)
m = LinearRegression().fit(X, y)  # training
print(m.coef_, m.intercept_)      # [10.] 25.0  -> the learned rule
print(m.predict([[5]]))           # [75.]       -> prediction
```

### ML vs AI vs DL vs cloud
- AI ⊃ ML ⊃ DL. ML is **not** a subset of cloud computing (that T/F statement is **false**). Cloud can only **host** ML (e.g. AWS SageMaker, Google Vertex AI, Azure ML — not from GfG); ML belongs to AI.

| Point | AI | ML | DL |
|---|---|---|---|
| Scope | Any technique making machines smart | Learning from data | Many-layer neural networks |
| Includes rules? | Yes (expert systems) | No — learned | No — learned |
| Example | Chess engine, chatbot | Spam filter | Face recognition |

### Common applications (name three)
| Area | Use |
|---|---|
| Daily life | Netflix / YouTube / Spotify recommendation, spam filter, voice assistant (Siri, Alexa, Google Assistant), face unlock |
| Healthcare | Disease detection from X-ray, mammogram and scans (tumour, pneumonia); treatment planning |
| Banking / finance | Fraud and unusual-spending detection; **credit scoring** (will the loan be repaid?) |
| Transport | Self-driving cars, route optimisation (Google Maps traffic), ride pricing |
| Shopping | Amazon product suggestions; Amazon Go automatic billing by cameras |
| Security | Phishing and malware detection |
| Manufacturing | Defect detection, **predictive maintenance** |
| Language | Google Translate, auto-complete, chatbots |

**Three daily-life examples for a written answer:**
1. **Email spam filter** — Gmail learns from spam/not-spam examples and moves junk mail.
2. **Recommendations** — YouTube/Netflix suggest videos from your watch history.
3. **Maps / ride apps** — predict traffic and arrival time from past trip data.
(Others: face unlock, voice assistants, bKash/bank fraud alerts, social-media photo tagging.)

### Advantages and challenges (GfG)
- Good: automation, handles big data, finds hidden patterns, personalisation, improves with more data.
- Challenges: poor or **biased** data → wrong results; **overfitting**; privacy of personal data; hard to explain (interpretability); needs computing power plus monitoring and maintenance after deployment.

### Types (short)
Supervised, Unsupervised, Reinforcement (and semi-supervised, self-supervised). See the first topic for details.

| Task | Type | Algorithm example |
|---|---|---|
| Predict a category | Supervised – classification | Decision tree, Naive Bayes |
| Predict a number | Supervised – regression | Linear regression |
| Group similar items | Unsupervised – clustering | K-Means |
| Learn by reward | Reinforcement | Q-learning |

| # | Stage | What actually happens | Where the time goes |
|---|---|---|---|
| 1 | **Collect data** | gather it from databases, sensors, logs, surveys | |
| 2 | **Prepare data** | clean missing values and outliers, encode categories, **scale features**, split into train/validation/test | **~70-80% of a real project** |
| 3 | **Choose an algorithm** | by the task (classification, regression, clustering), data size and whether explainability is required | |
| 4 | **Train** | the algorithm adjusts its **parameters** to minimise a loss function | |
| 5 | **Evaluate** | accuracy, precision, recall, F1, confusion matrix — or MSE/R² for regression | |
| 6 | **Tune** | adjust **hyperparameters** against the validation set and retrain | |
| 7 | **Deploy and monitor** | serve predictions, then watch for **data drift** and retrain periodically | ongoing |

**Two things this list is really teaching.** First, **the loop never ends** — evaluation
feeds back into tuning, and deployment feeds back into collecting fresher data, because a
model trained on last year's behaviour slowly stops matching this year's (**model drift**).
Second, **the glamorous step is not the expensive one**: choosing and training the algorithm
is a small fraction of the work, while **data preparation dominates** — which is the reason
behind the oldest rule in the subject, **"garbage in, garbage out"**.
Data goes through training to make a model. The model is then tested on new data.

### Common exam traps & quick MCQ facts
- ML = learning from data **without explicit programming**.
- Term "machine learning" coined by **Arthur Samuel (1959)** (not from GfG).
- Tom Mitchell's definition uses **E, T, P** (experience, task, performance).
- Learning by example with answers = **supervised learning**.
- The **model** is the **output** of training, not a step of it.
- ML is a subset of **AI**, not of cloud computing.
- Traditional programming: data + rules → answers; ML: data + answers → rules.
- Feature = input attribute; label = target output.
- Overfitting = great on training data, poor on new data.
- Spam filter, recommendation, face unlock, fraud detection = classic ML applications.

### How to answer the previous questions
- **"Teaching a computer by example rather than explicit programming"** (MCQ): **Machine learning (supervised learning)**.
- **"Which is not part of the learning phase?"** (MCQ): **Model** (it is the result of learning).
- **"ML is a subset of cloud computing (T/F)"**: **False** — ML is a subset of AI; cloud only provides infrastructure to run it.
- **"What is ML? Name three daily-life applications"**: GfG definition + traditional vs ML table + spam filter, recommendations, maps (with one line each).
- **"What is ML? Mention real-life applications"**: definition + learning steps + applications table.

*Source (GfG): introduction-machine-learning, types-of-machine-learning, applications-of-machine-learning / real-life-applications-of-machine-learning — https://www.geeksforgeeks.org/machine-learning/introduction-machine-learning/, https://www.geeksforgeeks.org/machine-learning/real-life-applications-of-machine-learning/. Samuel and Mitchell definitions, traditional-vs-ML table, hours-marks example and code, cloud ML service names and the extended life-cycle note are (not from GfG).*

**Previous MCQ questions:**
- **Which AI application involves teaching a computer to perform a task by example,rather than through explicit programming?** *[Combined Bank Officer (IT) 04.10.2024 compact it 13 (ET: BIBM)]*
- **Which one is not part of learning phase of machine learning?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 157 (ET: N/A)]*

**Previous Written questions:**
- **Machine learning is a subset of cloud computing that can be built AI-Based. (True or False).** *[BCC Assistant Programmer 11.11.2023 compact it 545 (ET: N/A)], [BCC Assistant Programmer 11.11.2023 compact it 548 (ET: N/A)]*
- **What do you mean by machine learning? Name three machine learning application in our daily life?** *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 compact it 680 (ET: N/A)]*
- **What is Machine Learning? Mention some real-life applications.** *[Combined Bank Officer (IT) 09.05.2026 debug it (ET: N/A)]*
Data goes through training to make a model. The model is then tested on new data.

### Common exam traps & quick MCQ facts
- ML = learning from data **without explicit programming**.
- Term "machine learning" coined by **Arthur Samuel (1959)** (not from GfG).
- Tom Mitchell's definition uses **E, T, P** (experience, task, performance).
- Learning by example with answers = **supervised learning**.
- The **model** is the **output** of training, not a step of it.
- ML is a subset of **AI**, not of cloud computing.
- Traditional programming: data + rules → answers; ML: data + answers → rules.
- Feature = input attribute; label = target output.
- Overfitting = great on training data, poor on new data.
- Spam filter, recommendation, face unlock, fraud detection = classic ML applications.

### How to answer the previous questions
- **"Teaching a computer by example rather than explicit programming"** (MCQ): **Machine learning (supervised learning)**.
- **"Which is not part of the learning phase?"** (MCQ): **Model** (it is the result of learning).
- **"ML is a subset of cloud computing (T/F)"**: **False** — ML is a subset of AI; cloud only provides infrastructure to run it.
- **"What is ML? Name three daily-life applications"**: GfG definition + traditional vs ML table + spam filter, recommendations, maps (with one line each).
- **"What is ML? Mention real-life applications"**: definition + learning steps + applications table.

*Source (GfG): introduction-machine-learning, types-of-machine-learning, applications-of-machine-learning / real-life-applications-of-machine-learning — https://www.geeksforgeeks.org/machine-learning/introduction-machine-learning/, https://www.geeksforgeeks.org/machine-learning/real-life-applications-of-machine-learning/. Samuel and Mitchell definitions, traditional-vs-ML table, hours-marks example and code, cloud ML service names and the extended life-cycle note are (not from GfG).*

**Previous MCQ questions:**
- **Which AI application involves teaching a computer to perform a task by example,rather than through explicit programming?** *[Combined Bank Officer (IT) 04.10.2024 compact it 13 (ET: BIBM)]*
- **Which one is not part of learning phase of machine learning?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 157 (ET: N/A)]*

**Previous Written questions:**
- **Machine learning is a subset of cloud computing that can be built AI-Based. (True or False).** *[BCC Assistant Programmer 11.11.2023 compact it 545 (ET: N/A)], [BCC Assistant Programmer 11.11.2023 compact it 548 (ET: N/A)]*
- **What do you mean by machine learning? Name three machine learning application in our daily life?** *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 compact it 680 (ET: N/A)]*
- **What is Machine Learning? Mention some real-life applications.** *[Combined Bank Officer (IT) 09.05.2026 debug it (ET: N/A)]*

---

## Big Data

**Why it may come in exams:** Data vs information, databases and blockchain are already in the chapter. "What is big data? 5 V's" is a very common IT-exam short question.

### What is Big Data?
- Data that is **too large, fast and varied** for normal tools. Types: **structured** (tables), **semi-structured** (JSON, XML), **unstructured** (text, images, video).
- **Simple idea:** a shop notebook can record 100 sales a day. Now imagine every bKash transaction, Facebook post and phone GPS ping in Bangladesh every second — no notebook, no single computer, no normal database can hold or read that. That flood is big data.
- **GfG definition:** "Big Data refers to vast and rapidly growing volumes of data that are too large and complex for traditional data processing tools to manage."

### Types of big data (GfG)
| Type | Meaning | Example |
|---|---|---|
| **Structured** | Fixed fields in a record; a **schema** binds it; also called **relational** data | Bank account table, Excel sheet, SQL table |
| **Semi-structured** | Has some tags/organisation but not a fixed table | **Email** (sender, date, subject + free body), JSON, XML |
| **Unstructured** | No predefined structure | Photos, videos, audio, social-media posts, PDF text |
- Most of the world's data today is **unstructured** (commonly quoted ~80%, not from GfG).

### 5 V's
| V | Meaning |
|---|---|
| **Volume** | Huge size (TB → PB) |
| **Velocity** | Speed of creation and processing |
| **Variety** | Many formats |
| **Veracity** | Trustworthiness / quality |
| **Value** | Useful insight |
- Extra: Variability, Visualization.

#### Each V explained (GfG)
- **Volume:** terabytes to petabytes every second; e.g. "YouTube uploads **500+ hours of video every minute**".
- **Velocity:** data streams in **real time** from sensors, social media and transactions and must be processed fast.
- **Variety:** text, audio, images, video, logs, sensor readings.
- **Veracity:** **trustworthiness and accuracy**; duplicated, inconsistent or noisy data gives wrong insights.
- **Value:** not all data is useful; the aim is to turn the relevant part into **business value**.
- **Variability:** meaning of data shifts with time or context (e.g. the word "sick" in slang).
- **Visualization:** charts, graphs and dashboards make results understandable.
- **Memory trick:** the first **3 V's (Volume, Velocity, Variety)** were the original definition (Doug Laney, 2001 — not from GfG); **Veracity and Value** were added later.

### Data size ladder (not from GfG)
| Unit | Size |
|---|---|
| Terabyte (TB) | 1024 GB |
| Petabyte (PB) | 1024 TB |
| Exabyte (EB) | 1024 PB |
| Zettabyte (ZB) | 1024 EB |
| Yottabyte (YB) | 1024 ZB |

### How it works
1. **Integrate** data (apps, sensors, logs). 2. **Store** (data lake, **Hadoop HDFS**, Amazon S3). 3. **Analyse and visualise** (Spark, Python, Tableau/Power BI).
- **Tools:** Hadoop, Spark, Kafka, Hive, NoSQL (MongoDB, Cassandra).
- **Uses:** retail recommendations, fraud detection, healthcare, route optimisation.
- **Benefits:** better decisions, faster innovation, personalised service.

#### The 3 steps with tools (GfG)
| Step | What happens | Tools |
|---|---|---|
| 1. **Data integration** | Collect from apps, sensors, websites, logs | Apache **NiFi, Flume, Sqoop** |
| 2. **Storage and management** | Keep data in a **data lake** or distributed file system | **Hadoop HDFS**, Amazon S3, Google Cloud Storage |
| 3. **Analysis and visualisation** | Find patterns; build dashboards | **Apache Spark**, Tableau, Power BI, Python (Pandas, NumPy) |

#### Core technologies (GfG)
| Technology | Purpose |
|---|---|
| **Hadoop** | Distributed storage (HDFS) + **batch** processing (MapReduce) |
| **Apache Spark** | **In-memory**, fast processing (much faster than MapReduce for repeated work) |
| **Kafka** | **Real-time streaming** of data |
| **Hive & Pig** | Query and analyse big datasets (Hive uses SQL-like HiveQL) |
| **NoSQL** | Scalable storage — **MongoDB** (document), **Cassandra** (column) |
| **Data lake** | Stores **raw data in any format** until needed |

### MapReduce — how Hadoop processes data (GfG)
- **MapReduce** "splits jobs into smaller tasks, executes them in parallel across a cluster, and merges results".
- **Map phase:** input is split; each mapper turns its piece into **(key, value)** pairs — "Hello" → (Hello, 1).
- **Shuffle & sort:** all pairs with the same key are grouped and sorted.
- **Reduce phase:** each reducer adds up the values — (Hadoop, [1, 1, 1]) → (Hadoop, **3**); output goes back to HDFS.
- **Master-slave:** Job Tracker (master) assigns tasks and re-runs failed ones; Task Trackers (slaves) run them.

#### Worked example — word count (writer's own trace of the GfG method)
```
Input split 1: "bank data bank"      Input split 2: "data bank"
Map 1 -> (bank,1) (data,1) (bank,1)  Map 2 -> (data,1) (bank,1)
Shuffle/sort -> bank:[1,1,1]   data:[1,1]
Reduce       -> (bank,3)       (data,2)
```

### Traditional data vs big data (GfG)
| Aspect | Traditional data | Big data |
|---|---|---|
| Volume | GB to TB | **PB to ZB/EB** |
| Data types | **Structured only** | Structured, semi-structured, unstructured |
| Generation speed | Hourly / daily | **Continuously, per second** |
| Infrastructure | Normal system | High-end / cluster |
| Management | **Centralized** | **Distributed** |
| Tools | Standard DB tools (SQL, Excel) | Hadoop, Spark, NoSQL |
| Schema | **Static, strict** | Dynamic, flexible |

### Applications (GfG + Bangladesh examples not from GfG)
| Sector | Use |
|---|---|
| **Retail / e-commerce** | Product recommendations from purchase history (Daraz "you may also like") |
| **Finance / banking** | **Real-time fraud detection**, credit scoring, AML alerts |
| **Healthcare** | Analyse patient records for better diagnosis |
| **Transport** | Route optimisation with GPS and traffic data (ride-sharing apps) |
| **Telecom** | Predict customers who will leave (churn), network planning |
| **Government** | Census, NID, tax analytics, disaster prediction |

### Advantages and challenges
| Advantages (GfG) | Challenges (GfG + writer) |
|---|---|
| Better decision-making by spotting trends | **High infrastructure cost** |
| Faster innovation from market feedback | Long, complex analysis; skill shortage |
| Personalised customer experience | **Security and privacy** risks |
| Operational efficiency | Poor **data quality** (veracity) |
| Risk and threat detection | Storage and integration of many formats |

| Stage | What happens | Typical tools |
|---|---|---|
| **1. Sources** | data arrives from apps, **IoT sensors**, web logs, social media, transactions | — |
| **2. Ingest / integrate** | collect and clean it (**ETL / ELT**) | Kafka, Flume, Sqoop, NiFi |
| **3. Store** | keep it on **distributed storage** cheaply | **HDFS**, Amazon **S3**, NoSQL (**MongoDB**, **Cassandra**, HBase) |
| **4. Process / analyse** | compute across the cluster | **MapReduce**, **Apache Spark**, Hive |
| **5. Visualise** | dashboards and reports a human can act on | Tableau, Power BI, Grafana |

**The 5 Vs define what counts as "big" data:** **Volume** (terabytes to petabytes),
**Velocity** (arriving fast, often in real time), **Variety** (**structured, semi-structured
and unstructured** together — tables, JSON, text, video), **Veracity** (how trustworthy it is)
and **Value** (whether it is worth anything). The reason a traditional RDBMS cannot cope is
variety and volume at once, which is why big data uses **distributed storage plus parallel
processing across cheap commodity machines** — the **Hadoop** idea. Two contrasts that get
asked: **Spark is far faster than MapReduce because it works in memory**, and a **data
warehouse stores cleaned, structured data for known questions while a data lake stores raw
data of every kind for questions not yet asked**.
Big data goes from many sources to storage, analysis and finally decisions.

### Common exam traps & quick MCQ facts
- Big data 5 V's = **Volume, Velocity, Variety, Veracity, Value**.
- Original 3 V's = **Volume, Velocity, Variety**.
- **Veracity** = accuracy/trustworthiness (not "speed").
- **Velocity** = speed of data generation.
- Email is an example of **semi-structured** data; video is **unstructured**; SQL table is **structured**.
- **Hadoop** is open source from **Apache**; storage = **HDFS**, processing = **MapReduce**, resource manager = **YARN** (YARN not from GfG).
- **Spark** processes data **in memory**; **Kafka** = streaming.
- **NoSQL** examples: MongoDB, Cassandra, HBase.
- **Data lake** keeps raw data; **data warehouse** keeps cleaned, structured data (warehouse note not from GfG).
- Traditional data is **centralized**; big data is **distributed**.
- 1 PB = 1024 TB; 1 ZB = 1024 EB.

### How to answer the previous questions
- No previous questions are attached to this topic yet. Likely patterns:
- **"What is big data? Explain the 5 V's"** → GfG definition + each V with an example (YouTube volume).
- **"Types of big data"** → structured / semi-structured / unstructured table.
- **"Traditional data vs big data"** → the GfG comparison table.
- **"Tools / Hadoop / MapReduce"** → core technologies table + MapReduce phases + word-count trace.
- **"Applications of big data in banking"** → fraud detection, credit scoring, customer analytics, AML.

*Source (GfG): What is Big Data?; Types of Big Data (search summary); Difference Between Traditional Data and Big Data; MapReduce Architecture — https://www.geeksforgeeks.org/big-data/what-is-big-data/ ; https://www.geeksforgeeks.org/dbms/types-of-big-data/ ; https://www.geeksforgeeks.org/dbms/difference-between-traditional-data-and-big-data/ ; https://www.geeksforgeeks.org/data-engineering/mapreduce-architecture/. The 80% unstructured figure, Doug Laney note, data-size ladder, word-count trace, Bangladesh examples, YARN and data-warehouse notes are the writer's own (not from GfG).*
Big data goes from many sources to storage, analysis and finally decisions.

### Common exam traps & quick MCQ facts
- Big data 5 V's = **Volume, Velocity, Variety, Veracity, Value**.
- Original 3 V's = **Volume, Velocity, Variety**.
- **Veracity** = accuracy/trustworthiness (not "speed").
- **Velocity** = speed of data generation.
- Email is an example of **semi-structured** data; video is **unstructured**; SQL table is **structured**.
- **Hadoop** is open source from **Apache**; storage = **HDFS**, processing = **MapReduce**, resource manager = **YARN** (YARN not from GfG).
- **Spark** processes data **in memory**; **Kafka** = streaming.
- **NoSQL** examples: MongoDB, Cassandra, HBase.
- **Data lake** keeps raw data; **data warehouse** keeps cleaned, structured data (warehouse note not from GfG).
- Traditional data is **centralized**; big data is **distributed**.
- 1 PB = 1024 TB; 1 ZB = 1024 EB.

### How to answer the previous questions
- No previous questions are attached to this topic yet. Likely patterns:
- **"What is big data? Explain the 5 V's"** → GfG definition + each V with an example (YouTube volume).
- **"Types of big data"** → structured / semi-structured / unstructured table.
- **"Traditional data vs big data"** → the GfG comparison table.
- **"Tools / Hadoop / MapReduce"** → core technologies table + MapReduce phases + word-count trace.
- **"Applications of big data in banking"** → fraud detection, credit scoring, customer analytics, AML.

*Source (GfG): What is Big Data?; Types of Big Data (search summary); Difference Between Traditional Data and Big Data; MapReduce Architecture — https://www.geeksforgeeks.org/big-data/what-is-big-data/ ; https://www.geeksforgeeks.org/dbms/types-of-big-data/ ; https://www.geeksforgeeks.org/dbms/difference-between-traditional-data-and-big-data/ ; https://www.geeksforgeeks.org/data-engineering/mapreduce-architecture/. The 80% unstructured figure, Doug Laney note, data-size ladder, word-count trace, Bangladesh examples, YARN and data-warehouse notes are the writer's own (not from GfG).*
