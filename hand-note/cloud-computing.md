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

```mermaid
flowchart TD
  U["User (Front End)"] --> I["Internet"]
  I --> B["Back End (Provider)"]
  B --> S["Servers + Virtualization"]
  B --> ST["Storage + Database"]
  B --> M["Management + Security"]
```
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

## Cloud Service Models (IaaS, PaaS, SaaS) (5, 8)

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

## Virtualization, Virtual Machines & Hypervisors (3, 7)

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

```mermaid
flowchart TD
  HW["Physical Server (CPU, RAM, Disk)"] --> H["Hypervisor"]
  H --> V1["VM 1: Linux + Web"]
  H --> V2["VM 2: Windows + DB"]
  H --> V3["VM 3: Linux + Mail"]
```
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

## Distributed, Cluster & Grid Computing (with MapReduce) (0, 4)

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

## Containers & Docker (VM vs Container) (1, 2)

### What is a container?
- A container packs an **application + its libraries and dependencies** into one unit.
- Containers **share the host OS kernel**. They do not carry a full guest OS, so they are small and fast.
- Containers give **OS-level (software) virtualization**; VMs give **hardware virtualization**.
- Analogy: a VM is a whole separate **house** (own walls, plumbing, kitchen). A container is a **room in an apartment block**: it has its own door and space but shares the building's pipes and wiring (the host kernel).

### The problem containers/Docker solve
- Before Docker, an app that worked on a developer's laptop often failed on the test or production server because of different libraries, versions or settings: the **"works on my machine"** problem.
- Docker bundles the code with exactly the dependencies it needs, so it behaves the same in development, testing and production.

### What is Docker?
- **Docker** is an OS-level virtualization platform that builds and runs containers.
- **Benefits:** portability (laptop, cloud, on-premise), consistency, lightweight, scalability (microservices, Kubernetes), efficiency (start in seconds).
- **Docker architecture (client-server):** the client talks to the daemon through a REST API over a UNIX socket or network.
  - **Docker Client (CLI):** you type `docker run`; it sends the command to the daemon.
  - **Docker Daemon (dockerd):** background service that manages images, containers, networks and volumes.
  - **Docker Registry:** stores images. **Docker Hub** is the biggest public registry.
- **Key parts:**
  | Part | Meaning |
  |---|---|
  | Dockerfile | Text file (DSL) with steps to build an image, run top to bottom |
  | Image | Read-only, layered template (blueprint) |
  | Container | Running instance of an image |
  | Docker Hub | Cloud repository to push/pull images |
  | Docker Engine | Core (daemon) that creates and runs containers |
- **Image vs container:** image = static blueprint (like a class); container = dynamic running copy (like an object).
- **Editions:** Community Edition (CE, free, open source) and Enterprise Edition (EE, paid, support).

### Docker workflow (step by step)
1. Write a **Dockerfile** (base image, copy code, install dependencies, start command).
2. `docker build` makes an **image**.
3. `docker push` uploads the image to a registry (Docker Hub).
4. On any host: `docker pull` downloads it.
5. `docker run` starts a **container** from the image.

Example Dockerfile (Python app) with line-by-line meaning:
```dockerfile
# start from an official Python image
FROM python:3.11-slim
# set working folder inside the container
WORKDIR /app
# copy your code into the image
COPY . /app
# install dependencies while building
RUN pip install -r requirements.txt
# command that runs when the container starts
CMD ["python", "app.py"]
```
- **Common commands:**
  | Command | Function |
  |---|---|
  | `docker pull` | Download an image from a registry |
  | `docker run` | Create and start a container from an image |
  | `docker ps` | List running containers |
  | `docker stop` / `docker start` | Stop gracefully / restart a container |
  | `docker push` | Upload an image to a registry |
  | `docker login` | Log in to Docker Hub or a private registry |

### Docker Hub (MCQ: "What is Docker Hub and Docker?")
- **Docker = a container platform. Docker Hub = a cloud-based registry/repository** where people upload (push) and download (pull) container images anywhere through the internet.
- Public repositories are open to all; private ones need permission. It has official images (Nginx, Python, Ubuntu), automated builds (GitHub/Bitbucket), webhooks, image scanning and team management.
- Pull limits (GfG): anonymous 100 pulls per 6 hours per IP; authenticated 200; paid plans higher (up to 5,000, customizable).
- Security tips: use trusted base images, multi-stage builds, scan images.

### VM vs container
| Point | Virtual machine | Container (Docker) |
|---|---|---|
| Virtualizes | Hardware | Operating system |
| OS | Each VM has its own OS (different OS possible) | Shares the host OS kernel (single shared OS) |
| Size | GBs | MBs (few hundred) |
| Startup | Minutes (boots a full OS) | Seconds |
| Memory use | High | Low |
| Isolation / security | Stronger (separate OS, hypervisor boundary) | Moderate (shared kernel) |
| Resource use | Heavy | Light; more containers per host |
| Portability | Lower | Higher |
| OS support | Any OS | Mostly Linux based |
| Tool | Hypervisor (ESXi, KVM, Xen, VirtualBox) | Docker Engine (also RancherOS, PhotonOS) |
| Best for | Full OS, strong isolation, mixed OS | Microservices, CI/CD, fast scaling |

### Why Docker starts fast
- A VM boots like a real computer: BIOS -> bootloader -> kernel -> services. It takes minutes.
- A container just asks the host kernel to start a process, like opening a browser.

### Advantages and disadvantages of containers
| Good | Bad |
|---|---|
| Fast start, small size | Shared kernel = weaker isolation |
| Same behaviour everywhere | Mostly Linux; Windows containers need Windows host |
| Easy scaling and CI/CD | Persistent data needs volumes |
| Many per server | Security needs image scanning |

### Exam scenarios
- **Windows app moved to a Linux server. What problem? Can Docker solve it?**
  - Problem: different OS, libraries, paths, file formats and versions can make the app fail ("works on my machine").
  - **Docker helps:** it packs the app with its dependencies so it runs the same everywhere. But Docker containers share the **host kernel**, so a Windows-based app cannot directly run in a Linux container. A Linux-based app packed in Docker will run on any Linux host; a Windows app needs a Windows container or a re-build. (The last detail is **not from GfG**.)
- **Submarine cable station: DNS, Web, Database, Monitoring, Network Management on one shared physical server. VMs or containers? Which and why?** (Approach chosen by the writer, **not from GfG**.)
  - Approach A: **4-5 VMs** on one server: strong isolation, own OS each, but heavy on RAM/disk and slow to start.
  - Approach B: **containers** on one host OS: light, fast start, less RAM, easy scaling and updates, but a shared kernel (a kernel flaw hits all).
  - Recommendation: containers for DNS, web, monitoring and management tools; **VM** (or separate VM) for the **database** and security-critical or different-OS services. A mix gives isolation where needed and efficiency elsewhere. Mention backup and high availability for a critical national facility.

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

### Common exam traps & quick MCQ facts
- Docker = OS-level virtualization; VM = hardware virtualization.
- Containers share the **host kernel**; VMs have separate guest OS.
- Container size = MBs; VM size = GBs.
- VM is **more secure/isolated**; container is **faster and lighter**.
- **Docker Hub** = cloud registry for images (push/pull); not the engine.
- Image = read-only template; container = running instance.
- Dockerfile builds an image; `docker run` makes a container.
- Docker daemon is `dockerd`; client is the CLI.
- Containers are mostly Linux based.
- Docker CE = free; EE = paid.
- Kubernetes orchestrates containers (see its own topic).

### How to answer the previous questions
- **"What is Docker Hub and Docker?" (MCQ)** -> Docker = container platform; Docker Hub = cloud repository for container images.
- **"What is Docker? Windows app on Linux server: problem and can Docker solve it?"** -> define Docker; explain dependency/OS mismatch; Docker packs dependencies but shares the kernel, so use a matching OS or Windows containers.
- **"VM vs Container on a shared server (DNS, Web, DB, Monitoring, NMS)"** -> table of differences, then recommend a hybrid with reasons (isolation for DB, containers for light services).

*Source (GfG): What is Docker; What is Docker Hub; Difference between Virtual Machines and Containers; How is Docker different from a VM — https://www.geeksforgeeks.org/devops/introduction-to-docker/ ; https://www.geeksforgeeks.org/devops/what-is-docker-hub/ ; https://www.geeksforgeeks.org/difference-between-virtual-machines-and-containers/ ; https://www.geeksforgeeks.org/devops/how-is-docker-different-from-a-virtual-machine/. The Windows->Linux answer, the Dockerfile example and the submarine-cable recommendation are not from GfG.*

**Previous MCQ questions:**
- **What is Docker Hub and Docker?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xxii (ET: DU)]*

**Previous Written questions:**
- **VM vs Container in Submarine Cable Network: [BSCCPL AME 21-08-2026 (BUET)] A national submarine cable landing station provides international connectivity to several organizations. The organization wants to deploy DNS, Web, Database, Monitoring, and Network Management services on a shared physical server. The network administrator is considering two approaches:**
- **What is docker? An application running on windows server shifted in linux server. What problem will occur? Can Docker solve it?** *[Microcredit Regulatory Authority Assistant Maintenance Engineer 2020 compact it 1036 (ET: BUET)]*

## Cloud Storage, Cloud Database & Colocation (1, 2)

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

## Multi-Tenancy & SaaS Architecture (0, 2)

### Definition
- **Multi-tenancy:** **one running copy of a software (single instance)** serves **many customers (tenants)** at the same time. Each tenant's data is **isolated and invisible** to others.
- **Tenant** = a customer or organization (or a group of users) using the shared system.
- **Analogy:** a bank. Many depositors use the same bank, but each has a private account and cannot see others' balances. Another analogy: an **apartment building** - one building (shared), many families (tenants), each with a locked door.
- Multi-tenancy is mainly used in **SaaS**. It is different from **multi-instance** (each customer gets a separate copy of the software), which is not multi-tenant.
- In cloud terms: many customers of one cloud vendor use the same computing resources (this is the **resource pooling** characteristic).

### How SaaS and multi-tenancy are related
- SaaS delivers software over the internet. To keep cost low, the provider runs **one shared app** for all customers = multi-tenant architecture.
- So multi-tenancy is the **design method** that makes SaaS cheap and easy to update. Examples: Salesforce, Slack, Gmail, Microsoft 365.
- SaaS = the **service model** (what the customer gets). Multi-tenancy = the **architecture** (how the provider builds it).
- Real examples (GfG): **AWS** EC2 and S3 and **Azure** share hardware among customers with strict isolation; **Salesforce** (many companies, one CRM instance); **Slack** (separate workspaces); **Gmail** (millions of mailboxes on shared infrastructure); **Microsoft 365**.

### How a request flows in a multi-tenant SaaS (step by step)
1. A user of Company A logs in. The system identifies the **tenant ID** (A).
2. The app checks permissions (role-based access control, SSO).
3. Every database query is filtered by the tenant ID (or sent to that tenant's database/schema).
4. The result shows only Company A's data.
5. Usage is metered per tenant for billing.

### Advantages (why it is beneficial for cloud providers)
- Best use of shared resources; lower cost for customers.
- Provider saves hardware, power and cooling (no separate physical server per customer).
- One update, patch or upgrade goes to **all tenants** at once; all use the same version, so support is simple.
- Fast onboarding of new tenants (configuration only).
- Easy central management, monitoring and scaling.
- Balanced isolation while optimising resource use.
- **Why it helps the provider (short answer):** fewer servers, less admin work, higher utilization, lower cost per customer.

### Disadvantages
- Data is stored by a third party, so security risk.
- Unauthorized access can cause big data damage (a breach may hit many tenants).
- **Noisy neighbour:** one tenant's heavy use can slow others (resource contention).
- **Single point of failure:** one instance is used by all, so downtime hits every tenant.
- Limited customisation per tenant; complex compliance (GDPR, HIPAA, PCI DSS differ).
- Upgrades must be tested carefully because they affect everyone.

### Multi-tenant database/architecture models
| Model | Idea | Good | Bad |
|---|---|---|---|
| 1. Isolated tenancy | Own app and own database per tenant | Best isolation and security, easy compliance | Very costly, redundant resources, hard to scale |
| 2. Shared app, **separate database** per tenant | One app, one DB per tenant | Strong isolation at DB level, simpler app management | Many DBs to manage, scaling each is hard |
| 3. Shared DB, **separate schema** | One DB, one schema per tenant | Efficient, reasonable separation | Schema conflicts, less isolation, management complexity |
| 4. **Shared everything** (shared DB, shared tables) | One DB, tenant ID column on rows | Cheapest, easiest to scale | Weakest isolation, higher security risk, may bottleneck |
| 5. Hybrid | Mix of models by need | Flexible | Complex to build |

### Design principles for a good multi-tenant system
- **Data isolation:** separate databases, schemas or row-level security with RBAC.
- **Performance isolation:** resource quotas, throttling and load balancing so one tenant cannot hog the system.
- **Security:** encrypt at rest and in transit.
- **Customisation:** per-tenant settings and APIs without affecting others.
- **Scalability:** horizontal and vertical scaling, auto scaling.
- **Cost efficiency:** exact metering and billing.
- **Core components:** tenant management, authentication/authorization (SSO, RBAC), data management, scaling, security and compliance, customisation, operations (monitoring, dashboards).
- **Performance tricks:** per-tenant caches (Redis, Memcached), indexing, sharding, read replicas, connection pooling.

### Single-tenant vs multi-tenant
| Factor | Single-tenant | Multi-tenant |
|---|---|---|
| Cost | Higher per customer | Lower |
| Isolation | Complete (physical) | Logical |
| Customisation | High | Limited |
| Updates | Per customer | One update for all |
| Resource use | Low (idle capacity) | High (shared) |
| Failure impact | One customer | All tenants |

### Exam case: multi-vendor e-commerce - one DB or a DB per vendor?
- (The recommendation is the writer's reasoning, **not from GfG**; the models are from GfG.)
- **Single shared database (shared schema, `vendor_id` column):** cheaper, simple to scale, easy cross-vendor reports and search. Good for **many small vendors**. Risk: a bug can leak data between vendors; heavy vendors slow others.
- **Separate database per vendor:** strong isolation and easy per-vendor backup/restore and compliance; but costly and hard to manage for thousands of vendors.
- **Recommended answer:** start with a **shared database and shared (or separate) schema** with strict tenant-ID rules, row-level security and access control; give **large or regulated vendors** their own database (a **hybrid** model). Reason: cost, easy scaling, quick onboarding, while protecting sensitive data.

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

### Common exam traps & quick MCQ facts
- Multi-tenancy = **single instance, many tenants**. Multi-instance is **not** multi-tenancy.
- Mainly applies to **SaaS**.
- Banking is the standard analogy (shared bank, private accounts).
- Disadvantages to remember: security, breach, resource contention, single point of failure.
- Models: isolated, shared app + separate DB, shared DB + separate schema, shared everything, hybrid.
- Shared everything = cheapest but least isolated; isolated tenancy = most isolated but costliest.
- Noisy neighbour = one tenant slowing others.
- Resource pooling (NIST) is the cloud characteristic behind multi-tenancy.
- Slack, Salesforce, Gmail, Microsoft 365 are multi-tenant SaaS examples.
- Updates are done **once** for all tenants.

### How to answer the previous questions
- **"What is SaaS and multi-tenant architecture? Relation? Advantages/disadvantages? Multi-vendor DB choice?"** -> define both; say SaaS is the service and multi-tenancy is the design that serves it; list 4-5 pros and 4 cons; then compare single DB vs DB-per-vendor and recommend shared DB with a hybrid exception.
- **"What is multi-tenancy in the cloud? Why beneficial for providers?"** -> definition + bank analogy; benefits: less hardware, power and cooling, high utilization, one update for all, lower cost per customer.

*Source (GfG): Multitenancy in Cloud Computing; Multi-Tenancy Architecture – System Design — https://www.geeksforgeeks.org/multitenancy-in-cloud-computing/ ; https://www.geeksforgeeks.org/system-design/multi-tenancy-architecture-system-design/. The e-commerce database recommendation, the request-flow steps and the apartment analogy are not from GfG.*

**Previous Written questions:**
- **What is SaaS and multi-tenant architecture? How are they related? What are the advantages and disadvantages of multi-tenancy? For a multi-vendor e-commerce application, you can choose a database architecture where you can put all the vendors in a single database or each vendor in a separate database. Which architecture will you follow and why?** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 328 (ET: BIBM)]*
- **What do you mean by multi-tenancy in the cloud? Why is it beneficial for cloud service providers?** *[BDCCL Assistant Manager (Cloud) 14.10.2022 compact it 749 (ET: N/A)]*

## Scalability & Elasticity (Horizontal and Vertical Scaling) (0, 2)

### Why scaling is needed
- Handle a growing load while keeping speed good; survive traffic spikes; spread load to avoid bottlenecks; store more data as it grows.
- Note: scaling adds capacity, but it does **not** by itself give high availability or fault tolerance.

### Scalability
- **Scalability** = ability of a system to handle **growing workload** by adding resources. Best for **steady, long-term growth**.
- It is about **capacity planning**: upgrade resources for expanding applications. The usage baseline keeps rising.
- Example: a company database grows every year, so capacity is raised **permanently**. Typical user: large enterprise with a growing customer base.

### Types of scaling
| Type | Meaning | Example |
|---|---|---|
| **Vertical (scale-up)** | Make one server stronger (more CPU/RAM/disk) | MySQL from 16 GB to 64 GB RAM; website VM from 2 cores to 8 cores |
| **Horizontal (scale-out)** | Add more servers and share the load | Add web servers behind a load balancer |
| **Diagonal** | Both: scale up first, then out | Mix of both |

### Vertical scaling (scale up) in detail
- Increase the capacity of one machine; no new machine is added.
- **Pros:** simple (one node), no need to change the app, no load balancer, fast internal communication.
- **Cons:** hardware ceiling, **single point of failure**, upgrade often needs **downtime**, cost rises sharply at the high end.

### Horizontal scaling (scale out) in detail
- Spread work across many machines without replacing the old ones.
- **Pros:** more capacity, better performance, **fault tolerance** (failed node's traffic goes to others), almost unlimited growth.
- **Cons:** complex architecture (load balancer, distributed database), hard to keep data consistent, higher running cost (network, power), needs orchestration such as Kubernetes.
- Examples: Netflix scaling microservices across regions; Amazon Auto Scaling in peak shopping times.

### Vertical vs horizontal
| Aspect | Horizontal | Vertical |
|---|---|---|
| Method | Add machines | Upgrade one machine |
| Limit | Almost unlimited | Hardware limit |
| Fault tolerance | Better (other nodes take over) | Single point of failure |
| Complexity | Higher (needs load balancer, distributed DB) | Simple |
| Cost | More economical at large scale | Cheaper at first, costly at the high end |
| Downtime | Usually none | May need restart |
| Load balancer | Required | Usually unnecessary |
| Communication | Over the network | Inside the machine |
| Examples | Netflix, Amazon Auto Scaling | Upgrading DB server RAM |
- **Selection tip:** large systems use a **hybrid** (scale a database up, scale web servers out).

### Elasticity
- **Elasticity** = the cloud **automatically adds and removes** resources when demand goes up and down. Best for **sudden, temporary** spikes and unpredictable workloads.
- Mostly uses **horizontal** scaling (add or remove instances dynamically) and pay-per-use billing.
- Example: an online shop in the Christmas sale. Resources scale up for the sale and shrink after it. You pay only for what you used. Typical user: small company with seasonal demand.

### Elasticity vs scalability (exam table)
| Aspect | Elasticity | Scalability |
|---|---|---|
| Purpose | Handle sudden, short-term fluctuations | Handle expected, steady growth |
| Time | Short-term, temporary | Long-term, permanent |
| Change | Up **and** down, dynamic | Mostly upward, static |
| Trigger | Sudden or seasonal demand | Planned steady growth |
| Planning | Reactive, automatic | Proactive, planned |
| Suits | Unpredictable workload | Consistent growth |
| Typical user | Small companies with seasonal demand | Large enterprises with growing customers |

### Worked example: auto scaling (concept)
- Rule: "if average CPU > 70 percent for 5 minutes, add 1 server; if CPU < 30 percent for 10 minutes, remove 1 server. Min 2, max 10 servers."
- 9:00 normal: 2 servers (CPU 40 percent). 12:00 sale spike: CPU 85 percent -> servers go 2 -> 3 -> 4 -> 5 as the rule repeats.
- 15:00 sale ends: CPU 20 percent -> servers shrink back to 2. You paid for 5 servers only during the spike. That is elasticity. (This example is not from GfG.)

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
- Draw: vertical = one rack slot where the same server becomes bigger; horizontal = several servers side by side joined to a load balancer.

```mermaid
flowchart TD
  L["Load grows"] --> V["Vertical: bigger server"]
  L --> H["Horizontal: more servers"]
  H --> LB["Load balancer"]
  L --> E["Elasticity: auto add/remove"]
```
When load grows, you either upgrade one server, add more servers, or let the cloud do it automatically.

### Common exam traps & quick MCQ facts
- Vertical = **scale up** (bigger machine); horizontal = **scale out** (more machines).
- Diagonal = vertical + horizontal.
- Vertical has a hardware limit and is a single point of failure; horizontal is almost unlimited and fault tolerant.
- Horizontal scaling needs a **load balancer**.
- Elasticity = automatic, short-term, up and down; scalability = planned, long-term, mostly up.
- Elasticity example = Christmas sale; scalability example = growing company database.
- Elasticity relies on **pay-per-use** and horizontal scale-out.
- Scaling does not guarantee high availability.
- Auto Scaling (Amazon) is horizontal elasticity.
- Elastic = "rubber band" (stretches and shrinks); scalable = "growing building".

### How to answer the previous questions
- **"Server rack diagram to draw horizontal and vertical scaling"** -> draw the ASCII sketch above; label upgrade vs add servers + load balancer; give one-line pros/cons.
- **"Difference between elasticity and scalability"** -> use the 7-row table; add the sale example and the database-growth example.

*Source (GfG): Scalability and Elasticity in Cloud Computing; Horizontal and Vertical Scaling – System Design — https://www.geeksforgeeks.org/cloud-computing/scalability-and-elasticity-in-cloud-computing/ ; https://www.geeksforgeeks.org/system-design/system-design-horizontal-and-vertical-scaling/. The ASCII rack sketch and the auto-scaling worked example are the writer's own (not from GfG).*

**Previous Written questions:**
- **Server rack digram to draw horizontal and vertical scalling.** *[RPGCL Assistant Manager (ICT) 2022 compact it 655 (ET: BUET)]*
- **Difference between elasticity and scalability of resources in the cloud.** *[BDCCL Assistant Manager (Cloud) 14.10.2022 compact it 749 (ET: N/A)]*

## Edge Computing & Fog Computing (0, 2)

### The problem
- Cloud alone cannot handle the huge data from billions of IoT devices fast enough. Sending everything to a far data center costs bandwidth and adds delay (latency).
- **Edge** and **fog** computing move processing closer to where data is created.

### Edge computing
- **Definition:** a distributed model where data is processed **close to where it is created** (sensors, devices, local gateways), not only in a far-away cloud. A computer connected to the device network processes data and sends only what is needed to the cloud.
- **Key points:** less data travels to distant data centers; handles big IoT data; local processing = speed and less cloud dependence; real-time decisions.
- **Need for an edge server (written question):**
  - **Low latency:** decisions in milliseconds, e.g. self-driving cars.
  - **Save bandwidth:** less data sent to the cloud, so lower cost.
  - **Privacy and security:** sensitive data stays local.
  - **Works when internet is weak or down** (offline capability, operational continuity).
  - **Less dependence on the cloud** and a central data center.
- **How it works (steps):**
  1. A sensor or device creates data.
  2. A nearby edge device/server/gateway receives it.
  3. It processes and decides locally (for example, brake now).
  4. Only summaries or important data go to the cloud for storage, analysis and model training.
- **Uses:** autonomous vehicles, fleet management, healthcare wearables, smart cities, online and cloud gaming (less lag), enterprise security (cameras, anomaly detection), IoT.

### Advantages and disadvantages of edge computing
| Advantages | Disadvantages |
|---|---|
| Faster response and low latency | Hard to deploy and manage many devices |
| Lower bandwidth cost | Limited CPU, storage and bandwidth on devices |
| Better privacy and compliance (data stays local) | Still needs some connectivity for sync and updates |
| Reliable with intermittent connection | More attack surface, cyberattacks and physical tampering |

### Fog computing
- **Fog** is an **extension of cloud computing**: an **extra layer between edge devices and the cloud**. Fog nodes collect data from many edge devices, **filter and aggregate** it, send only the important part to the cloud and drop the rest.
- Fog nodes: routers, switches, gateways, local servers, base stations, ISP points of presence.
- Result: regional analytics, lower cloud load, lower latency than going all the way to the cloud.

### Edge vs fog (exam table)
| Aspect | Edge | Fog |
|---|---|---|
| Location | On or next to the device (sensor, camera, on-device gateway) | Between edge and cloud (local gateway, ISP point, base station) |
| Distance from cloud | Farthest from cloud | Closer to cloud |
| Number of endpoints | Billions of devices | Fewer, geographically spread nodes |
| Processing power | Small per node (low CPU/RAM) | Stronger per node |
| Bandwidth to cloud | Lowest | Medium |
| Privacy | Highest | Medium |
| Cost | High per-device management | Lower via central aggregation |
| Scalability | Limited by device | More scalable aggregation layer |
| Main benefit | Instant local decisions | Filtering, regional analytics |
| Scope | Device level | Wider network |

### Edge vs cloud
- Cloud = big central data centers, high power, higher delay, good for storage and heavy analytics. Edge = local, low delay, small power. They **work together**; edge handles instant decisions, cloud handles big, slow jobs.

### Example
- Tesla-style self-driving car: sensors detect an obstacle. A delay could be dangerous (a cloud round trip is too slow), so processing happens on the car (edge). Fog nodes along the road can combine traffic data; the cloud stores history and trains models.
- Another: a factory with 1000 sensors. Edge gateways react to a machine fault at once; a fog node sums data for the plant; the cloud keeps monthly reports.

```mermaid
flowchart LR
  D["IoT Devices / Sensors"] --> E["Edge Device / Gateway"]
  E --> F["Fog Nodes (filter)"]
  F --> C["Cloud (store, analyse)"]
```
Data moves outward in steps. Each step is farther from the device but more powerful.

### Common exam traps & quick MCQ facts
- Edge = processing at or near the **data source**; fog = **middle layer** between edge and cloud.
- Edge has the **lowest latency** and **highest privacy**; fog is medium.
- Fog nodes **filter and aggregate** data before sending to the cloud.
- Edge is farthest from the cloud; fog is closer.
- Edge devices have limited CPU/RAM; fog nodes are stronger.
- Edge reduces bandwidth use and works offline.
- Edge computing disadvantages: complexity, limited power, security/tampering.
- Autonomous vehicle = classic edge computing example.
- Edge does not replace cloud; it complements it.
- Fog computing is described as "an extension of cloud computing".

### How to answer the previous questions
- **"What is the need of edge server?"** -> list 5 needs: low latency, bandwidth saving, privacy, offline operation, less cloud dependence; add the self-driving car example.
- **"Edge computing concept briefly" (Bangla)** -> 3-4 lines: definition, why (speed, bandwidth, privacy), how (device -> edge -> cloud), examples (IoT, vehicles, smart city), plus a pros/cons mini list.

*Source (GfG): Edge Computing; Difference Between Edge Computing and Fog Computing — https://www.geeksforgeeks.org/edge-computing/ ; https://www.geeksforgeeks.org/software-engineering/difference-between-edge-computing-and-fog-computing/. The factory example is not from GfG.*

**Previous Written questions:**
- **What is the need of edge server?** *[Bangladesh Oil Gas Mineral Corporation (PetroBangla) Assistant Manager (CSE/IT) 31.06.2024 compact it 1455 (ET: BUET)]*
- **(গ) Edge Computing এর ধারণা সংক্ষেপে উপস্থাপন করুন।** *[প্রাসঙ্গিক টেকনিক্যাল, বিষয় কোড: ১০৫, মান: ৮০ - পাসপোর্ট অফিস সহকারী প্রোগ্রামার এক্সাম: ২০২৪]*

## High Availability, Redundancy & Failover (0, 1)

### What is high availability (HA)?
- **High availability** means a system or service stays **up and reachable almost all the time** with minimal downtime, even when a part fails.
- It is built with **redundancy, load balancing and failover**.
- It is measured as **uptime %** (99%, 99.9%, 99.99%...). Goal: minimum downtime.
- **Why important:** less downtime and business continuity, resilience when components fail, meeting SLAs (avoid penalties), better user experience and trust, critical functions (hospitals, banks, emergency), supports disaster recovery.
- **Analogy:** a hospital keeps a **backup generator** so the lights stay on even if the main power fails.

### Key terms
| Term | Meaning |
|---|---|
| **Redundancy** | Extra copies of components (servers, disks, links, power) |
| **Failover** | Automatic switch from a failed component to a backup |
| **SPOF** | Single point of failure: one part whose failure stops everything |
| **Fault tolerance** | System keeps working during a fault |
| **Replication** | Keeping copies of data on several nodes |

### Key metrics
| Metric | Meaning | Example |
|---|---|---|
| **MTBF** | Mean Time Between Failures (higher is better) | 1000 hours, 5 failures -> 200 h |
| **MTTR** | Mean Time To Repair (lower is better) | 2 h to restore -> 2 h |
| MTTD | Mean time to detect a failure | |
| MTTF | Mean time to failure (non-repairable parts) | |
| **RTO / RPO** | Max downtime / max data loss allowed | |

- Formula: `Availability = MTBF / (MTBF + MTTR)` (not from GfG).
- **Worked example 1:** MTBF = 200 h, MTTR = 2 h -> Availability = 200 / 202 = 0.990 = **99.0 percent**.
- **Worked example 2:** MTBF = 1000 h, MTTR = 1 h -> 1000/1001 = **99.9 percent**; cutting MTTR to 6 minutes (0.1 h) gives 1000/1000.1 = **99.99 percent**. Lower repair time raises availability.
- Yearly downtime (not from GfG): 99% = about 3.65 days; 99.9% = about 8.8 hours; 99.99% = about 53 minutes; 99.999% = about 5 minutes.
- Two systems in parallel: `A = 1 - (1 - A1)(1 - A2)`. Two servers of 99% each give 1 - 0.01 x 0.01 = **99.99 percent** (not from GfG).

### Techniques to achieve HA
- **Redundancy** (extra servers, disks, links, power).
- **Load balancing** across servers.
- **Failover** (automatic detection and switch to backup).
- **Replication**, backup and disaster recovery.
- **Monitoring and alerts**; performance tuning; scalability.
- Spread across multiple servers, racks, data centers or regions to avoid a **single point of failure (SPOF)**.

### Redundancy architectures (GfG)
| Mode | Meaning | Example |
|---|---|---|
| Active-passive (hot-cold) | Primary works; backup idle until needed | Banking main + standby database |
| Warm standby (hot-warm) | Primary handles read/write; secondary handles reads and can take over partly | News site with read servers |
| Active-active (hot-hot) | All servers active, data kept in sync | Session management, CDNs |

### Active-passive vs active-active
| Aspect | Active-passive | Active-active |
|---|---|---|
| Servers | One active, others idle standby | All serve traffic |
| Failover | Needs activation time | Automatic re-routing |
| Resource use | Wasted standby | Efficient |
| Cost / complexity | Lower / simple | Higher / complex (data sync, load balancer) |
| Scaling | Limited | Horizontal scalability |
| Example | Bank core systems, ATM networks, e-commerce backup | CDNs (Cloudflare, Akamai), Amazon, eBay, Facebook |

- **Active-passive components:** primary server, standby server, **heartbeat** (health monitor), **data replication**.
- **Failover steps (active-passive):** failure detection by heartbeat -> automatic failover trigger -> traffic redirected -> standby becomes active -> recovery and data consistency.
- **Active-active components:** multiple active servers, **load balancer**, data synchronization, health monitoring.
- **Load-balancing strategies:** round-robin (in turn), least connections (fewest active), weighted round-robin (by capacity).
- **Choosing:** high availability need favours active-active; low budget or simple needs favour active-passive; also consider complexity, existing systems, regulation (GDPR, HIPAA, PCI DSS) and traffic pattern.

### Exam case: DNS must stay up if one server fails (BSCCPL question)
- The answer below applies GfG ideas; the mapping to the scenario is the writer's own (**not from GfG**).
- **Where VM/container technology helps (server level):**
  - Run **two or more DNS instances** as VMs or containers on **different physical servers**.
  - If one physical server fails, the other DNS instance still answers.
  - VMs can be **live-migrated or restarted** on another host; containers restart quickly with an orchestrator.
  - Snapshots and images give fast rebuild; the same image deploys the same DNS config.
- **Where network redundancy is required (network level):**
  - Virtualization cannot help if the **network path** fails. Use **redundant switches, routers, links, power feeds** and a second upstream/cable path.
  - Use a **load balancer or anycast / secondary DNS IPs** so clients can reach a healthy instance.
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

### Common exam traps & quick MCQ facts
- HA = minimal downtime through **redundancy + load balancing + failover**.
- MTBF higher = better; MTTR lower = better.
- Availability = MTBF / (MTBF + MTTR).
- More "nines" = less downtime (99.99 percent is about 53 min/year).
- Active-passive wastes standby resources but is simple; active-active is efficient but complex.
- Heartbeat = health check that triggers failover.
- SPOF is the enemy of HA; remove it with redundancy.
- HA is not the same as disaster recovery: HA keeps running through a local fault; DR restores service after a major disaster.
- Scaling alone does not give HA.
- VMs/containers protect from server failure, not from network failure.

### How to answer the previous questions
- **"Design DNS to stay available if a server fails; where VM/container helps and where network redundancy needed"** -> two DNS instances on two physical servers (VM/container, live migration/restart), then redundant links, switches, power, load balancer or anycast; conclude you need both layers. Draw the diagram above.

*Source (GfG): High Availability in System Design; Active-Passive & Active-Active Architecture — https://www.geeksforgeeks.org/system-design/what-is-high-availability-in-system-design/ ; https://www.geeksforgeeks.org/system-design/active-passive-active-active-architecture-for-high-availability-system/. The availability formula, worked examples, downtime table, parallel-availability formula and DNS case answer are not from GfG.*

**Previous Written questions:**
- **High-Availability Design: [BSCCPL AME 21-08-2026 (BUET)] A submarine cable operator wants to ensure that a DNS service remains available even if one physical server fails. where VM/container technology helps and where network redundancy is required.**

## Cloud Security, Audits & Compliance (0, 1)

### What is cloud security?
- Cloud security protects **resources, data, apps and services** accessed over the internet from threats and unauthorized access.
- **Security architecture** = the designed blueprint that secures your cloud space (data, apps, infrastructure).

### Shared responsibility model
- **Provider = security OF the cloud:** physical data center, hardware, network, hypervisor.
- **Customer = security IN the cloud:** access control, data encryption, configuration, firewalls, apps.
- GfG example: if a data center is physically broken into, that is the provider's fault. If a hacker reads a database that was left without a password, that is the customer's fault.

| Model | Provider secures | Customer secures |
|---|---|---|
| IaaS | Hardware, data center, network, servers | OS, apps, data, firewalls, access controls |
| PaaS | Servers, OS, runtime, middleware | App config, data access, API security |
| SaaS | Almost everything in the back end | Secure login, user access, password policy |

### Security and deployment models
| Model | Security profile |
|---|---|
| Public | Multi-tenant; cheap; depends on provider isolation |
| Private | Single-tenant; highest security and control |
| Hybrid | Needs encrypted tunnels between environments |
| Community | Shared by similar organizations with aligned compliance needs |

### Four types of security controls
| Control | Purpose | Examples |
|---|---|---|
| Deterrent | Discourage attackers | Warning banners, visible policies, visible MFA |
| Preventive | Stop attacks before they happen | IAM, least privilege, firewalls, encryption |
| Detective | Find incidents quickly | IDS, log monitoring, SIEM, CloudTrail, AI threat detection |
| Corrective | Limit damage and recover | Backups, DR plans, automated patching |

### Core components of cloud security architecture
- **IAM:** MFA, RBAC, least privilege.
- **Data protection:** encryption at rest (AES-256), in transit (TLS), **DLP** (data loss prevention).
- **Network security:** firewalls, IDS, VPN, zero trust.
- **Threat detection and incident response:** SIEM, automated alerts.
- **Compliance and governance:** audits against ISO 27001, GDPR, HIPAA, PCI DSS.
- **Principles:** defense in depth, least privilege, data-centric security, resilience and redundancy, and the **CIA triad** (Confidentiality, Integrity, Availability).

### Building cloud security (5 steps)
1. **Risk assessment** (unencrypted data, weak credentials).
2. **Choose the provider** (AWS flexible IAM; Azure Microsoft integration; Google AI threat detection).
3. **Layer defenses** (access, encryption, network, monitoring).
4. **Monitor and prepare** (SIEM, incident response plan).
5. **Automate compliance** with **CSPM** tools (Prisma Cloud, AWS Config).
- Also plan: **data classification**, **zero trust** (authenticate every request), **continuous compliance**.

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
  5. Support **continuous compliance** with **CSPM tools** that scan automatically.
- Result: fewer breaches, better **security posture**, less legal risk, more customer trust.

### Compliance frameworks
| Standard | Area |
|---|---|
| GDPR | Data privacy (EU) |
| HIPAA | Healthcare data (US) |
| PCI DSS | Payment cards |
| ISO 27001 | Information security management |

### Top cloud threats and defenses (GfG top 5)
| Threat | Defense |
|---|---|
| Misconfigured settings (public S3 bucket or database) | CSPM tools |
| Phishing and account hijacking | MFA, security training |
| Insecure APIs | API gateway, rate limiting, audits |
| Insider threats | RBAC, activity logging, alerts |
| Ransomware | Offline backups, patching, EDR |
- Others: DoS attacks, data loss, shared-resource risk. See also the "Cloud Security Threats & Privacy Risks" topic.

```mermaid
flowchart LR
  A["Vulnerability scan"] --> B["Audit and assessment report"]
  B --> C["Fix priority list"]
  C --> D["Remediation"]
  D --> E["Compliance evidence"]
  E --> A
```
Assess, report, fix, prove compliance, then repeat. This loop keeps the cloud secure.

### Why cloud security architecture matters
- Fewer data breaches and less malware risk; compliance with laws; customer trust and reputation.

### Common exam traps & quick MCQ facts
- Provider = security OF the cloud; customer = security IN the cloud.
- In **IaaS** the customer secures the OS; in **SaaS** mostly only users and passwords.
- Four controls: **deterrent, preventive, detective, corrective**.
- IAM = who can access what (MFA, RBAC, least privilege).
- CIA = Confidentiality, Integrity, Availability.
- AES-256 for data at rest; TLS for data in transit.
- CSPM = Cloud Security Posture Management (finds misconfigurations).
- SIEM = collects and analyses logs (detective).
- Standards: GDPR (privacy), HIPAA (health), PCI DSS (cards), ISO 27001 (ISMS).
- Zero trust = never trust, always verify.
- Misconfiguration is a top cause of cloud breaches.

### How to answer the previous questions
- **"How do assessment and audit reports help detect vulnerabilities and ensure compliance with cloud security posture?"** -> define vulnerability assessment and audit; show how they find weak points; reports give a priority list, regulator evidence, tracking and continuous compliance with CSPM; finish with the loop diagram and benefits.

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
