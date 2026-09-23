# Cloud Computing — Hand Note

Source: `all-previous-year-answer/written-answers/cloud-computing.md` and `all-previous-year-answer/mcq-answers/cloud-computing.md`. Counts are written as **(MCQ count, Written count)**.

# TOPIC which has previous year questions

1. [Cloud Computing Fundamentals, Characteristics, Benefits & Risks (10, 7)](#cloud-computing-fundamentals-characteristics-benefits--risks-10-7)
2. [Cloud Service Models (IaaS, PaaS, SaaS) (5, 8)](#cloud-service-models-iaas-paas-saas-5-8)
3. [Virtualization, Virtual Machines & Hypervisors (3, 7)](#virtualization-virtual-machines--hypervisors-3-7)
4. [Distributed, Cluster & Grid Computing (with MapReduce) (0, 4)](#distributed-cluster--grid-computing-with-mapreduce-0-4)
5. [Containers & Docker (VM vs Container) (1, 2)](#containers--docker-vm-vs-container-1-2)
6. [Cloud Storage, Cloud Database & Colocation (1, 2)](#cloud-storage-cloud-database--colocation-1-2)
7. [Multi-Tenancy & SaaS Architecture (0, 2)](#multi-tenancy--saas-architecture-0-2)
8. [Scalability & Elasticity (Horizontal and Vertical Scaling) (0, 2)](#scalability--elasticity-horizontal-and-vertical-scaling-0-2)
9. [Edge Computing & Fog Computing (0, 2)](#edge-computing--fog-computing-0-2)
10. [High Availability, Redundancy & Failover (0, 1)](#high-availability-redundancy--failover-0-1)
11. [Cloud Security, Audits & Compliance (0, 1)](#cloud-security-audits--compliance-0-1)

# TOPIC which may come in future exam

1. [Cloud Deployment Models (Public, Private, Hybrid, Community, Multi-cloud)](#cloud-deployment-models-public-private-hybrid-community-multi-cloud-0-0)
2. [Kubernetes & Container Orchestration](#kubernetes--container-orchestration-0-0)
3. [Serverless Computing & FaaS](#serverless-computing--faas-0-0)
4. [Load Balancing in Cloud Computing](#load-balancing-in-cloud-computing-0-0)
5. [Major Cloud Providers: AWS, Azure & Google Cloud](#major-cloud-providers-aws-azure--google-cloud-0-0)
6. [Backup, Disaster Recovery, RPO & RTO](#backup-disaster-recovery-rpo--rto-0-0)
7. [Cloud Architecture: Front End, Back End & Service-Oriented Design](#cloud-architecture-front-end-back-end--service-oriented-design-0-0)
8. [Service Level Agreement (SLA) & Pricing](#service-level-agreement-sla--pricing-0-0)
9. [Cloud Migration Strategies (6 Rs)](#cloud-migration-strategies-6-rs-0-0)
10. [Cloud Security Threats & Privacy Risks](#cloud-security-threats--privacy-risks-0-0)

---

## Cloud Computing Fundamentals, Characteristics, Benefits & Risks (10, 7)

### What is cloud computing?
- Cloud computing means using computing resources **over the internet** instead of owning them. Resources are servers, storage, databases, networking, software and analytics.
- You **rent** what you need and pay only for what you use. This is called **pay-as-you-go**.
- The provider owns and looks after the hardware. The user just uses it from a browser or app.
- Cloud computing is a **stateless-style, service-oriented** system: many users send requests to shared services (one exam MCQ said it is a "Stateless" system).
- **Why it is used:**
  - No big upfront cost for hardware.
  - You do not need to guess your peak usage in advance.
  - New resources are ready in minutes, not weeks.
  - You can reach data and apps from anywhere.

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

### Architecture of cloud computing
- Cloud architecture combines **Service-Oriented Architecture (SOA)** and **Event-Driven Architecture (EDA)**. (An MCQ asked this: "Cloud computing architecture is a combination of ____" → SOA and event-driven architecture.)
- It has two parts that talk through the internet:
  - **Front end (client side):** laptop, phone, browser or app that the user sees.
  - **Back end (provider side):** servers, storage, databases, virtualization, management and security.
- Main back-end parts: application, service (SaaS/PaaS/IaaS), runtime cloud, storage, infrastructure, management, security, database, networking and analytics.
- Older GfG text also lists three layers: front end, back-end platforms, and cloud delivery network (internet, intranet, intercloud).

### Five essential characteristics (NIST)
| Characteristic | Meaning |
|---|---|
| **On-demand self-service** | User creates and manages resources without asking the provider |
| **Broad network access** | Use it from any device (laptop, phone) over the network |
| **Resource pooling** | One pool of resources shared by many users (multi-tenant) |
| **Rapid elasticity** | Resources grow or shrink quickly with demand |
| **Measured service** | Usage is metered and billed; pay only for what you use |

Other characteristics from GfG: **multi-tenancy, virtualization, resilient computing** (redundancy and fault tolerance), **flexible pricing** (pay-per-use, subscription, spot), **security, automation, sustainability**.
- The idea of **"sharing and pooling of resources"** is done through **virtualization** (MCQ answer).

### Types of cloud (short)
- **Service models:** IaaS, PaaS, SaaS (and FaaS/serverless) — see the service models topic.
- **Deployment models:** public, private, hybrid, community, multi-cloud — see the deployment models topic.
- Cloud service examples: Amazon EC2, Google Docs, Microsoft Azure, Dropbox, AWS.
- **Not** a cloud service: a normal web portal hosted on your own server (MCQ), or a hardware item like a keyboard (MCQ: "not related to cloud computing").

### Advantages (7 main ones)
1. **On-demand scalability** – grow or shrink as needed.
2. **Cost-effectiveness** – CapEx becomes OpEx; no data center to run.
3. **Enhanced security** – encryption, firewalls, 24/7 monitoring by provider.
4. **Access to modern technology** – AI, ML, big data, containers without buying servers.
5. **Enterprise mobility** – work from anywhere.
6. **Seamless collaboration** – many people edit the same file at once.
7. **Predictive analytics** – use past data to forecast trends.
- Also: fast deployment, disaster recovery, automatic updates.
- **Cloud is a "rental" option for small firms** (MCQ answer). Small firms rent instead of buying servers.

### Disadvantages and risks
- **Security and privacy:** you share sensitive data with a third party.
- **Downtime risk:** if the provider has an outage, you are affected.
- **Internet dependency:** needs a fast, stable connection.
- **Limited control** and **vendor lock-in** (hard to switch provider).
- **Compliance** and data-location issues.
- **Main threat of cloud-based provisioning = Security** (the MCQ answer, asked twice).
- Common security issues: data loss/leakage, insecure APIs, account hijacking, DoS attacks, insider threats, misconfiguration.

### Exam quick facts
- "Five advantages / threats of cloud computing" is a repeated written question. Write 5 advantages (scalability, cost, access from anywhere, backup/recovery, automatic updates) and 5 threats (security, privacy, downtime, vendor lock-in, internet dependency).
- Google Docs on mobile supports document/spreadsheet/presentation-style files but not database files, and the iAWSManager iPhone app controls AWS services such as EC2, S3 and others (these two facts are **not from GfG**; taken from the question bank's answers).

```mermaid
flowchart TD
  U["User (Front End)"] --> I["Internet"]
  I --> B["Back End (Provider)"]
  B --> S["Servers + Virtualization"]
  B --> ST["Storage + Database"]
  B --> M["Management + Security"]
```
The user works on the front end. Everything else runs on the provider's back end and is reached through the internet.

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

## Cloud Service Models (IaaS, PaaS, SaaS) (5, 8)

### The three main models
- Cloud providers offer services at three levels. Each level gives you a different amount of control.
- **Analogy (GfG):** IaaS = renting vacant land (you build). PaaS = renting an unfurnished house (you decorate). SaaS = a fully furnished hotel room (you just use it).

| Model | Full name | What you get | Who uses it |
|---|---|---|---|
| **IaaS** | Infrastructure as a Service | Virtual machines, storage, network | IT admins, network architects, DevOps |
| **PaaS** | Platform as a Service | Tools + runtime to build and deploy apps | Software developers |
| **SaaS** | Software as a Service | Ready-to-use application in a browser | End users, business staff |

### IaaS — Infrastructure as a Service
- Provider gives **virtualized hardware** over the internet on pay-as-you-go basis.
- You control the **OS, middleware, runtime and applications**. Provider controls the physical hardware.
- **Features:** no hardware purchase, instant scaling, highest control and flexibility.
- **Examples:** AWS EC2, Microsoft Azure Virtual Machines, Google Compute Engine, DigitalOcean.
- The MCQ "service that focuses on hardware" = **IaaS**.

### PaaS — Platform as a Service
- A managed environment to **develop, test, run and manage** apps. The provider handles servers, OS patching, networking and scaling.
- You manage only **your code and data**.
- **Features:** ready tools and libraries, faster development, auto scaling, team collaboration.
- **Examples:** AWS Elastic Beanstalk, Google App Engine, Heroku, Microsoft Azure App Service.

### SaaS — Software as a Service
- Fully working software delivered over the internet, usually by **subscription**. No install needed.
- Provider handles infrastructure, updates, bugs and security.
- **Examples:** Google Workspace (Gmail, Docs), Microsoft 365, Salesforce, Zoom, Slack, Dropbox.

### FaaS / Serverless (fourth model)
- You upload small functions. They run only when an **event** happens and you pay per execution.
- Example: AWS Lambda, Azure Functions, Google Cloud Functions.

### Comparison table
| Aspect | IaaS | PaaS | SaaS |
|---|---|---|---|
| Technical skill needed | High | Medium | Low / none |
| What user controls | OS, runtime, middleware, app, data | App and data only | Nothing (only settings) |
| Scalability | Highly scalable | Scalable | Scalable |
| Typical user | Skilled developers, admins | App developers | General users |
| Example | AWS EC2 | Google App Engine | Gmail |

### Who manages what?
| Layer | IaaS | PaaS | SaaS |
|---|---|---|---|
| Infrastructure | Provider | Provider | Provider |
| Operating system | **User** | Provider | Provider |
| Middleware / runtime | **User** | Provider | Provider |
| Application | **User** | **User** | Provider |
| Data | **User** | **User** | Provider |

### Worked exam answers
- **Startup does not want to manage hardware, OS or runtime; only writes and deploys code →** **PaaS**. Two examples: **Google App Engine** and **Heroku** (also AWS Elastic Beanstalk, Azure App Service).
- **Classify these services (BITAC question):**
  - Search-engine/web server platform to host sites → PaaS/IaaS style hosting (a web server hosting service is usually **IaaS/PaaS**; write your reasoning).
  - **Google Docs → SaaS**.
  - **Microsoft Azure → PaaS/IaaS platform** (Azure offers all models; the platform itself is commonly labelled PaaS or IaaS).
  - **Dropbox → SaaS** (cloud storage app).
  - **Amazon Web Services (AWS) → IaaS** (EC2, S3 and more; also has PaaS and SaaS).
  (This mapping of the question's list is partly the writer's judgement, **not from GfG**. Only Google Docs and Dropbox as SaaS, and AWS EC2 as IaaS, are direct GfG examples.)
- **"Three basic functions/types of cloud services"** → IaaS, PaaS, SaaS.
- **"Which is a Microsoft cloud platform?"** → **Azure**.
- **"Which is a service related to cloud?"** → PaaS (also IaaS and SaaS); "all of these" if listed.

### Advantages and drawbacks (quick)
| Model | Good | Bad |
|---|---|---|
| IaaS | Full control, flexible, no hardware cost | Needs skills; you patch the OS |
| PaaS | Fast development, less admin work | Limited to provider's tools, lock-in |
| SaaS | Easy, no maintenance, auto updates | Little customisation, depends on provider |

```mermaid
flowchart TD
  C["Cloud Services"] --> I["IaaS: VMs, storage, network"]
  C --> P["PaaS: runtime + dev tools"]
  C --> S["SaaS: ready apps"]
  I --> I1["AWS EC2"]
  P --> P1["Google App Engine"]
  S --> S1["Gmail / Google Docs"]
```
Going from IaaS to SaaS, the provider does more and the user controls less.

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

## Virtualization, Virtual Machines & Hypervisors (3, 7)

### What is virtualization?
- Virtualization creates **many simulated computers (virtual machines)** from **one physical server**.
- Before virtualization, one server ran **one OS and often one task**, so hardware was wasted.
- Virtualization is the **foundation of cloud computing**: it also does the "sharing and pooling of resources" (MCQ answer: virtualization).
- Virtualization = the technology (software that manipulates hardware). Cloud computing = the service that delivers that hardware to users over the internet.

### Three layers
| Layer | Role |
|---|---|
| **Physical hardware (host)** | Real CPU, RAM, storage, network |
| **Hypervisor** | Software that creates VMs and divides hardware among them |
| **Virtual machine (guest)** | A software computer with its own OS and apps |

### What is a virtual machine (VM)?
- A VM is a **software-based computer inside a physical computer**. It behaves like a real machine with its own OS (guest OS), apps and libraries.
- Each VM has a **virtual CPU, virtual memory, virtual disk and virtual network card**.
- **Working:** the hypervisor takes the real CPU/RAM/disk and gives slices to each VM. Each VM thinks it has its own dedicated hardware, but they are **isolated** from each other.
- **Types of VM:**
  - **Process VM:** runs one program (Java Virtual Machine).
  - **System VM:** full computer running a full OS (VirtualBox, VMware, Hyper-V).
- **Steps to set up a VM:** create the VM → give virtual disk → attach virtual network adapter → install guest OS → activate it → install drivers/guest additions.
- **Benefits of a VM:** isolation, run many OS on one machine, lower cost and energy, easy backup/clone/restore, run old apps, safe testing.

### Hypervisor types
| Point | Type 1 (bare-metal) | Type 2 (hosted) |
|---|---|---|
| Runs on | Directly on hardware | On top of a host OS (as an application) |
| Performance | High, direct hardware access | Lower, requests go through host OS |
| Security | Better isolation | Weaker; if host OS is hacked, VMs are at risk |
| Used in | Data centers, cloud (AWS, Azure) | Personal PCs, labs, testing |
| Examples | VMware ESXi, Microsoft Hyper-V, KVM, Xen, Citrix XenServer | VirtualBox, VMware Workstation/Player, Parallels |

- **Type 2 hypervisor (written question):** installed like a normal app in Windows/macOS/Linux; guest VMs run above the host OS. Good for easy multitasking and testing, but slower because of the OS layer.

### Server virtualization
- One physical server is divided into **many virtual servers**, each with its own OS, CPU, RAM and storage.
- Example: VMware vSphere running a Linux web server, a Windows database server and a Linux mail server on the same box.
- **How it helps the physical server:** higher hardware use, server consolidation, lower cost, less power and space, easy disaster recovery, each virtual server restarts separately.
- **Disadvantages:** if the host fails all VMs go down; needs lots of RAM; complex setup; some old apps do not work well.

### Benefits of virtualization
- Better hardware utilization and lower cost.
- Faster deployment of servers.
- Isolation and security between VMs.
- Easy scalability and flexibility.
- Live migration (move a VM between hosts with no downtime), snapshots, disaster recovery.
- **Top virtual platform software:** VMware (vSphere/ESXi, Workstation), Microsoft Hyper-V, Oracle VirtualBox, KVM, Citrix XenServer/Xen. (VMware is the software most used for virtualization — MCQ answer.)

### Disadvantages of virtualization
- High initial cost; management gets complex with many VMs.
- Security risks from extra layers; needs skilled staff.
- Data sits on shared resources.

### Types of virtualization
| Type | Idea | Example |
|---|---|---|
| Server (hardware) | One server → many VMs | VMware vSphere |
| Desktop | Desktops run on central servers | Amazon WorkSpaces |
| Storage | Many disks → one pool | SAN, Amazon S3 |
| Network | Virtual networks on physical network | AWS VPC |
| Application | Apps run remotely, no install | Citrix Virtual Apps |
| Data | One view over many data sources | Denodo |

### Worked example: how many VMs fit? (Officer IT question)
- Server: **32 cores, 96 GB RAM, 4 TB (4000 GB) storage**. Each VM: **4 cores, 16 GB RAM, 500 GB storage**.
- CPU limit = 32 ÷ 4 = **8 VMs**.
- RAM limit = 96 ÷ 16 = **6 VMs**.
- Storage limit = 4000 ÷ 500 = **8 VMs**.
- Maximum VMs = the smallest = **6 VMs**. The **RAM** is the limiting resource.
- After 6 VMs: uses 24 cores, 96 GB RAM, 3000 GB. Left: 8 cores, 0 GB RAM, 1000 GB storage.
- Formula: `Max VMs = min( floor(cores/cores per VM), floor(RAM/RAM per VM), floor(storage/storage per VM) )`. (The calculation method is the writer's own worked example, **not from GfG**.)

```mermaid
flowchart TD
  HW["Physical Server (CPU, RAM, Disk)"] --> H["Hypervisor"]
  H --> V1["VM 1: Linux + Web"]
  H --> V2["VM 2: Windows + DB"]
  H --> V3["VM 3: Linux + Mail"]
```
The hypervisor splits one physical server into many isolated virtual machines.

*Source (GfG): Virtualization in Cloud Computing and Types; What is a Hypervisor; Virtual Machines in Operating System; Server Virtualization; Pros and Cons of Virtualization — https://www.geeksforgeeks.org/cloud-computing/virtualization-cloud-computing-types/ ; https://www.geeksforgeeks.org/cloud-computing/what-is-a-hypervisor/ ; https://www.geeksforgeeks.org/operating-systems/virtual-machines-in-operating-system/ ; https://www.geeksforgeeks.org/computer-networks/server-virtualization/ ; https://www.geeksforgeeks.org/cloud-computing/pros-and-cons-of-virtualization-in-cloud-computing/. The VM-count calculation is not from GfG.*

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

## Distributed, Cluster & Grid Computing (with MapReduce) (0, 4)

### Centralized vs distributed computing
| Point | Centralized | Distributed |
|---|---|---|
| Idea | One central computer does all work | Many independent computers work together on one task |
| Failure | Single point of failure | Other nodes keep working if one fails |
| Scalability | Limited | Add nodes easily |
| Example | Old mainframe with dumb terminals | Web services, cloud, online games, Hadoop |

- (The centralized definition and example are **not from GfG**; the distributed side is from GfG.)

### Distributed computing
- **Definition:** a network of **independent computers** that work together to finish a common task, sharing parallel processing. No single machine is the boss.
- **Features / benefits:**
  - **Scalability** – add nodes easily.
  - **Fault tolerance** – other nodes continue if one fails.
  - **Resource sharing** – CPU, memory and storage are shared.
  - **Cost-effective** – use normal hardware instead of an expensive supercomputer.
- **Examples:** web services across many servers, multiplayer games, cloud services, big data with Apache Hadoop.

### Cluster computing
- Two or more **homogeneous** (same type) computers joined as **one unified system**, usually by fast **LAN**, in one place.
- A central server does scheduling; nodes cannot leave on their own.
- **Good:** easy to manage, high power, fault tolerance. **Bad:** limited to one location, costly identical hardware.
- **Use:** web/application servers, databases.

### Grid computing
- A network of **homogeneous or heterogeneous** computers in **different locations** that share **unused** power to solve big problems.
- Connected by internet/slower networks; decentralized; nodes join voluntarily.
- **Good:** very scalable, uses existing resources, flexible. **Bad:** hard to manage, performance varies.
- **Use:** weather forecasting, drug discovery, simulations.

### Cluster vs grid (exam table)
| Aspect | Cluster | Grid |
|---|---|---|
| Nodes | Homogeneous | Heterogeneous possible |
| Location | Close together | Geographically spread |
| Network | Fast LAN | Internet / slow links |
| Control | Centralized | Decentralized |
| Resources | Dedicated | Contributed spare capacity |
| Function | One single system | Autonomous nodes |
| Examples | WebLogic, databases | Simulations, prediction models |

### Distributed vs grid
- Grid is a **special form of distributed computing** for large tasks with **heterogeneous** systems across locations. Distributed is broader (any independent computers, cloud, games).

### MapReduce (used for the "green, red, yellow, blue" question)
- MapReduce runs huge data jobs **in parallel** on a **cluster of normal machines**.
- **Phases:**
  1. **Map:** each mapper reads its part and outputs (key, value) pairs.
  2. **Shuffle & sort:** same keys are grouped: (key, [values]).
  3. **Reduce:** reducer combines the values of each key into the final result.
  4. **Combine (optional):** small local reduce to speed up shuffle.
- **Design for the colours question (design is not from GfG; the phases are):**
  - Input: a big list like `green, red, yellow, blue, green, red, ...` split across servers.
  - **Map:** each server emits `(green,1) (red,1) ...` for every colour it sees.
  - **Shuffle:** collect `green:[1,1,1]`, `red:[1,1]`, `yellow:[1]`, `blue:[1,1]`.
  - **Reduce:** add the numbers → `green=3, red=2, yellow=1, blue=2`.
- **Uses:** word count, log analysis, indexing, ETL. **Limits:** not real-time, high disk latency.

```mermaid
flowchart LR
  D["Input data split"] --> M1["Mapper 1"]
  D --> M2["Mapper 2"]
  D --> M3["Mapper 3"]
  M1 --> SH["Shuffle and Sort"]
  M2 --> SH
  M3 --> SH
  SH --> R["Reducer"]
  R --> O["Final output"]
```
Mappers work in parallel on parts of the data. Shuffle groups keys and the reducer gives the final answer.

*Source (GfG): Difference between Grid Computing and Cluster Computing; Distributed Computing vs Grid Computing; Map Reduce and its Phases — https://www.geeksforgeeks.org/computer-networks/difference-between-grid-computing-and-cluster-computing/ ; https://www.geeksforgeeks.org/system-design/distributed-computing-vs-grid-computing/ ; https://www.geeksforgeeks.org/big-data/mapreduce-understanding-with-real-life-example/. Centralized computing and the colour-count design are not from GfG.*

**Previous Written questions:**
- **(ক) উদাহরণসহ distributed এবং centralized computing -এর সংজ্ঞা লিখুন।** *[প্রাসঙ্গিক টেকনিক্যাল, বিষয় কোড: ১০৫, মান: ৮০ - পাসপোর্ট অফিস সহকারী প্রোগ্রামার এক্সাম: ২০২৪]*
- **Difference between cluster computing and grid computing.** *[BDCCL Assistant Manager (Cloud) 14.10.2022 compact it 750 (ET: N/A)]*
- **Imagine data in a system is green, red, yellow and blue in the system using distributed server in parallel. Design the system using reduce map.** *[BDCCL Assistant Manager (Cyber Security) 14.10.2022 compact it 755 (ET: N/A)]*
- **(খ) Distributed processing কী? উহার বৈশিষ্ট্য ও সুবিধাগুলো লিখুন।** *[16th NTRCA Lecturer (ICT) (ICT): 2019 compact it 1094 (ET: N/A)]*

## Containers & Docker (VM vs Container) (1, 2)

### What is a container?
- A container packs an **application + its libraries and dependencies** into one unit.
- Containers **share the host OS kernel**. They do not carry a full guest OS, so they are small and fast.
- Containers give **OS-level (software) virtualization**; VMs give **hardware virtualization**.

### What is Docker?
- **Docker** is a platform that builds and runs containers. It solves the "works on my machine" problem: the same container runs the same way on a laptop, test server or cloud.
- **Docker architecture (client–server):**
  - **Docker Client (CLI):** you type `docker run`; it sends the command to the daemon.
  - **Docker Daemon (dockerd):** background service that manages images, containers, networks and volumes.
  - **Docker Registry:** stores images. **Docker Hub** is the biggest public registry.
- **Key parts:**
  | Part | Meaning |
  |---|---|
  | Dockerfile | Text file with steps to build an image |
  | Image | Read-only template (blueprint) |
  | Container | Running instance of an image |
  | Docker Hub | Cloud repository to push/pull images |
  | Docker Engine | Core that creates and runs containers |
- **Common commands:** `docker pull`, `docker run`, `docker ps`, `docker stop`, `docker start`, `docker push`, `docker login`.

### Docker Hub (MCQ: "What is Docker Hub and Docker?")
- **Docker = a container platform. Docker Hub = a cloud-based registry/repository** where people upload (push) and download (pull) container images.
- Public repositories are open to all; private ones need permission. It has official images (Nginx, Python, Ubuntu), automated builds, webhooks and image scanning.

### VM vs container
| Point | Virtual machine | Container (Docker) |
|---|---|---|
| Virtualizes | Hardware | Operating system |
| OS | Each VM has its own OS | Shares the host OS kernel |
| Size | GBs | MBs |
| Startup | Minutes (boots a full OS) | Seconds |
| Isolation / security | Strong (stronger) | Moderate (shared kernel) |
| Resource use | Heavy | Light; more containers per host |
| OS support | Any OS | Mostly Linux based |
| Tool | Hypervisor (ESXi, KVM, VirtualBox) | Docker Engine |
| Best for | Full OS, strong isolation, mixed OS | Microservices, CI/CD, fast scaling |

### Why Docker starts fast
- A VM boots like a real computer: BIOS → bootloader → kernel → services. It takes minutes.
- A container just asks the host kernel to start a process, like opening a browser.

### Exam scenarios
- **Windows app moved to a Linux server. What problem? Can Docker solve it?**
  - Problem: different OS, libraries, paths and versions can make the app fail ("works on my machine").
  - **Docker helps:** it packs the app with its dependencies so it runs the same everywhere. Note that Docker containers share the **host kernel**, so a Windows-based app cannot directly run in a Linux container. A Linux-based app packed in Docker will run on any Linux host; a Windows app needs a Windows container or a re-build. (The last detail is **not from GfG**.)
- **Submarine cable station: 4 VMs on one server or 4 containers on another? Which and why?** (Approach chosen by the writer, **not from GfG**.)
  - Choose **containers** for DNS, web, monitoring and management tools: lighter, faster start, use less RAM, easy scaling, easy updates.
  - Choose **VMs** where strong isolation or a different OS is needed, e.g. the **database** or security-critical services.
  - A good answer: mix them, VMs for isolation, containers for efficiency.

```mermaid
flowchart TD
  subgraph VMS["Virtual Machines"]
    A1["App + Guest OS"] --> H["Hypervisor"]
    A2["App + Guest OS"] --> H
  end
  subgraph CONT["Containers"]
    B1["App"] --> DE["Docker Engine"]
    B2["App"] --> DE
  end
  H --> HW["Host hardware"]
  DE --> OS["Host OS + kernel"]
```
VMs carry their own OS on top of a hypervisor. Containers share one host OS through Docker Engine, so they are lighter.

*Source (GfG): What is Docker; What is Docker Hub; Difference between Virtual Machines and Containers; How is Docker different from a VM — https://www.geeksforgeeks.org/devops/introduction-to-docker/ ; https://www.geeksforgeeks.org/devops/what-is-docker-hub/ ; https://www.geeksforgeeks.org/difference-between-virtual-machines-and-containers/ ; https://www.geeksforgeeks.org/devops/how-is-docker-different-from-a-virtual-machine/. The Windows→Linux answer and submarine-cable recommendation are not from GfG.*

**Previous MCQ questions:**
- **What is Docker Hub and Docker?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xxii (ET: DU)]*

**Previous Written questions:**
- **VM vs Container in Submarine Cable Network: [BSCCPL AME 21-08-2026 (BUET)] A national submarine cable landing station provides international connectivity to several organizations. The organization wants to deploy DNS, Web, Database, Monitoring, and Network Management services on a shared physical server. The network administrator is considering two approaches:**
- **What is docker? An application running on windows server shifted in linux server. What problem will occur? Can Docker solve it?** *[Microcredit Regulatory Authority Assistant Maintenance Engineer 2020 compact it 1036 (ET: BUET)]*

## Cloud Storage, Cloud Database & Colocation (1, 2)

### What is cloud storage?
- Cloud storage saves your data on **remote servers run by a provider**, reached over the internet. Examples: Google Drive, Dropbox, OneDrive, iCloud, Amazon S3.
- **How it works:** upload → stored in data centers with **many copies** → accessed from any device after login → changes **sync** across devices → encrypted and backed up.
- **Types of storage:**
  | Type | Idea | Use |
  |---|---|---|
  | Block | Raw disk-like volumes | Databases, fast apps |
  | File | Shared folders (NAS) | File sharing |
  | Object | Objects in flat containers, via HTTP | Media, backups (Amazon S3) |
- **Architecture:** frontend (apps, APIs) → backend (object/block/file storage + metadata) → control layer → network layer (HTTPS, CDN).
- **Security:** encryption at rest and in transit, MFA, role-based access, redundancy across data centers, compliance (GDPR, HIPAA).

### Advantages and disadvantages
| Good | Bad |
|---|---|
| Pay only for use, no hardware | Needs internet and power |
| Easy sharing by link | Less physical control |
| Scale storage on demand | Slow internet = slow access |
| Auto backups, disaster recovery | Extra fees for transfer/overuse |

### Cloud storage vs traditional storage (exam table)
| Point | Cloud storage | Traditional storage |
|---|---|---|
| Location | Remote provider servers | Local hardware (HDD, SSD, USB) |
| Maintenance | Provider does it | Manual, by user |
| Access speed | Depends on network | Fast, no internet needed |
| Sharing | Easy, dynamic, by link | Needs physical media |
| Reliability | High, quick recovery | Needs big setup |
| Security | Many security tools built in | Exposed to malware if unmanaged |
| Examples | Dropbox, Amazon Drive | HDD, SSD, USB |

### Cloud database
- A cloud database is a database **built, hosted and used through cloud infrastructure**. It gives scalability, flexibility and lower cost.
- **DBaaS (Database as a Service)** = managed database. Provider does setup, patching, backups and failover. You pay per use and use it through APIs.
- **Features:** auto scaling, high availability (replication), automatic failover, caching, regular updates, many engines (MySQL, PostgreSQL, MongoDB).
- **Examples:** Amazon RDS, Amazon Aurora, DynamoDB (NoSQL), Google Cloud SQL, BigQuery, Azure SQL Database, MongoDB Atlas, Snowflake, Oracle Autonomous DB.
- **Pros:** automatic scaling, high availability, backups, pay-as-you-go. **Cons:** shared resources can slow down, less customisation, hidden costs, hard to move large data.

### Colocation and disaster recovery (MCQ)
- **Colocation** = you rent space, power and cooling in someone's data center but bring **your own hardware**.
- MCQ: "Which is NOT a common reason to choose colocation for disaster recovery instead of building a new data center?" → **Full control of hardware**. Reasons that are common: lower cost, ready facilities, geographic separation, reliable power and network. (The exact colocation reasons are **not from GfG**.)
- Cloud DR uses **geo-redundant** data centers; if one site fails, another continues.

```mermaid
flowchart LR
  U["User"] --> API["Storage API / App"]
  API --> C["Control Layer"]
  C --> O["Object Storage"]
  C --> B["Block Storage"]
  C --> F["File Storage"]
  O --> R["Replicas in other data centers"]
```
Users reach storage through an API. Data is stored in different formats and copied to other data centers for safety.

*Source (GfG): What is Cloud Storage; Difference between Cloud Storage and Traditional Storage; Overview of Database as a Service; Top 10 Cloud Databases; Data Backup and Disaster Recovery — https://www.geeksforgeeks.org/devops/storage-systems-in-cloud/ ; https://www.geeksforgeeks.org/dbms/difference-between-cloud-storage-and-traditional-storage/ ; https://www.geeksforgeeks.org/software-engineering/overview-of-database-as-a-service/ ; https://www.geeksforgeeks.org/blogs/cloud-databases/ ; https://www.geeksforgeeks.org/cloud-computing/what-is-data-backup-and-disaster-recovery/. The colocation reasoning is not from GfG.*

**Previous MCQ questions:**
- **Which of these is not a common reason businesses choose to go with a data center colocation service for disaster recovery instead of building a new data center?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 114 (ET: N/A)]*

**Previous Written questions:**
- **What is cloud computing? Why is it used? State the difference between cloud storage and traditional storage.** *[Combined Bank Officer (IT) 09.05.2026 debug it (ET: N/A)]*
- **Describe the cloud base database briefly.** *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 compact it 677 (ET: N/A)]*

## Multi-Tenancy & SaaS Architecture (0, 2)

### Definition
- **Multi-tenancy:** **one running copy of a software** serves **many customers (tenants)**. Each tenant's data is **isolated and invisible** to others.
- **Tenant** = a customer or organization using the shared system.
- **Analogy:** a bank. Many depositors use the same bank, but each has a private account.
- Multi-tenancy is mainly used in **SaaS**. It is different from **multi-instance** (each customer gets a separate copy).

### How SaaS and multi-tenancy are related
- SaaS delivers software over the internet. To keep cost low, the provider runs **one shared app** for all customers = multi-tenant architecture.
- So multi-tenancy is the **design method** that makes SaaS cheap and easy to update. Examples: Salesforce, Slack, Gmail, Microsoft 365.

### Advantages
- Best use of shared resources; lower cost for customers.
- Provider saves hardware, power and cooling.
- One update goes to **all tenants** at once.
- Fast onboarding of new tenants.
- Easy central management and scaling.

### Disadvantages
- Data is stored by a third party, so security risk.
- Unauthorized access can hurt data.
- **Noisy neighbour:** one tenant's heavy use can slow others.
- **Single point of failure:** one instance is used by all.
- Limited customisation; complex compliance.
- Why it helps the provider: fewer servers, less admin work, higher utilization, lower cost per customer.

### Multi-tenant database models
| Model | Idea | Good | Bad |
|---|---|---|---|
| Isolated (single-tenant) | Own app and own database per tenant | Best isolation and security | Very costly |
| Shared app, **separate database** per tenant | One app, one DB per tenant | Strong isolation, simpler app | Many DBs to manage |
| Shared DB, **separate schema** | One DB, one schema per tenant | Balanced isolation and cost | Schema conflicts, migration effort |
| **Shared DB, shared schema** (shared everything) | One DB, tenant ID column | Cheapest, easiest to scale | Weakest isolation, risky, may slow down |
| Hybrid | Mix of models | Flexible | Complex |

### Single-tenant vs multi-tenant
| Factor | Single-tenant | Multi-tenant |
|---|---|---|
| Cost | Higher per customer | Lower |
| Isolation | Complete | Logical |
| Customisation | High | Limited |
| Updates | Per customer | One update for all |
| Resource use | Low | High |

### Exam case: multi-vendor e-commerce — one DB or a DB per vendor?
- (The recommendation is the writer's reasoning, **not from GfG**; the models are from GfG.)
- **Single shared database (shared schema, `vendor_id` column):** cheaper, simple to scale, easy reports. Good for **many small vendors**.
- **Separate database per vendor:** strong isolation and easy per-vendor backup; but costly and hard to manage for thousands of vendors.
- **Recommended answer:** start with a **shared database and shared (or separate) schema** with strict tenant-ID rules and access control; give **large or regulated vendors** their own database (a **hybrid** model). Reason: cost, easy scaling, quick onboarding, while protecting sensitive data.

```mermaid
flowchart TD
  T1["Tenant A"] --> APP["One shared SaaS app"]
  T2["Tenant B"] --> APP
  T3["Tenant C"] --> APP
  APP --> DB1["Data A (isolated)"]
  APP --> DB2["Data B (isolated)"]
  APP --> DB3["Data C (isolated)"]
```
All tenants use the same app. Their data stays logically separate.

*Source (GfG): Multitenancy in Cloud Computing; Multi-Tenancy Architecture – System Design — https://www.geeksforgeeks.org/multitenancy-in-cloud-computing/ ; https://www.geeksforgeeks.org/system-design/multi-tenancy-architecture-system-design/. The e-commerce database recommendation is not from GfG.*

**Previous Written questions:**
- **What is SaaS and multi-tenant architecture? How are they related? What are the advantages and disadvantages of multi-tenancy? For a multi-vendor e-commerce application, you can choose a database architecture where you can put all the vendors in a single database or each vendor in a separate database. Which architecture will you follow and why?** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 328 (ET: BIBM)]*
- **What do you mean by multi-tenancy in the cloud? Why is it beneficial for cloud service providers?** *[BDCCL Assistant Manager (Cloud) 14.10.2022 compact it 749 (ET: N/A)]*

## Scalability & Elasticity (Horizontal and Vertical Scaling) (0, 2)

### Scalability
- **Scalability** = ability of a system to handle **growing workload** by adding resources. Best for **steady, long-term growth**.
- Example: a company database grows every year, so capacity is raised **permanently**.

### Types of scaling
| Type | Meaning | Example |
|---|---|---|
| **Vertical (scale-up)** | Make one server stronger (more CPU/RAM/disk) | MySQL from 16 GB to 64 GB RAM |
| **Horizontal (scale-out)** | Add more servers and share the load | Add web servers behind a load balancer |
| **Diagonal** | Both: scale up first, then out | Mix of both |

### Vertical vs horizontal
| Aspect | Horizontal | Vertical |
|---|---|---|
| Method | Add machines | Upgrade one machine |
| Limit | Almost unlimited | Hardware limit |
| Fault tolerance | Better (other nodes take over) | Single point of failure |
| Complexity | Higher (needs load balancer, distributed DB) | Simple |
| Cost | Cheaper at large scale | Costly at high end |
| Downtime | Usually none | May need restart |
| Examples | Netflix, Amazon Auto Scaling | Upgrading DB server RAM |

### Elasticity
- **Elasticity** = the cloud **automatically adds and removes** resources when demand goes up and down. Best for **sudden, temporary** spikes.
- Example: an online shop in the Christmas sale. Resources scale up for the sale and shrink after it. You pay only for what you used.

### Elasticity vs scalability (exam table)
| Aspect | Elasticity | Scalability |
|---|---|---|
| Time | Short-term, temporary | Long-term, permanent |
| Change | Up **and** down, dynamic | Mostly upward, static |
| Trigger | Sudden or seasonal demand | Planned steady growth |
| Planning | Reactive, automatic | Proactive, planned |
| Suits | Unpredictable workload | Consistent growth |

### Server rack diagram (written question)
```
VERTICAL (scale up)                     HORIZONTAL (scale out)

 Rack                                    Rack
 +--------------------+                  +---------+ +---------+ +---------+
 | Server (small)     |  -- upgrade ->   | Server1 | | Server2 | | Server3 |
 | 4 CPU, 16 GB       |                  | 4 CPU   | | 4 CPU   | | 4 CPU   |
 +--------------------+                  +---------+ +---------+ +---------+
        |                                     \          |          /
        v                                      \    Load Balancer  /
 +--------------------+                              (shares traffic)
 | Same server, bigger|
 | 16 CPU, 64 GB      |
 +--------------------+
```
- Vertical: **one bigger box**. Horizontal: **many boxes + a load balancer**.

### Which to choose?
- Use **vertical** for small apps and quick fixes; use **horizontal** for large, high-availability systems. Big companies use a **hybrid** approach.

```mermaid
flowchart LR
  L["Load grows"] --> V["Vertical: bigger server"]
  L --> H["Horizontal: more servers"]
  H --> LB["Load balancer"]
  L --> E["Elasticity: auto add/remove"]
```
When load grows, you either upgrade one server, add more servers, or let the cloud do it automatically.

*Source (GfG): Scalability and Elasticity in Cloud Computing; Horizontal and Vertical Scaling – System Design — https://www.geeksforgeeks.org/cloud-computing/scalability-and-elasticity-in-cloud-computing/ ; https://www.geeksforgeeks.org/system-design/system-design-horizontal-and-vertical-scaling/. The ASCII rack sketch is the writer's own drawing (not from GfG).*

**Previous Written questions:**
- **Server rack digram to draw horizontal and vertical scalling.** *[RPGCL Assistant Manager (ICT) 2022 compact it 655 (ET: BUET)]*
- **Difference between elasticity and scalability of resources in the cloud.** *[BDCCL Assistant Manager (Cloud) 14.10.2022 compact it 749 (ET: N/A)]*

## Edge Computing & Fog Computing (0, 2)

### Edge computing
- **Definition:** data is processed **close to where it is created** (sensors, devices, local gateways), not only in a far-away cloud.
- **Need for an edge server (written question):**
  - **Low latency:** decisions in milliseconds, e.g. self-driving cars.
  - **Save bandwidth:** less data sent to the cloud.
  - **Privacy:** sensitive data stays local.
  - **Works when internet is weak or down** (offline capability).
  - **Less dependence on the cloud** and lower cost.
- **How it works:** device/sensor → nearby edge server or gateway (process and decide) → only needed data goes to the cloud.
- **Uses:** autonomous vehicles, fleet management, healthcare wearables, smart cities, gaming, security cameras, IoT.

### Advantages and disadvantages
| Advantages | Disadvantages |
|---|---|
| Speed and low latency | Hard to manage many devices |
| Lower bandwidth cost | Limited CPU/storage on devices |
| Better privacy and compliance | Still needs some connectivity to sync |
| Works offline | More attack surface, tampering risk |

### Fog computing
- **Fog** is an **extra layer between edge devices and the cloud**. Fog nodes collect data from many edge devices, **filter and aggregate** it, send only the important part to the cloud and drop the rest.
- Fog nodes: routers, gateways, local servers, base stations.

### Edge vs fog (exam table)
| Aspect | Edge | Fog |
|---|---|---|
| Location | On or next to the device | Between edge and cloud (gateway, ISP point) |
| Distance from source | Very close | Middle |
| Processing power | Small per node | Stronger per node |
| Bandwidth to cloud | Lowest | Medium |
| Privacy | Highest | Medium |
| Main benefit | Instant local decisions | Filtering, regional analytics |
| Scope | Device level | Wider network |

### Edge vs cloud
- Cloud = big central data centers, high power, higher delay. Edge = local, low delay, small power. They **work together**.

### Example
- Tesla-style self-driving car: sensors detect an obstacle. A delay could be dangerous, so processing happens on the car (edge). Fog nodes along the road can combine traffic data; the cloud stores history and trains models.

```mermaid
flowchart LR
  D["IoT Devices / Sensors"] --> E["Edge Device / Gateway"]
  E --> F["Fog Nodes (filter)"]
  F --> C["Cloud (store, analyse)"]
```
Data moves outward in steps. Each step is farther from the device but more powerful.

*Source (GfG): Edge Computing; Difference Between Edge Computing and Fog Computing — https://www.geeksforgeeks.org/edge-computing/ ; https://www.geeksforgeeks.org/software-engineering/difference-between-edge-computing-and-fog-computing/*

**Previous Written questions:**
- **What is the need of edge server?** *[Bangladesh Oil Gas Mineral Corporation (PetroBangla) Assistant Manager (CSE/IT) 31.06.2024 compact it 1455 (ET: BUET)]*
- **(গ) Edge Computing এর ধারণা সংক্ষেপে উপস্থাপন করুন।** *[প্রাসঙ্গিক টেকনিক্যাল, বিষয় কোড: ১০৫, মান: ৮০ - পাসপোর্ট অফিস সহকারী প্রোগ্রামার এক্সাম: ২০২৪]*

## High Availability, Redundancy & Failover (0, 1)

### What is high availability (HA)?
- **High availability** means a system stays **up and reachable almost all the time**, even when a part fails.
- It is measured as **uptime %** (99%, 99.9%, 99.99%...). Goal: minimum downtime.
- **Why important:** less downtime, reliability, meeting SLAs, better user experience, disaster protection (banks, hospitals).

### Key metrics
| Metric | Meaning | Example |
|---|---|---|
| **MTBF** | Mean Time Between Failures (higher is better) | 1000 hours, 5 failures → 200 h |
| **MTTR** | Mean Time To Repair (lower is better) | 2 h to restore → 2 h |
| MTTD / MTTF | Time to detect / time to failure | |
| **RTO / RPO** | Max downtime / max data loss allowed | |

- Formula: `Availability = MTBF / (MTBF + MTTR)` (not from GfG).
- Yearly downtime (not from GfG): 99% ≈ 3.65 days; 99.9% ≈ 8.8 hours; 99.99% ≈ 53 minutes; 99.999% ≈ 5 minutes.

### Techniques
- **Redundancy** (extra servers, disks, links, power).
- **Load balancing** across servers.
- **Failover** (automatic switch to backup).
- **Replication** and backup, disaster recovery.
- **Monitoring and alerts**, scalability.
- Spread across multiple servers, data centers or regions to avoid a **single point of failure (SPOF)**.

### Redundancy modes
| Mode | Meaning |
|---|---|
| Hot-cold | Primary works; backup idle until needed |
| Hot-warm | Primary read/write; secondary helps with reads |
| Hot-hot | All servers active, data kept in sync |

### Active-passive vs active-active
| Aspect | Active-passive | Active-active |
|---|---|---|
| Servers | One active, others idle standby | All serve traffic |
| Failover | Needs activation time | Automatic re-routing |
| Resource use | Wasted standby | Efficient |
| Cost / complexity | Lower / simple | Higher / complex |
| Example | Bank core systems | CDNs, Amazon, Facebook |

- **Failover steps (active-passive):** heartbeat detects failure → failover starts → traffic redirected → standby becomes active → recovery.

### Exam case: DNS must stay up if one server fails (BSCCPL question)
- The answer below applies GfG ideas; the mapping to the scenario is the writer's own (**not from GfG**).
- **Where VM/container technology helps (server level):**
  - Run **two or more DNS instances** as VMs or containers on **different physical servers**.
  - If one physical server fails, the other DNS instance still answers.
  - VMs can be **live-migrated or restarted** on another host; containers restart quickly with an orchestrator.
  - Snapshots and images give fast rebuild.
- **Where network redundancy is required (network level):**
  - Virtualization cannot help if the **network path** fails. Use **redundant switches, routers, links, power feeds** and a second upstream/cable path.
  - Use **load balancer or anycast/secondary DNS IPs** so clients can reach a healthy instance.
  - Place servers in **different racks or sites**.
- **Summary:** VM/container = protects against **server** failure. Network redundancy = protects against **link/device** failure. You need both.

```mermaid
flowchart TD
  C["Clients"] --> LB["Load Balancer / Anycast"]
  LB --> S1["DNS on Server 1"]
  LB --> S2["DNS on Server 2"]
  S1 --> N1["Network path A"]
  S2 --> N2["Network path B"]
```
Two DNS instances on two servers and two network paths mean one failure does not stop the service.

*Source (GfG): High Availability in System Design; Active-Passive & Active-Active Architecture — https://www.geeksforgeeks.org/system-design/what-is-high-availability-in-system-design/ ; https://www.geeksforgeeks.org/system-design/active-passive-active-active-architecture-for-high-availability-system/. The availability formula, downtime table and DNS case answer are not from GfG.*

**Previous Written questions:**
- **High-Availability Design: [BSCCPL AME 21-08-2026 (BUET)] A submarine cable operator wants to ensure that a DNS service remains available even if one physical server fails. where VM/container technology helps and where network redundancy is required.**

## Cloud Security, Audits & Compliance (0, 1)

### What is cloud security?
- Cloud security protects **data, apps and services** in the cloud from threats and unauthorized access.

### Shared responsibility model
- **Provider = security OF the cloud:** data center, hardware, network, hypervisor.
- **Customer = security IN the cloud:** access control, data encryption, configuration, firewalls, apps.
| Model | Provider secures | Customer secures |
|---|---|---|
| IaaS | Hardware, data center, network | OS, apps, data, firewalls |
| PaaS | Servers, OS, runtime | App config, data access, API security |
| SaaS | Almost everything | User access, passwords |

### Four types of security controls
| Control | Purpose | Examples |
|---|---|---|
| Deterrent | Discourage attackers | Warning banners, visible policies |
| Preventive | Stop attacks before they happen | IAM, least privilege, firewalls, encryption |
| Detective | Find incidents quickly | IDS, log monitoring, SIEM, CloudTrail |
| Corrective | Limit damage and recover | Backups, DR plans, patching |

### Core components of cloud security architecture
- **IAM** (MFA, RBAC, least privilege), **data protection** (AES-256 at rest, TLS in transit), **network security** (firewalls, VPN, zero trust), **threat detection** (SIEM), **compliance and governance**.
- **Principles:** defense in depth, least privilege, data-centric security, resilience, and the **CIA triad** (Confidentiality, Integrity, Availability).

### How assessments and audit reports help (the exam question)
- (The direct answer is built from GfG's compliance and vulnerability ideas; GfG has no page on "audit reports" itself.)
- **Vulnerability assessment** scans systems (servers, cloud, web apps) to find **weak points**, **misconfigurations, insecure APIs, missing patches** before attackers do. Tools: Nessus, OpenVAS, Qualys.
- **Security audit** is a full check of settings, access rights, logs and policies. It highlights **weak points and high-risk behaviour**.
- **Compliance audit** checks the cloud against standards like **ISO 27001, GDPR, HIPAA, PCI DSS**.
- **Audit reports** list findings, risk level and fixes. They:
  1. Show which vulnerabilities exist and how serious they are.
  2. Give a **fix-priority list** for the team.
  3. Give **evidence for regulators** and customers (audit trail).
  4. Track improvement over time.
  5. Support **continuous compliance** with **CSPM tools** (Prisma Cloud, AWS Config, Azure Security Center) that scan automatically.
- Result: fewer breaches, better **security posture**, less legal risk, more customer trust.

### Compliance frameworks
| Standard | Area |
|---|---|
| GDPR | Data privacy (EU) |
| HIPAA | Healthcare data |
| PCI DSS | Payment cards |
| ISO 27001 | Information security management |

### Top cloud threats
- Misconfigured storage, phishing / account hijacking, insecure APIs, insider threats, ransomware, DoS attacks, data loss.
- **Defenses:** MFA, encryption, least privilege, monitoring, offline backups, regular patching.

```mermaid
flowchart LR
  A["Vulnerability scan"] --> B["Audit and assessment report"]
  B --> C["Fix priority list"]
  C --> D["Remediation"]
  D --> E["Compliance evidence"]
  E --> A
```
Assess, report, fix, prove compliance, then repeat. This loop keeps the cloud secure.

*Source (GfG): Cloud Computing Security; Cloud Security Architecture; Security Issues in Cloud Computing — https://www.geeksforgeeks.org/software-engineering/cloud-computing-security/ ; https://www.geeksforgeeks.org/devops/cloud-security-architecture/ ; https://www.geeksforgeeks.org/cloud-computing/security-issues-in-cloud-computing/. The step-by-step "how audit reports help" answer is not directly from GfG.*

**Previous Written questions:**
- **How do assessment and audit reports help detect vulnerabilities and ensure compliance to cloud security posture?** *[Bangladesh Satellite Company Limited Assistant Engineer (CSE) 23.08.2025 compact it 1431 (ET: BUET)]*

## Cloud Deployment Models (Public, Private, Hybrid, Community, Multi-cloud) (0, 0)

**Why it may come in exams:** Questions already ask about "types of cloud computing" and "service models". Deployment models are the natural companion and are asked in almost every cloud paper.

### What is a deployment model?
- It says **where the cloud runs and who can use it**. (Service models say **what** is delivered.)

### The five models
| Model | Who owns/uses | Examples |
|---|---|---|
| **Public cloud** | Third party owns; open to anyone over the internet; **multi-tenant**; pay-as-you-go | AWS EC2, Azure, GCP |
| **Private cloud** | One organization only; dedicated infrastructure | VMware vCloud, OpenStack |
| **Hybrid cloud** | Public + private connected together | AWS Outposts, Azure Stack, Google Anthos |
| **Community cloud** | Shared by organizations with common needs (e.g. banks, government, research) | CloudSigma, Nextcloud |
| **Multi-cloud** | Several public providers used together | Kubernetes, Red Hat OpenShift |

### Public cloud
- **Good:** easy scaling, no big upfront cost, good for startups.
- **Bad:** less control, shared infrastructure raises breach risk, low transparency.

### Private cloud
- **Good:** data stays inside, highest security and control, can follow special rules (compliance).
- **Bad:** high setup and running cost, needs skilled staff, limited reach.

### Hybrid cloud
- Keep **sensitive data in private cloud**, use **public cloud for extra capacity** (cloud bursting).
- **Good:** lower cost, faster, flexible security. **Bad:** hard to manage, needs skills, mixed security levels.

### Community cloud
- **Good:** cost shared, more secure than public, less than private. **Bad:** not for all businesses, hard to share responsibility.
- Uses: media, healthcare, energy, scientific research.

### Multi-cloud
- **Good:** avoids **vendor lock-in**, picks best service, better availability. **Bad:** complex, higher cost, compatibility problems.

### Comparison
| Aspect | Public | Private | Hybrid |
|---|---|---|---|
| Infrastructure | Shared | Dedicated | Mix |
| Cost | Pay-as-you-go | High upfront | Variable |
| Security / control | Lower | Highest | Shared, complex |
| Scalability | Very high | Limited | High |

```mermaid
flowchart TD
  D["Deployment models"] --> P["Public"]
  D --> Pr["Private"]
  D --> H["Hybrid = Public + Private"]
  D --> C["Community"]
  D --> M["Multi-cloud"]
```
Pick a model based on cost, control, security and how much you need to scale.

*Source (GfG): Cloud Computing Service & Deployment Model; Cloud Computing Security — https://www.geeksforgeeks.org/cloud-computing/types-of-cloud/ ; https://www.geeksforgeeks.org/software-engineering/cloud-computing-security/*

## Kubernetes & Container Orchestration (0, 0)

**Why it may come in exams:** The chapter already asks about Docker and containers. The next standard question is "how do you manage many containers?" — Kubernetes.

### What is Kubernetes (K8s)?
- Open-source platform that **automates deployment, scaling and management of containerized apps**. Made by Google, released 2014, given to CNCF in 2015. Name means "helmsman" (Greek).
- **Why needed:** Docker runs a few containers well. With hundreds of containers you need scaling, self-healing, updates and networking automatically.
- **Analogy:** an orchestra conductor; each container is a musician.

### Key features
- Automated scheduling, **self-healing** (restart/replace failed containers), rollouts and rollbacks, scaling and load balancing, resource optimization.

### Terms
| Term | Meaning |
|---|---|
| **Pod** | Smallest deployable unit; one or more containers sharing network and storage |
| **Node** | Machine (physical/virtual) that runs pods |
| **Cluster** | Group of nodes: control plane + workers |
| **Deployment** | Manages a set of pods with declarative updates |
| **ReplicaSet** | Keeps the right number of identical pods |
| **Service** | Stable network address for pods |
| **Ingress** | HTTP/HTTPS access from outside |
| **ConfigMap / Secret** | Settings / sensitive data |
| **Persistent Volume** | Storage that survives pod restarts |

### Architecture (client–server)
- **Control plane (master):** kube-API server (gateway), scheduler (picks node), controller manager (keeps desired state), **etcd** (key-value store of cluster data).
- **Worker node:** container runtime (containerd, CRI-O), **kubelet** (agent), **kube-proxy** (network rules).

### Docker vs Kubernetes
- Docker **builds and runs containers**. Kubernetes **orchestrates many containers across many machines**. They work together.

```mermaid
flowchart TD
  U["kubectl / User"] --> API["API Server"]
  API --> S["Scheduler"]
  API --> CM["Controller Manager"]
  API --> E["etcd"]
  API --> N["Worker Node: kubelet + pods"]
```
The control plane decides; worker nodes run the pods.

*Source (GfG): Introduction to Kubernetes (K8s); Kubernetes – Architecture — https://www.geeksforgeeks.org/devops/introduction-to-kubernetes-k8s/ ; https://www.geeksforgeeks.org/devops/kubernetes-architecture/*

## Serverless Computing & FaaS (0, 0)

**Why it may come in exams:** Service models (IaaS/PaaS/SaaS) are asked often; the modern fourth model, FaaS/serverless, is a common follow-up.

### Definition
- Serverless is an execution model where you **write and run code without managing servers**. Servers still exist, but the provider handles provisioning, scaling and patching.
- **FaaS (Function as a Service):** code is split into small **functions** that run when an **event** happens (API request, file upload, timer). You pay **per execution**.
- Examples: **AWS Lambda**, Azure Functions, Google Cloud Functions.

### Key facts
- FaaS is **stateless**: functions run in temporary containers, so save data in outside storage (Amazon S3, DynamoDB).
- Scales automatically per request, even to zero when idle.
- Lambda free tier example: 1 million requests per month (may change) (verify).

### Serverless vs traditional
| Element | Traditional | Serverless |
|---|---|---|
| Servers | You manage | Provider manages |
| Price | Fixed / always-on | Pay per use |
| Design | Always running | Event-driven |
| Scaling | Manual | Automatic |
| Control | Full | Limited |

### FaaS vs PaaS
- PaaS app runs continuously. FaaS code starts and stops per request.

### Advantages
- Lower cost, faster development, auto scaling, easy deployment.

### Disadvantages
- **Cold start** delay after idle time; no control over infrastructure; **timeouts** (bad for long jobs); **vendor lock-in**; shared infrastructure risks.

### AWS serverless services
- Compute: Lambda, Fargate. Storage: S3, EFS. Data: DynamoDB, Aurora Serverless. Integration: API Gateway, SNS/SQS, Step Functions, EventBridge.

```mermaid
flowchart LR
  EV["Event: upload / request"] --> F["Function (Lambda)"]
  F --> DB["DynamoDB / S3"]
  F --> R["Response"]
```
An event triggers a short function. It saves data outside and finishes.

*Source (GfG): Serverless Computing and FaaS Model; Introduction to Cloud Computing — https://www.geeksforgeeks.org/cloud-computing/serverless-computing-and-faas-model-the-next-stage-in-cloud-computing/ ; https://www.geeksforgeeks.org/cloud-computing/cloud-computing/. Lambda free-tier figure came from a GfG search summary only.*

## Load Balancing in Cloud Computing (0, 0)

**Why it may come in exams:** Scalability, high availability and horizontal scaling questions all need a load balancer. Bank and BUET papers ask about it in system-design style questions.

### What is load balancing?
- Sharing work (traffic) **across many servers, VMs or containers** so that no single one is overloaded.
- Goal: better performance, **high availability** and scalability.
- Needed for **horizontal scaling**; usually not needed for vertical scaling.

### Levels
- **Network (Layer 4):** balances at the transport level.
- **Application (Layer 7):** looks at content (URL, headers) and routes.
- **Database load balancing:** spreads queries.

### Types
| Type | Notes |
|---|---|
| Software-based | Runs on normal hardware; flexible |
| Hardware-based | Dedicated device; fast |
| Static algorithms | Fixed rules using knowledge of servers |
| Dynamic algorithms | Decide using current load |

### Common algorithms
| Algorithm | Idea |
|---|---|
| Round robin | Send requests to servers in circular order |
| Weighted round robin | Stronger servers get more requests |
| Least connections | Send to server with fewest active connections |
| Source IP hash | Same client IP → same server |

### Advantages / disadvantages
| Advantages | Disadvantages |
|---|---|
| Better performance | Planning and setup complexity |
| High availability | Extra cost |
| Dynamic scaling | Load balancer can be a single point of failure |
| Efficient resource use | Security risks if wrongly set |

```mermaid
flowchart TD
  C["Clients"] --> LB["Load Balancer"]
  LB --> S1["Server 1"]
  LB --> S2["Server 2"]
  LB --> S3["Server 3"]
```
The load balancer picks a healthy server for each request.

*Source (GfG): Load Balancing in Cloud Computing; Active-Passive & Active-Active Architecture — https://www.geeksforgeeks.org/load-balancing-in-cloud-computing/ ; https://www.geeksforgeeks.org/system-design/active-passive-active-active-architecture-for-high-availability-system/*

## Major Cloud Providers: AWS, Azure & Google Cloud (0, 0)

**Why it may come in exams:** Existing MCQs ask "Microsoft cloud platform?" and "iAWSManager". Provider names and their services are easy MCQ material.

### Big three
| Aspect | AWS | Microsoft Azure | Google Cloud (GCP) |
|---|---|---|---|
| Launched | 2006 | 2010 | 2008 |
| Storage | S3 | Blob storage | Cloud Storage |
| Block storage | EBS | Page blobs | Persistent Disk |
| Monitoring | CloudWatch | Application Insights | Stackdriver |
| DNS | Route 53 | Traffic Manager | Cloud DNS |
| DDoS | AWS Shield | Azure DDoS Protection | Cloud Armor |
| Market share (GfG, older) | ~33% | ~22% | ~9% |

- Market share and region numbers change every year (as of 2026, verify).

### Strengths
- **AWS:** biggest ecosystem, 200+ services, flexible, pay-as-you-go, reserved instances.
- **Azure:** best **hybrid** and Windows/Microsoft integration.
- **GCP:** data analytics, **AI/ML**, big data, Kubernetes, per-second billing.

### Weak points
- AWS: complex, some services costly. Azure: dependence on Microsoft stack. GCP: smaller market and community.

### Service examples by model
- IaaS: EC2, Azure VMs, Compute Engine. PaaS: Elastic Beanstalk, App Service, App Engine. Serverless: Lambda, Functions. Database: RDS, Azure SQL, Cloud SQL.

### Others
- Alibaba Cloud, Oracle Cloud, IBM Cloud, Salesforce.

### How to choose
- Service range, price, security and compliance, regions, support and SLA, integration with current systems, lock-in risk.

```mermaid
flowchart LR
  P["Providers"] --> A["AWS: widest services"]
  P --> Z["Azure: hybrid + Microsoft"]
  P --> G["GCP: AI, data analytics"]
```
Each provider is strong in a different area. Match the provider to your need.

*Source (GfG): AWS vs Google Cloud Platform vs Azure; Introduction to Cloud Computing — https://www.geeksforgeeks.org/devops/aws-vs-google-cloud-platform-vs-azure/ ; https://www.geeksforgeeks.org/cloud-computing/cloud-computing/*

## Backup, Disaster Recovery, RPO & RTO (0, 0)

**Why it may come in exams:** The chapter already has a colocation-for-disaster-recovery MCQ and HA/failover questions. RPO/RTO and backup types are a standard next question.

### Backup vs disaster recovery
- **Backup:** a copy of data. **Disaster recovery (DR):** a plan and tools to restore **systems and operations** after a failure.
- **3-2-1 rule:** 3 copies, 2 different media, 1 off-site.

### RPO and RTO
| Term | Meaning | Example |
|---|---|---|
| **RPO** (Recovery Point Objective) | Max data you can lose (time) | RPO 4 h → back up at least every 4 h |
| **RTO** (Recovery Time Objective) | Max downtime allowed | RTO 1 h → restore within 60 min |

### Backup types
| Type | What is copied | Restore speed |
|---|---|---|
| Full | Everything | Fastest, but slow to make |
| Incremental | Changes since last backup (any type) | Slower restore |
| Differential | Changes since last **full** backup | Medium |

### Steps
1. Classify data (tier 1 critical, tier 2 essential, tier 3 non-essential).
2. Encrypt (AES-256 at rest, TLS in transit); use **immutable** backups.
3. Test restores regularly.
- Process: deduplication → compression → checksum validation → **failover** (switch to backup) → **failback** (return to original).

### Cloud DR
- Copies in **multiple regions/availability zones** (geo-redundant). If one data center fails, another takes over.

### Benefits
- Multi-location protection, pay-as-you-go, automation, quick recovery.

```mermaid
flowchart LR
  P["Primary site"] -->|replicate| B["Backup / DR site"]
  P -->|failure| F["Failover"]
  F --> B
  B -->|recovered| FB["Failback to primary"]
```
Data is copied to a second site. On failure you fail over, then fail back after recovery.

*Source (GfG): Data Backup and Disaster Recovery; High Availability in System Design — https://www.geeksforgeeks.org/cloud-computing/what-is-data-backup-and-disaster-recovery/ ; https://www.geeksforgeeks.org/system-design/what-is-high-availability-in-system-design/*

## Cloud Architecture: Front End, Back End & Service-Oriented Design (0, 0)

**Why it may come in exams:** An MCQ already asks what cloud architecture is combined from. Written papers often say "draw and explain cloud architecture".

### Two parts
- **Front end (client side):** devices, browsers and apps users see.
- **Back end (provider side):** everything that runs the cloud.
- Both talk over the **internet/intranet/intercloud**.

### Back-end components
| Component | Role |
|---|---|
| Application | Software the client uses |
| Service | Delivers SaaS, PaaS, IaaS |
| Runtime cloud | Where VMs/containers run (often Kubernetes) |
| Storage | Object or block storage |
| Infrastructure | Hardware and virtualization |
| Management | Resource allocation and monitoring |
| Security | IAM, authorization |
| Database | SQL and NoSQL |
| Networking | Load balancers, DNS, VPN/VPC |
| Analytics | Data warehouse, BI, ML |

### Design style
- Cloud architecture = **Service-Oriented Architecture (SOA) + Event-Driven Architecture (EDA)**.

### Examples
- Learning platform: video in S3, processing with Lambda, login with IAM.
- E-commerce: load balancing, managed database, image storage.
- Food delivery: real-time notifications, payment services.

### Benefits
- Lower cost, scalability, reliability and disaster recovery, centralized security, simpler management.

```mermaid
flowchart LR
  FE["Front End: browser, app"] --> NET["Internet"]
  NET --> BE["Back End"]
  BE --> A["Service + Runtime"]
  BE --> B["Storage + Database"]
  BE --> C["Security + Management"]
```
The front end asks; the back end does the work and returns the result.

*Source (GfG): Architecture of Cloud Computing; Introduction to Cloud Computing — https://www.geeksforgeeks.org/cloud-computing/architecture-of-cloud-computing/ ; https://www.geeksforgeeks.org/cloud-computing/cloud-computing/*

## Service Level Agreement (SLA) & Pricing (0, 0)

**Why it may come in exams:** Bank and government exams like contract-style questions: uptime guarantees, penalties, pay-as-you-go pricing.

### What is an SLA?
- An SLA is the **performance contract between cloud provider and customer**. It says what service level is promised and what happens if it is missed.
- If the provider misses targets, it pays a **penalty** (like insurance).

### Key parameters
- **Availability** (uptime), **latency**, **reliability**, **accountability**, **warranties**.
- Examples: Azure compute SLA 99.95% external connectivity; SQL Azure 99.9% monthly availability.

### SLA levels
- Customer-based, service-based and multilevel SLA.

### SLA life cycle (6 steps)
1. Discover provider → 2. Define SLA → 3. Establish agreement → 4. Monitor violations → 5. Terminate SLA → 6. Enforce penalties.

### Pros and cons
| Advantages | Disadvantages |
|---|---|
| Clear expectations | Complex to enforce |
| Accountability and recourse | Rigid, limited options |
| Less downtime | Provider may focus on compliance only |
| Cost control | Liability often limited |

### Pricing models
- **Pay-as-you-go**, subscription, reserved instances (discount for commitment), spot pricing.
- **CapEx → OpEx** shift. FinOps means managing cloud spending well.

```mermaid
flowchart LR
  D["Define SLA"] --> M["Monitor"]
  M --> V{"Target missed?"}
  V -->|Yes| P["Penalty / credit"]
  V -->|No| OK["Continue service"]
```
The SLA sets targets. Monitoring checks them and penalties follow if they are missed.

*Source (GfG): Service Level Agreements in Cloud Computing; Advantages of Cloud Computing — https://www.geeksforgeeks.org/cloud-computing/service-level-agreements-in-cloud-computing/ ; https://www.geeksforgeeks.org/cloud-computing/advantages-of-cloud-computing/*

## Cloud Migration Strategies (6 Rs) (0, 0)

**Why it may come in exams:** Banks are moving to cloud. "How will you move an existing app to cloud?" is a natural exam question after the fundamentals.

### What is cloud migration?
- Moving **data, applications and IT systems** from on-premises data centers to the cloud.
- **Why:** lower cost, flexibility, better reliability, and access to AI and analytics.

### Migration strategies
| Strategy | Meaning |
|---|---|
| **Rehost (lift and shift)** | Move as-is to IaaS; fastest |
| **Replatform** | Small changes to suit the cloud |
| **Repurchase** | Replace old system with SaaS |
| **Refactor** | Rewrite code for cloud-native/PaaS |
| **Retire** | Turn off apps no longer needed |
| **Retain** | Keep some apps on-premises |
| Hybrid migration | Mix of on-premises and cloud |

### Five phases
| Phase | Work |
|---|---|
| Prepare | Assess systems, choose provider |
| Plan | Roadmap, tools, timeline |
| Migrate | Move data and apps |
| Operate | Monitor and manage |
| Optimize | Cut cost, improve performance and security |

### Challenges
- No clear strategy, cost control, **vendor lock-in**, data security and compliance.

```mermaid
flowchart LR
  A["Prepare"] --> B["Plan"]
  B --> C["Migrate"]
  C --> D["Operate"]
  D --> E["Optimize"]
```
Migration is a cycle. After optimizing, you keep improving.

*Source (GfG): What is Cloud Migration? — https://www.geeksforgeeks.org/cloud-computing/cloud-migration/*

## Cloud Security Threats & Privacy Risks (0, 0)

**Why it may come in exams:** "Main threat of cloud-based provisioning" and "five threats of cloud computing" are already asked. A fuller threat list will help with new wording.

### Common threats
| Threat | Meaning |
|---|---|
| Data loss / leakage | Sensitive data exposed or lost |
| Insecure APIs / hacker interference | Public interfaces used to attack |
| Account hijacking | Stolen credentials, phishing |
| Denial of Service (DoS) | Traffic flood makes service unavailable |
| Shared resources | One tenant's compromise can affect others |
| Misconfiguration | Public storage bucket left open |
| Insider threat | Staff or provider misuses access |
| Vendor lock-in | Hard to move away |
| Compliance and data location | Laws differ by country |
| Loss of control | Data is in a third party's hands |
| Weak monitoring | Late detection of attacks |
| Skill gap | Not enough trained staff |
| Ransomware | Data encrypted, payment demanded |

### Defenses
- MFA, encryption at rest and in transit, least privilege, monitoring and SIEM, backups (offline), regular patching, security awareness training, CSPM tools.

```mermaid
flowchart TD
  T["Threats"] --> D["Data loss / leakage"]
  T --> A["Account hijacking"]
  T --> P["DoS attacks"]
  T --> M["Misconfiguration"]
  T --> I["Insider misuse"]
```
Most cloud incidents come from people and settings, not from the cloud technology itself.

*Source (GfG): Security Issues in Cloud Computing; Cloud Security Architecture — https://www.geeksforgeeks.org/cloud-computing/security-issues-in-cloud-computing/ ; https://www.geeksforgeeks.org/devops/cloud-security-architecture/*
