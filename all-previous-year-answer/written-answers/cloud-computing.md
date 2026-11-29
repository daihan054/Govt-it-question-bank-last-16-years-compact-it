<!-- TOC START -->
**Table of Contents** — 9 subtopics · 42 questions

| # | Subtopic | Questions |
|---|---|---|
| 1 | [Cloud Service Models](#cloud-service-models-14) | 14 |
| 2 | [Virtualization & Containers (VM vs Container)](#virtualization--containers-vm-vs-container-9) | 9 |
| 3 | [Cloud Storage & Fundamentals](#cloud-storage--fundamentals-7) | 7 |
| 4 | [Cluster, Grid & Distributed Computing](#cluster-grid--distributed-computing-4) | 4 |
| 5 | [Scalability (Horizontal & Vertical Scaling)](#scalability-horizontal--vertical-scaling-3) | 3 |
| 6 | [Edge Computing & Fog Computing](#edge-computing--fog-computing-2) | 2 |
| 7 | [Virtualization & Resource Allocation](#virtualization--resource-allocation-1) | 1 |
| 8 | [High Availability & System Redundancy](#high-availability--system-redundancy-1) | 1 |
| 9 | [Cloud Security & Compliance](#cloud-security--compliance-1) | 1 |

<!-- TOC END -->

---

## Cloud Service Models (14)

1. **A startup company wants to launch a new web application. They do not want to manage any underlying hardware, operating systems, or even the runtime environment; they only want to focus on writing and deploying their code. Based on your understanding of Cloud Service Models, which model (IaaS, PaaS, or SaaS) is most appropriate for them? Provide two real-world examples of platforms that provide this specific type of service.** [SO IT 25-07-2026]

Answer: PaaS (Platform as a Service) is the right model.

   Why PaaS fits exactly
   - The startup wants to write and deploy code only, and PaaS provides a ready-made platform where the provider manages servers, storage, operating system and runtime environment.
   - IaaS would still leave them managing the operating system, patching and the runtime — which they explicitly do not want.
   - SaaS is finished software for end users, so there is nowhere to deploy their own application code.

   | Model | What they would manage | Suitable here? |
   |---|---|---|
   | IaaS | OS, runtime, application, data | No — too much management |
   | PaaS | Application code and data only | Yes |
   | SaaS | Nothing — just use the software | No — cannot deploy own code |

   Two real-world PaaS platforms
   - Google App Engine — upload the code and Google handles servers, scaling and patching automatically.
   - AWS Elastic Beanstalk — upload the application and AWS provisions capacity, load balancing, auto-scaling and health monitoring.
   - Others in the same category: Microsoft Azure App Service, Heroku, Red Hat OpenShift.

   - Trade-off to note: PaaS reduces customisation of the underlying infrastructure and creates some vendor lock-in, which is usually an acceptable price for a small startup.

2. **What is cloud computing? Mention its service models.** *[Combined Bank Officer (IT) 03.01.2026 debug it (ET: N/A)]*

Answer: Cloud computing is the delivery of computing services — servers, storage, databases, networking, software and analytics — over the internet, on a pay-as-you-go basis, instead of owning and running physical hardware.

   Essential characteristics
   - On-demand self-service, broad network access, resource pooling, rapid elasticity and measured service (pay per use).

   Three service models
   - IaaS (Infrastructure as a Service) — rents virtualised hardware: virtual machines, storage and networking. The customer manages the OS, runtime, applications and data. Examples: AWS EC2, Microsoft Azure VMs, Google Compute Engine.
   - PaaS (Platform as a Service) — provides a ready development and deployment platform. The provider manages the OS and runtime; the customer manages only the application and its data. Examples: Google App Engine, AWS Elastic Beanstalk, Heroku.
   - SaaS (Software as a Service) — delivers finished applications over a browser. The provider manages everything. Examples: Gmail, Google Docs, Salesforce, Microsoft 365.

   Four deployment models
   - Public cloud, private cloud, hybrid cloud and community cloud.

   - Simple way to remember the layers: IaaS gives you the land, PaaS gives you the built house, and SaaS lets you rent a furnished flat.

   The three layers of service
   ![The cloud service models stacked as IaaS, PaaS and SaaS, showing how much of the stack — networking, storage, servers, virtualisation, operating system, runtime, data and application — the provider manages at each level](images/cloud-service-models-gfg.webp)

   *Read the stack upward and watch responsibility shift from you to the provider. **IaaS** — they give you the virtual machines, you install everything above. **PaaS** — they also run the OS and runtime, you supply only code and data. **SaaS** — they run everything, you just log in and use it. (Diagram: GeeksforGeeks, "Cloud Service Models".)*

3. **What is SaaS and multi-tenant architecture? How are they related? What are the advantages and disadvantages of multi-tenancy? For a multi-vendor e-commerce application, you can choose a database architecture where you can put all the vendors in a single database or each vendor in a separate database. Which architecture will you follow and why?** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 328 (ET: BIBM)]*

Answer:

   (a) SaaS
   - Software as a Service delivers a complete application over the internet, accessed through a browser. The provider owns and maintains the code, infrastructure, security and updates; the customer simply subscribes and uses it.

   (b) Multi-tenant architecture
   - A single running instance of the software serves MANY customers, called tenants. Each tenant's data is logically separated so no tenant can see another's data, but the application code, servers and often the database are shared.
   - The opposite is single-tenant, where each customer gets a dedicated instance.

   (c) How they are related
   - Multi-tenancy is the architecture that makes SaaS economically viable. Without it a provider would need one full deployment per customer, and the cost per customer would never fall. Sharing one instance across thousands of tenants is what allows low subscription prices.

   Advantages of multi-tenancy
   - Lower cost per tenant and one codebase to maintain, so updates reach everyone at once.
   - Efficient resource use — idle capacity of one tenant serves another.
   - Fast onboarding of a new tenant, usually just a configuration record.

   Disadvantages of multi-tenancy
   - Security risk — a bug in data isolation can leak one tenant's data to another.
   - Noisy neighbour problem — one heavy tenant can slow the others.
   - Limited customisation and a single outage affects every tenant at once.

   (d) Database choice for a multi-vendor e-commerce application

   | Approach | Pros | Cons |
   |---|---|---|
   | Single shared database with a `vendor_id` column | Cheapest, easiest to scale to many vendors, one schema to migrate | Weakest isolation; a missing `WHERE vendor_id` leaks data |
   | Separate database per vendor | Strongest isolation, easy per-vendor backup and restore, simple compliance | Expensive, hundreds of schemas to migrate, hard to run cross-vendor reports |

   - My choice: a single shared database with a `vendor_id` column on every table, plus row-level security enforced in the database itself.
   - Reason: a marketplace expects many, mostly small, vendors — per-vendor databases would not scale operationally, while cross-vendor features (global search, marketplace-wide reporting) are natural in one database.
   - The isolation risk is handled by enforcing `vendor_id` filtering at the data-access layer plus database row-level security, so a forgotten filter cannot expose data.
   - Exception: a very large enterprise vendor with strict regulatory needs can be moved to its own database.

4. **6.11 A startup company wants to launch a new web application. They do not want to manage any underlying hardware, operating systems, or even the runtime environment; they only want to focus on writing and deploying their code. Based on your understanding of Cloud Service Models, which model (IaaS, PaaS, or SaaS) is most appropriate for them? Provide two real-world examples of platforms that provide this specific type of service.** *[Bangladesh Bank Senior Officer (IT), Grade-9 (Job ID-25104) 2024 (ET: N/A)]*

Answer: PaaS (Platform as a Service) is the appropriate model.

   Justification
   - The requirement names exactly what PaaS removes — hardware, operating system and runtime environment are all managed by the provider.
   - The customer's only responsibility under PaaS is the application code and its data, which is precisely what the startup wants to focus on.
   - IaaS is ruled out because the customer would still have to install, patch and secure the operating system and runtime.
   - SaaS is ruled out because it delivers finished software; there is no way to deploy custom application code onto it.

   Responsibility split under PaaS

   | Layer | Managed by |
   |---|---|
   | Application and data | Customer (the startup) |
   | Runtime, middleware, OS | Provider |
   | Virtualisation, servers, storage, networking | Provider |

   Two real-world examples
   - Google App Engine — deploy code and Google handles provisioning, scaling and maintenance.
   - AWS Elastic Beanstalk — upload the application; AWS sets up capacity, load balancing and auto-scaling automatically.
   - Also in this category: Microsoft Azure App Service, Heroku, Red Hat OpenShift.

   - Extra benefit for a startup: PaaS scales automatically as traffic grows, so no capacity planning is needed in the early months.

5. **Describe SaaS, IaaS and PaaS.** *[Dhaka Mass Transit Company Limited (DMTCL) Assistant Engineer (ICT) 27.01.2023 compact it 476 (ET: N/A)]*

Answer: These are the three cloud service models, each abstracting away a different amount of the technology stack.

   IaaS — Infrastructure as a Service
   - Provides virtualised computing resources over the internet: virtual machines, storage, networks and load balancers.
   - The provider runs the physical data centre; the customer installs and manages the OS, runtime, applications and data.
   - Most control, most responsibility. Examples: AWS EC2, Azure Virtual Machines, Google Compute Engine, DigitalOcean Droplets.

   PaaS — Platform as a Service
   - Provides a ready environment for building, testing and deploying applications.
   - The provider manages the OS, runtime, middleware and scaling; the customer manages only the application code and data.
   - Examples: Google App Engine, AWS Elastic Beanstalk, Azure App Service, Heroku.

   SaaS — Software as a Service
   - Delivers complete, ready-to-use software over a browser. Nothing is installed locally.
   - The provider manages everything — application, data storage, infrastructure, security and updates.
   - Least control, least responsibility. Examples: Gmail, Google Docs, Salesforce, Microsoft 365, Zoom, Dropbox.

   | Layer | IaaS | PaaS | SaaS |
   |---|---|---|---|
   | Application | Customer | Customer | Provider |
   | Data | Customer | Customer | Provider |
   | Runtime, middleware | Customer | Provider | Provider |
   | Operating system | Customer | Provider | Provider |
   | Virtualisation, servers, storage, network | Provider | Provider | Provider |

   What each model hands over
   ![IaaS, PaaS and SaaS shown as three layers with the provider-managed and customer-managed portions of the stack marked for each](images/cloud-service-models-gfg.webp)

   *A one-line example each: **IaaS** — AWS EC2, Azure VMs; **PaaS** — Google App Engine, Heroku; **SaaS** — Gmail, Google Docs, Salesforce. (Diagram: GeeksforGeeks, "Cloud Service Models".)*

6. **Explain IaaS, PaaS, and SaaS with respect to cloud computing.** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 (ET: BIBM)]*

Answer: The three models differ in how much of the stack the cloud provider takes over.

   IaaS — the lowest layer
   - Rents raw virtualised infrastructure: compute, storage and networking.
   - Suits organisations that want full control over the OS and software but do not want to own hardware.
   - Advantages: no capital expense on servers, scales up and down on demand, full control of the environment.
   - Drawbacks: the customer must patch the OS, secure the system and manage backups.

   PaaS — the middle layer
   - Adds the operating system, runtime, database and development tools on top of the infrastructure.
   - Suits development teams that want to ship applications quickly without infrastructure work.
   - Advantages: faster development, built-in scaling, full lifecycle support from build to deploy.
   - Drawbacks: less control over the underlying environment, and vendor lock-in.

   SaaS — the top layer
   - Delivers a finished application to the end user through a browser or thin client.
   - Suits any organisation that simply needs software to work without an IT team behind it.
   - Advantages: no installation, automatic updates, subscription pricing, accessible from any device.
   - Drawbacks: little customisation, dependence on internet connectivity, and data control concerns.

   Banking example to show the difference
   - IaaS — the bank rents virtual servers and installs its own core banking software on them.
   - PaaS — the bank's developers build an internal loan-approval application and deploy it, without touching servers.
   - SaaS — the bank's staff use Microsoft 365 for email and documents, run entirely by Microsoft.

   Who manages what
   ![The IaaS, PaaS and SaaS layers with the division of responsibility between cloud provider and customer](images/cloud-service-models-gfg.webp)

   *A useful analogy: IaaS is renting an empty flat, PaaS is a furnished flat, SaaS is a hotel room. The further up you go, the less you control and the less you have to maintain. (Diagram: GeeksforGeeks, "Cloud Service Models".)*

7. **What do you mean by multi-tenancy in the cloud? Why is it beneficial for cloud service providers?** *[BDCCL Assistant Manager (Cloud) 14.10.2022 compact it 749 (ET: N/A)]*

Answer: Multi-tenancy means a single instance of an application and its supporting infrastructure serves multiple customers, called tenants, at the same time. Each tenant's data and configuration are kept logically separate, so no tenant can see another's data even though the underlying resources are shared.

   How isolation is achieved
   - A `tenant_id` column on every table, enforced by row-level security, or
   - A separate schema per tenant inside one database, or
   - A separate database per tenant, with the application still shared.

   Why it benefits the cloud service provider
   - Cost efficiency — one deployment serves thousands of customers, so infrastructure cost per customer falls dramatically.
   - Single codebase — one version to develop, test, patch and monitor, instead of one per customer.
   - Instant updates — a new feature or security fix reaches every tenant at once.
   - Better resource utilisation — tenants peak at different times, so idle capacity of one serves another.
   - Fast onboarding — adding a new tenant is a configuration record, not a new deployment.
   - Easier scaling and monitoring — one system to observe and tune.

   Costs the provider must accept
   - Strong data isolation must be designed in and tested constantly, since one bug can leak data across tenants.
   - The noisy neighbour problem needs rate limiting and resource quotas.
   - A single failure affects all tenants, so high availability becomes critical.

   - Multi-tenancy is what makes the low subscription prices of SaaS possible at all.

8. **(ক) Cloud Computing এর সার্ভিসগুলো লিখুন।** *[BPSC Assistant Programmer (ICT Ministry) 2021 compact it 770 (ET: N/A)]*

Answer: Cloud computing offers three main service models.

   - IaaS (Infrastructure as a Service) — virtual machines, storage, networking and load balancers rented on demand. Examples: AWS EC2, Azure VMs, Google Compute Engine.
   - PaaS (Platform as a Service) — a development and deployment platform including the OS, runtime and middleware. Examples: Google App Engine, AWS Elastic Beanstalk, Heroku.
   - SaaS (Software as a Service) — ready-made applications delivered over the browser. Examples: Gmail, Google Docs, Salesforce, Microsoft 365.

   Other "as a Service" models now in common use
   - FaaS (Function as a Service) / serverless — run individual functions without managing servers. Examples: AWS Lambda, Azure Functions.
   - DaaS (Database as a Service) — managed databases such as Amazon RDS.
   - STaaS (Storage as a Service) — Dropbox, Google Drive, Amazon S3.
   - DRaaS (Disaster Recovery as a Service) and SECaaS (Security as a Service).

   Deployment models
   - Public cloud, private cloud, hybrid cloud and community cloud.

   ক্লাউডের তিনটি সেবা স্তর
   ![The three cloud service models IaaS, PaaS and SaaS drawn as layers with the components each one covers](images/cloud-service-models-gfg.webp)

   ***IaaS** — অবকাঠামো ভাড়া (সার্ভার, স্টোরেজ, নেটওয়ার্ক)। **PaaS** — অবকাঠামোর সঙ্গে অপারেটিং সিস্টেম ও রানটাইমও প্রদানকারীর, ব্যবহারকারী কেবল কোড লেখেন। **SaaS** — সম্পূর্ণ তৈরি সফটওয়্যার, ব্যবহারকারী কেবল ব্যবহার করেন। (Diagram: GeeksforGeeks, "Cloud Service Models".)*

9. **Software as a Service is SaaS, Platform as a Service is PaaS and Infrastructure as a Service is IaaS. Those are three types of Cloud services. In the following table, there are some Cloud services. Write the category of those:** *[BITAC Assistant Maintenance Engineer (ICT) 2021 compact it 819-820 (ET: BUET)]*
   Search engine for a web server
   Google Docs
   Microsoft Azure
   Drop box
   Amazon Web Services (AWS)

   Answer:

   | Cloud service | Category | Reason |
   |---|---|---|
   | Search engine for a web server | SaaS | A finished application used through a browser; the user manages nothing |
   | Google Docs | SaaS | Ready-made document software delivered over the web, no installation |
   | Microsoft Azure | IaaS (also offers PaaS and SaaS) | Primarily rents virtual machines, storage and networking |
   | Dropbox | SaaS | A complete file storage and sharing application; often called STaaS, a SaaS sub-type |
   | Amazon Web Services (AWS) | IaaS (also offers PaaS and SaaS) | Core offering EC2 and S3 rents raw compute and storage |

   - Note that Azure and AWS are full platforms spanning all three models — Azure VMs and AWS EC2 are IaaS, Azure App Service and Elastic Beanstalk are PaaS, and Microsoft 365 is SaaS. In an exam answer they are classified by their primary offering, which is IaaS.

10. **(c) What are the three types of services provided by the cloud?** *[BPSC (Security Services Division) Assistant Programmer 13.12.2021 compact it 888 (ET: N/A)]*


Answer: The cloud provides **three** service models. They differ in **how much the provider manages and how much you manage** — the higher the model, the less you control and the less you have to look after.

   ![The three cloud service models side by side — IaaS, PaaS and SaaS — showing which layers of the stack the customer manages and which the provider manages in each one](images/cloud-service-models-gfg.webp)

   *Read the columns, not the boxes. Each step upward hands one more layer of the stack to the provider. (Diagram: GeeksforGeeks, "Cloud Based Services".)*

    1. **IaaS — Infrastructure as a Service**
    - Rents **virtualised hardware**: servers, storage, networks and load balancers.
    - **You manage** the operating system, runtime, middleware, applications and data; **the provider manages** the physical hardware, virtualisation and network.
    - Most control, most responsibility. Examples: **AWS EC2**, **Azure Virtual Machines**, **Google Compute Engine**, DigitalOcean Droplets.

    2. **PaaS — Platform as a Service**
    - Provides a **ready-made platform**: the OS, runtime, database and development tools are already installed and maintained.
    - **You manage** only the application and its data; **the provider manages** everything beneath.
    - Developers deploy code and stop worrying about servers and patching. Examples: **Google App Engine**, **Heroku**, **AWS Elastic Beanstalk**, Azure App Service.

    3. **SaaS — Software as a Service**
    - Delivers **complete, finished applications** over the internet, usually through a browser.
    - **You manage nothing** but your own usage, settings and data; **the provider manages** everything.
    - Examples: **Gmail**, **Microsoft 365**, **Salesforce**, Dropbox, Zoom.

    Who manages what

| Layer | **IaaS** | **PaaS** | **SaaS** |
|---|---|---|---|
| Application | **you** | **you** | provider |
| Data | **you** | **you** | provider (your data, their platform) |
| Runtime, middleware | **you** | provider | provider |
| Operating system | **you** | provider | provider |
| Virtualisation, servers, storage, network | provider | provider | provider |

    An everyday comparison
    ```
    IaaS  = you rent the KITCHEN      - you bring ingredients and cook
    PaaS  = you rent the KITCHEN      - with the oven already hot and the
                                        utensils provided; you just cook
    SaaS  = you order the FINISHED MEAL - you only eat
    ```

    Points to note
    - The order of control is **IaaS > PaaS > SaaS**; the order of convenience is the exact reverse. That single sentence answers "which should we choose?".
    - Two more models are often added: **FaaS / serverless** (AWS Lambda — you supply only a function) and **DaaS** (Desktop as a Service).
    - The **shared responsibility model** follows directly from the table: in IaaS, securing the OS is **your** job; in SaaS it is the provider's. Getting this boundary wrong is the most common cause of a cloud breach.

   The three types
   ![Cloud service models IaaS, PaaS and SaaS in a layered diagram](images/cloud-service-models-gfg.webp)

   *Three and only three in the classic model: **IaaS, PaaS, SaaS**. Newer labels such as FaaS (serverless) and DBaaS are specialisations of PaaS. (Diagram: GeeksforGeeks, "Cloud Service Models".)*

11. **Write the three basic function of cloud services?** *[BOF Assistant Engineer (EEE/ME/CSE) 2021 compact it 922 (ET: N/A)]*


Answer: Every cloud service, however it is packaged, delivers one of **three basic functions** — **compute, storage and networking**. Everything else is built on top of these three.

    1. **Computing (processing)**
    - Supplying **CPU power and memory** to actually run code.
    - Forms: **virtual machines** (AWS EC2, Azure VM), **containers** (ECS, Kubernetes), and **serverless functions** (AWS Lambda) where you supply only a function and the provider runs it on demand.
    - Delivered mainly through **IaaS** and **PaaS**.

    2. **Storage**
    - Keeping data safely and returning it on demand, with replication and backup handled by the provider.
    - Forms: **object storage** (Amazon S3, Google Drive, Azure Blob) for files and media; **block storage** (EBS) for virtual disks; **file storage** (EFS) for shared folders; **managed databases** (RDS, Firestore); and **archive storage** (Glacier) for cold data.

    3. **Networking**
    - Connecting the resources together and delivering them to users.
    - Forms: **virtual private cloud (VPC)** and subnets, **load balancers**, **CDN** (CloudFront), **DNS** (Route 53), **VPN and direct-connect** links, and **firewalls / security groups**.

    The same three, viewed as the service models
    - The three functions map almost exactly onto the three service models:
    ```
    IaaS  -> raw compute + storage + network, assembled by you
    PaaS  -> the same three, pre-assembled into a development platform
    SaaS  -> the same three, pre-assembled into finished software
    ```

    What is built on top of them

| Built service | Rests on |
|---|---|
| Databases, data warehouses | storage + compute |
| Analytics, AI and ML training | compute + storage |
| Backup and disaster recovery | storage + network |
| Monitoring and logging | compute + storage |
| Identity and access management | compute + network |

    Points to note
    - A useful one-line answer: **compute runs it, storage keeps it, networking delivers it.**
    - All three are **metered and elastic** — you pay for what you use and can scale each one independently. That independence is the real advantage over a physical server, where CPU, disk and bandwidth are fixed together in one box.

12. **ক্লাউড কম্পিউটিং এর সুবিধা ও অসুবিধা লিখুন।** *[BREB Junior Assistant Manager (ICT) 2021 compact it 949 (ET: N/A)]*

Answer:

    Advantages
    - Cost saving — no capital spending on servers and data centres; pay only for what is used.
    - Scalability and elasticity — resources grow during a traffic peak and shrink afterwards, within minutes.
    - Accessibility — data and applications are reachable from anywhere with an internet connection, on any device.
    - Automatic updates and maintenance — the provider patches and upgrades the platform.
    - Reliability and disaster recovery — data is replicated across multiple data centres, so failures are survivable.
    - Fast deployment — a new server takes minutes instead of weeks of procurement.
    - Collaboration — several users can work on the same document or system simultaneously.

    Disadvantages
    - Internet dependency — no connectivity means no access, which is a real risk where the network is unreliable.
    - Security and privacy concerns — sensitive data sits on someone else's infrastructure.
    - Limited control — the customer cannot touch the underlying hardware or, in SaaS, even the software version.
    - Vendor lock-in — moving from one provider to another is costly and technically hard.
    - Downtime risk — an outage at the provider affects every customer at once.
    - Long-term cost — for a steady, predictable workload, owning servers can eventually be cheaper than renting.
    - Compliance issues — data may be stored in another country, which some regulations forbid.

13. **What is cloud computing? Mention five advantages threat of cloud computing. Describe IaaS, PaaS and SaaS.** *[Combined 3 Banks Assistant Programmer 2018 compact it 1196 (ET: N/A)]*

Answer:

    Cloud computing
    - The delivery of computing services — servers, storage, databases, networking and software — over the internet on a pay-per-use basis, instead of owning physical infrastructure.

    Five advantages
    - Cost saving — no upfront hardware purchase, pay only for what is consumed.
    - Scalability — capacity increases or decreases on demand within minutes.
    - Accessibility — reachable from anywhere on any internet-connected device.
    - Automatic updates — the provider handles patching and maintenance.
    - Disaster recovery — built-in replication and backup across multiple data centres.

    Five threats (security risks)
    - Data breach — sensitive data stored off-premises may be exposed.
    - Account hijacking — stolen credentials give an attacker full access.
    - Insider threat — a provider's employee could misuse access.
    - Insecure APIs — a weak management interface becomes an entry point.
    - Data loss and vendor lock-in — provider failure or migration difficulty can strand the data.
    - Also relevant: DDoS attacks and shared-technology vulnerabilities in a multi-tenant environment.

    IaaS, PaaS and SaaS
    - IaaS — rents virtualised hardware. The customer manages OS, runtime, applications and data. Examples: AWS EC2, Azure VMs.
    - PaaS — provides a ready development platform. The customer manages only the application and data. Examples: Google App Engine, Heroku.
    - SaaS — delivers complete software over a browser. The provider manages everything. Examples: Gmail, Salesforce, Microsoft 365.

   The models and the platform they sit on
   ![IaaS, PaaS and SaaS as layers of cloud service provision](images/cloud-service-models-gfg.webp)

   *Advantages: cost on demand, elastic scaling, global reach, automatic backup, no capital expenditure. Threats: data breach, vendor lock-in, dependence on connectivity, loss of direct control, and compliance questions about where the data physically lives. (Diagram: GeeksforGeeks, "Cloud Service Models".)*

   ![A cloud computing architecture with the front end used by clients, the back end holding servers, storage and services, and the network connecting them](images/cloud-architecture-gfg.png)

   *Architecturally a cloud has a **front end** (the client's browser or app), a **back end** (the provider's servers, storage, databases and management layer) and the **network** between them. (Diagram: GeeksforGeeks, "Architecture of Cloud Computing".)*

14. **Define Cloud Computing. Explain its major service models and discuss their applications and potential uses in the banking sector.** *[Combined Bank Assistant Engineer (IT) 28.11.2026 (ET: CTI)]*

   Answer: `Cloud computing` means delivering computing resources—such as servers, storage, databases, networking, and software—over the internet on a pay-as-you-go basis, instead of buying and maintaining physical hardware in-house.

   ![Pyramid showing SaaS on top for end users, PaaS in the middle for developers, and IaaS at the base for IT admins](images/cloud-service-models-gfg.webp)

   *The three main cloud service models: IaaS, PaaS, and SaaS. (Diagram: GeeksforGeeks, "Cloud Service Models".)*

   Three Major Service Models
   - **1. IaaS (Infrastructure as a Service):** Rents virtual servers, storage, and networks over the internet (e.g., AWS EC2, Azure VMs). The bank manages the OS, databases, and apps, while the provider manages physical hardware.
   - **2. PaaS (Platform as a Service):** Provides a ready-to-use platform for developers to build, test, and deploy apps without managing servers or OS updates (e.g., Azure App Service, Google App Engine).
   - **3. SaaS (Software as a Service):** Delivers complete, ready-to-use software over a web browser on a subscription basis (e.g., Microsoft 365, Salesforce).

   Applications in the Banking Sector
   - **Core Banking & Disaster Recovery (IaaS):** Banks can scale servers up during salary days or Eid rushes and keep encrypted off-site backups for fast disaster recovery.
   - **Rapid FinTech & Mobile App Development (PaaS):** Development teams can build and update mobile banking apps, payment APIs, and fraud-detection tools faster.
   - **Collaboration, CRM & Compliance (SaaS):** Branch staff use cloud email, CRM, and HR tools securely from anywhere while reducing local IT maintenance costs.

## Virtualization & Containers (VM vs Container) (9)

1. **VM vs Container in Submarine Cable Network: [BSCCPL AME 21-08-2026 (BUET)] A national submarine cable landing station provides international connectivity to several organizations. The organization wants to deploy DNS, Web, Database, Monitoring, and Network Management services on a shared physical server. The network administrator is considering two approaches:**
Approach A: Deploy each service in a separate Virtual Machine.
Approach B: Deploy each service in a separate Container.
A submarine cable connects Bangladesh to an international data center. At the cable landing station, a server hosts 4 VMs, while another server runs 4 containers. Which one and why? [BSCCPL AME 21-08-2026 (BUET)]

   Answer: For a national submarine cable landing station, Approach A — separate Virtual Machines — is the better choice, because isolation and security matter more here than density.

   Core technical difference
   - A VM virtualises the HARDWARE. Each VM runs its own full guest operating system on top of a hypervisor.
   - A container virtualises the OPERATING SYSTEM. All containers share the host kernel and only package the application with its libraries.

   | Point | Virtual Machine | Container |
   |---|---|---|
   | Virtualises | Hardware | Operating system |
   | Guest OS | Own full OS per VM | Shares the host kernel |
   | Size | GBs | MBs |
   | Boot time | Minutes | Seconds |
   | Isolation | Strong — full separation | Weaker — shared kernel |
   | Overhead | High | Very low |
   | Managed by | Hypervisor (VMware ESXi, KVM, Hyper-V) | Container engine (Docker, containerd) |

   Why VMs win for this specific case
   - Security isolation — the station serves SEVERAL DIFFERENT ORGANIZATIONS. A compromise of the Web VM cannot reach the Database VM; with containers, a kernel exploit can escape to every other container on the host.
   - Critical infrastructure — DNS and Network Management must not fail together, and full OS isolation limits the blast radius.
   - Different OS/kernel needs per service, which containers cannot satisfy since they share the host kernel.
   - Regulatory/audit needs — per-organization VMs give clean compliance boundaries, and these are stable, long-running services, so the container's fast-startup advantage is not valuable here.

   When containers would win instead
   - If all five services belonged to ONE organization needing frequent redeployment on limited hardware, containers would win on efficiency.
   - Practical middle path used in real data centres: run containers INSIDE VMs — each organization keeps its VM boundary, with its services containerised inside for easy deployment.

2. **What is Virtualization? Write down the benefits of Virtualization. Write down the top 5 virtual platform software.** *[Sonali & Janata Bank Officer (IT) 14.10.2023 compact it 529 (ET: MIST)]*

Answer: Virtualization is the technology that creates a software-based (virtual) version of a physical resource — a server, storage device, network or operating system — so that one physical machine can run several isolated virtual machines at the same time. A software layer called the hypervisor sits between the hardware and the virtual machines and shares the CPU, memory and disk among them.

   ![Virtual machines versus containers: each virtual machine carries a full guest operating system on top of the hypervisor, while containers share the host operating system kernel and package only the application and its libraries](images/vm-vs-container.png)

   *The whole difference is the row of guest operating systems. Removing it is why a container starts in milliseconds and measures in megabytes, where a VM takes minutes and gigabytes — and also why containers give weaker isolation. (Diagram: GeeksforGeeks, "Containerization using Docker".)*

   Benefits of virtualization
   - Server consolidation — one physical server replaces many under-used ones, cutting hardware cost, rack space and power consumption.
   - Better resource utilisation — a typical physical server runs at 10-15% utilisation; virtualization can push it to 70-80%.
   - Isolation — each VM is separate, so a crash or compromise in one does not affect the others.
   - Fast provisioning — a new server takes minutes from a template instead of weeks of procurement.
   - Easy backup and disaster recovery — a whole VM is a file, so it can be snapshotted, cloned and restored quickly.
   - Live migration — a running VM can be moved to another host with no downtime, which allows maintenance without service interruption.
   - Testing and development — multiple OS versions can be tested on one machine, and snapshots allow instant rollback.
   - Foundation of cloud computing — IaaS is virtualization offered as a service.

   Top 5 virtualization platforms
   - VMware vSphere / ESXi — the enterprise market leader, a Type 1 bare-metal hypervisor.
   - Microsoft Hyper-V — Type 1 hypervisor built into Windows Server.
   - KVM (Kernel-based Virtual Machine) — open source, built into the Linux kernel; the basis of most public clouds.
   - Oracle VirtualBox — free Type 2 hypervisor, popular for desktops and testing.
   - Citrix Hypervisor (XenServer) — Type 1, based on the Xen project.

   What virtualisation actually does
   ![A hypervisor running directly on the physical server hardware, with several guest virtual machines each holding its own operating system and applications above it](images/virtualization-bare-metal.png)

   *Virtualisation inserts a **hypervisor** between the hardware and the operating systems, so one physical machine can present itself as many independent virtual ones. Benefits: far better hardware utilisation, isolation between workloads, snapshots and fast recovery, easy migration, and lower power and space costs. (Diagram: GeeksforGeeks, "Virtualization in Cloud Computing".)*

3. **What is Server Virtualization? Explain with example of its.** *[RAKUB Assistant Network System Engineer 03.11.2023 compact it 551 (ET: BIBM)]*

Answer: Server virtualization is the process of dividing one physical server into several isolated virtual servers, each running its own operating system and applications as if it were a separate machine. A hypervisor sits between the hardware and the virtual servers and allocates CPU, memory, disk and network to each.

   ![Server virtualization: one physical server's CPU, RAM, disk and network card sit beneath a hypervisor, which divides them among several independent virtual machines, each running its own operating system](images/virtualization-bare-metal.png)

   *One box, several complete servers. The hypervisor gives each virtual machine its own slice of CPU, memory and disk, and keeps the slices isolated — a crash inside one VM leaves the others untouched. (Diagram: GeeksforGeeks, "Server Virtualization".)*

   ```
   Example - one physical server running three different services

   +--------------+  +------------------+  +--------------+
   | VM 1         |  | VM 2             |  | VM 3         |
   | Web server   |  | Database server  |  | Mail server  |
   | Linux        |  | Windows          |  | Linux        |
   | 4 vCPU 8 GB  |  | 8 vCPU 32 GB     |  | 2 vCPU 4 GB  |
   +--------------+  +------------------+  +--------------+
   +----------------------------------------------------+
   |                    HYPERVISOR                       |
   +----------------------------------------------------+
   |   PHYSICAL HARDWARE: CPU, RAM, Disk, NIC            |
   +----------------------------------------------------+
   ```

   Example — a bank branch server room
   - Before virtualization: three physical servers, one each for the web application, the database and email. Each runs at about 12% CPU utilisation, so most of the hardware is idle, yet all three consume power, cooling and rack space.
   - After virtualization: one powerful server with a hypervisor runs all three as VMs. Utilisation rises to around 70%, two servers are eliminated, and each service is still isolated in its own OS.

   Types of server virtualization
   - Full virtualization — the guest OS is unaware it is virtualised (VMware ESXi, KVM).
   - Para-virtualization — the guest OS is modified to cooperate with the hypervisor (Xen).
   - OS-level virtualization — containers sharing one kernel (Docker, LXC).

   Benefits shown by the example
   - Lower hardware, power and cooling cost; faster provisioning of new servers; easy snapshot and restore; live migration for zero-downtime maintenance.

   Server virtualisation
   ![One physical server partitioned by a hypervisor into multiple virtual machines, each running its own guest operating system](images/virtualization-bare-metal.png)

   *Server virtualisation splits one physical server into several virtual servers. A single machine with 32 cores and 128 GB of RAM can run a web server, a database server and a test environment side by side, each believing it owns the machine — instead of three separate boxes each running at 10 % load. (Diagram: GeeksforGeeks, "Virtualization in Cloud Computing".)*

4. **How virtualization help physical server.** *[Pubali Bank Limited Hardware Engineer 18.03.2023 compact it 566 (ET: N/A)]*

Answer: Virtualization helps a physical server mainly by turning wasted capacity into useful work.

   - Raises utilisation — a dedicated physical server usually runs at 10-15% of its capacity. Hosting several VMs on it pushes utilisation to 70-80%, so the same hardware does far more work.
   - Server consolidation — ten lightly loaded physical servers can become ten VMs on one or two physical machines, cutting purchase cost, rack space, power and cooling.
   - Isolation without extra hardware — each workload gets its own OS and its own failure boundary, which previously required a separate box.
   - Faster provisioning — a new server is cloned from a template in minutes, with no procurement cycle.
   - Simpler backup and recovery — an entire VM is just a set of files, so snapshots and restores are quick and complete.
   - Live migration — running VMs move to another host, so the physical server can be shut down for maintenance without any service outage.
   - Hardware independence — a VM is not tied to specific hardware, so replacing or upgrading the physical server does not require reinstalling the systems.
   - Testing and rollback — snapshots allow a change to be undone instantly, which is impossible on bare metal.

   - The cost of these benefits is a small performance overhead from the hypervisor, and the fact that a failure of the physical host now affects every VM on it — which is why clustering and live migration are used alongside virtualization.

   Why it helps the physical server
   ![A hypervisor dividing one physical server's resources among several isolated virtual machines](images/virtualization-bare-metal.png)

   *Most physical servers sit idle most of the time. Virtualisation pools that wasted capacity: **consolidation** cuts the number of boxes, **isolation** means one crashed VM cannot touch another, and **live migration** lets a VM move to another host with no downtime for maintenance. (Diagram: GeeksforGeeks, "Virtualization in Cloud Computing".)*

5. **Define a virtual machine with a neat diagram, explain the working of VM. What are the benefits of a VM?** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 compact it 442 (ET: BIBM)]*

Answer: A virtual machine (VM) is a software emulation of a complete physical computer. It has its own virtual CPU, memory, disk and network interface, and runs its own operating system, called the guest OS, completely isolated from other VMs on the same hardware.

   Diagram
   ![A virtual machine stack: the physical hardware at the bottom, the hypervisor or virtual machine monitor above it, and three virtual machines on top, each with its own guest operating system and applications](images/virtualization-bare-metal.png)

   *Read it bottom-up. The hypervisor is the only software that touches the hardware; every guest OS believes it owns a complete machine of its own. (Diagram: GeeksforGeeks, "Virtual Machines in Operating System".)*

   ```
   +-----------+  +-----------+  +-----------+
   | App  App  |  | App  App  |  | App  App  |
   +-----------+  +-----------+  +-----------+
   | Guest OS  |  | Guest OS  |  | Guest OS  |
   +-----------+  +-----------+  +-----------+
   |   VM 1    |  |   VM 2    |  |   VM 3    |
   +-----------------------------------------+
   |        HYPERVISOR  (VMM)                 |
   +-----------------------------------------+
   | PHYSICAL HARDWARE: CPU / RAM / Disk / NIC|
   +-----------------------------------------+
   ```

   How a VM works
   - The hypervisor, also called the Virtual Machine Monitor, sits directly on the hardware or on a host OS.
   - It divides the physical CPU cores, RAM and disk into virtual slices and assigns them to each VM.
   - Each VM believes it owns real hardware; the hypervisor intercepts privileged instructions and translates them to the real hardware.
   - The hypervisor schedules the VMs onto physical CPUs, exactly as an OS schedules processes.
   - Isolation is enforced by the hypervisor, so one VM cannot read another's memory.

   Benefits of a VM
   - Runs multiple operating systems on one machine at the same time.
   - Strong isolation — a crash or infection in one VM does not affect the others.
   - Hardware independence — the VM can be moved to a different physical machine unchanged.
   - Snapshot and rollback — save the exact state and return to it instantly.
   - Efficient use of hardware and lower total cost.
   - Safe environment for testing untrusted software or new OS versions.
   - Live migration for maintenance with no downtime.

   - Drawback: each VM carries a full guest OS, so it uses more disk and RAM and boots more slowly than a container.

   How a VM works
   ![A bare-metal hypervisor on the physical hardware supporting several guest virtual machines with their own operating systems](images/virtualization-bare-metal.png)

   *The hypervisor intercepts privileged instructions from each guest and schedules the real CPU, memory and devices among them. Each VM sees virtual hardware and never knows it is sharing. (Diagram: GeeksforGeeks, "Virtualization in Cloud Computing".)*

6. **What is docker? An application running on windows server shifted in linux server. What problem will occur? Can Docker solve it?** *[Microcredit Regulatory Authority Assistant Maintenance Engineer 2020 compact it 1036 (ET: BUET)]*

Answer:

   ![Containerization with Docker: the application, its libraries and its dependencies are packaged into an image, and the Docker engine runs that image as a container on any host that has the engine installed](images/containerization-gfg.webp)

   *The image carries everything the application needs except the kernel. That is what makes "it works on my machine" stop being a problem — the machine travels with the application. (Diagram: GeeksforGeeks, "Containerization using Docker".)*

   What Docker is
   - Docker is a containerization platform that packages an application together with all its dependencies — libraries, configuration files and runtime — into a single unit called a container image.
   - Unlike a VM, a container does not carry a guest OS. It shares the host kernel and is managed by the Docker Engine, so it is only megabytes in size and starts in seconds.

   Problems when moving a Windows application to a Linux server
   - Binary incompatibility — a Windows `.exe` or `.dll` will not run on Linux at all, because the executable format and system calls are different (PE vs ELF).
   - Missing runtime and libraries — .NET Framework, Windows-specific DLLs, COM components and the Windows registry do not exist on Linux.
   - File path and case sensitivity — Windows uses `C:\folder\file` and is case-insensitive; Linux uses `/folder/file` and is case-sensitive.
   - Line endings — CRLF on Windows versus LF on Linux breaks scripts and config parsing.
   - Permissions model — Windows ACLs differ completely from Linux `rwx` permissions and ownership.
   - Services and dependencies — IIS, Windows Services, Active Directory integration and Windows-only APIs have no direct Linux equivalent.

   Can Docker solve it?
   - Partly, not fully. Docker guarantees that an application runs identically wherever the container runs, which removes the "it works on my machine" class of problems — mismatched library versions, missing dependencies and configuration drift.
   - But Docker cannot change the kernel. A Windows container needs a Windows host kernel; a Linux container needs a Linux kernel. A Windows container simply will not run on a Linux server.
   - So the application must first be made Linux-compatible — for example by porting it from .NET Framework to .NET Core / .NET 5+, which runs cross-platform. Once it is Linux-capable, Docker packages it and makes deployment to any Linux server reliable and repeatable.

   - Summary: Docker solves the DEPENDENCY and ENVIRONMENT problem, not the PLATFORM problem. The rewrite to a cross-platform runtime is still required.

   Containers against virtual machines
   ![Virtual machines each carrying a full guest operating system on top of a hypervisor, next to containers sharing the host operating system kernel through a container engine](images/vm-vs-container.png)

   *A **VM** virtualises the **hardware** and carries a whole guest OS — heavy, slow to boot, strongly isolated. A **container** virtualises the **operating system** and shares the host kernel — megabytes instead of gigabytes, starting in seconds. **Docker** packages an application with its libraries and configuration into such a container, so it runs identically anywhere the engine runs. (Diagram: GeeksforGeeks, "Containerization using Docker".)*

   *Note the limit this implies: a container shares the host **kernel**, so a Windows application cannot simply be dropped into a container on a Linux host — it needs a Windows kernel, which means a VM or a Windows host. (Diagram: GeeksforGeeks, "Containerization using Docker".)*

7. **What is type 2 hypervisors in virtual machine?** *[Probashi Kallyan Bank Programmer 2019 compact it 1157 (ET: AUST)]*


Answer: A **Type 2 hypervisor**, also called a **hosted hypervisor**, is virtualisation software installed as an **ordinary application on top of an existing host operating system**, rather than directly on the hardware.

   ![The two types of hypervisor side by side: a Type 1 bare-metal hypervisor installed directly on the hardware with guest operating systems above it, and a Type 2 hosted hypervisor running as an application on top of a host operating system](images/hypervisor-types-gfg.webp)

   *The whole difference is one layer. Type 2 has a host operating system between the hypervisor and the hardware; Type 1 does not. Everything else — performance, security, where each is used — follows from that single extra layer. (Diagram: GeeksforGeeks, "Hypervisor".)*

   How it works
   ```
   +---------------+  +---------------+
   |  Guest OS 1   |  |  Guest OS 2   |     e.g. Ubuntu, Windows 11
   |  + apps       |  |  + apps       |
   +------------------------------------+
   |      TYPE 2 HYPERVISOR              |   just another program
   +------------------------------------+
   |   HOST OPERATING SYSTEM             |   Windows / macOS / Linux
   +------------------------------------+
   |   PHYSICAL HARDWARE                 |
   +------------------------------------+
   ```
   - The hypervisor asks the **host OS** for CPU time, memory and disk; the host OS then talks to the hardware. **Every hardware access passes through one extra layer**, and that is the source of all its characteristics.

   Characteristics
   - **Very easy to install** — it is just another desktop program, with no change to the machine's setup. You can run it beside your browser.
   - **Lower performance**, because the host OS sits between the VM and the hardware.
   - **Less secure**: if the host OS is compromised, **every** guest is exposed. A Type 1 hypervisor has a much smaller attack surface.
   - **Good host integration** — shared clipboard, shared folders, drag and drop between host and guest.
   - Ideal for **desktops and laptops**: development, testing, learning, running one OS inside another, and malware analysis in an isolated sandbox. **Not** for production servers.

   Examples
   - **Oracle VirtualBox**, **VMware Workstation** (Windows/Linux), **VMware Fusion** and **Parallels Desktop** (macOS), QEMU in user mode.

   Comparison with Type 1

| Point | **Type 1 (bare metal / native)** | **Type 2 (hosted)** |
|---|---|---|
| Installed on | **directly on the hardware** | **on top of a host OS** |
| Host OS needed | **no** | **yes** |
| Performance | near native | lower — one extra layer |
| Security | higher, small attack surface | lower — the host OS is a weak point |
| Setup | complex, needs dedicated hardware | very easy |
| Used in | data centres, cloud providers, production servers | desktops, laptops, development, testing |
| Examples | VMware ESXi, Microsoft Hyper-V, Xen, KVM | VirtualBox, VMware Workstation, Parallels |

   Points to note
   - A simple way to tell them apart in an exam: **"can I install it by double-clicking a setup file on my laptop?" If yes, it is Type 2.**
   - KVM is the awkward case — it is a kernel module inside Linux, so it has features of both, but it is normally classified as **Type 1** because it turns the Linux kernel itself into the hypervisor.

   The two hypervisor families
   ![A type 1 bare-metal hypervisor installed directly on the hardware beneath its guest virtual machines](images/hypervisor-types-gfg.webp)

   ***Type 2** — a **hosted** hypervisor: it runs as an ordinary application on top of an existing operating system (VirtualBox, VMware Workstation). Easy to install and ideal for a laptop or a test bench, but slower, because every guest instruction passes through the host OS as well. **Type 1** sits directly on the hardware with no host OS (ESXi, Hyper-V, Xen) and is what data centres use. (Diagram: GeeksforGeeks, "Hypervisor".)*

8. **Explain Type 1 and Type 2 hypervisors in virtual machine operating system with figure.** *[Agrani Bank Ltd. Senior Officer (IT) 2017 compact it 1220 (ET: N/A)]*

Answer: A hypervisor, or Virtual Machine Monitor, is the software that creates and runs virtual machines. There are two types, distinguished by where the hypervisor sits.

   Type 1 — bare-metal hypervisor
   ```
   TYPE 1 - "bare metal" / native

   +-----------+  +-----------+  +-----------+
   | Apps      |  | Apps      |  | Apps      |
   +-----------+  +-----------+  +-----------+
   | Guest OS 1|  | Guest OS 2|  | Guest OS 3|
   +-----------------------------------------+
   |        TYPE 1 HYPERVISOR                 |   <- installed DIRECTLY on
   +-----------------------------------------+      the hardware; there is
   |        PHYSICAL HARDWARE                 |      NO host operating system
   +-----------------------------------------+

   Examples : VMware ESXi, Microsoft Hyper-V, KVM, Xen, Citrix XenServer
   Used in  : enterprise data centres and cloud providers
   Strength : high performance and strong isolation - no OS layer in the way
   Cost     : needs dedicated hardware; more complex to set up and manage
   ```
   - Installed directly on the hardware, with no host OS underneath.
   - The hypervisor itself acts as a minimal operating system and controls the hardware directly.
   - Near-native performance, strong isolation and high security, because the attack surface is small.
   - Used in enterprise data centres and by every major cloud provider.
   - Examples: VMware ESXi, Microsoft Hyper-V, Citrix XenServer, KVM.

   Type 2 — hosted hypervisor
   ```
   TYPE 2 - "hosted"

   +-----------+  +-----------+
   | Apps      |  | Apps      |
   +-----------+  +-----------+
   | Guest OS 1|  | Guest OS 2|
   +-------------------------+
   |   TYPE 2 HYPERVISOR     |   <- runs as an ORDINARY APPLICATION
   +-------------------------------------------+
   |   HOST OPERATING SYSTEM (Windows/macOS/Linux)|  <- the extra layer
   +-------------------------------------------+
   |   PHYSICAL HARDWARE                        |
   +-------------------------------------------+

   Examples : Oracle VirtualBox, VMware Workstation / Player, Parallels Desktop
   Used in  : desktops and laptops - development, testing, malware analysis
   Strength : very easy to install; runs beside your normal programs
   Cost     : slower, because every hardware request passes through the host OS;
              if the host OS is compromised, every guest is exposed
   ```
   - Installed as an application on an existing host OS such as Windows or macOS.
   - Every hardware request passes through the host OS, adding overhead.
   - Easy to install and use, but slower and less secure than Type 1.
   - Used on desktops for development, testing and running a second OS.
   - Examples: Oracle VirtualBox, VMware Workstation, Parallels Desktop.

   | Point | Type 1 | Type 2 |
   |---|---|---|
   | Position | Directly on hardware | On top of a host OS |
   | Also called | Bare metal, native | Hosted |
   | Performance | Near native | Noticeably slower |
   | Security and isolation | Strong | Weaker — depends on the host OS |
   | Installation | Complex, needs dedicated hardware | Simple, like any application |
   | Typical use | Production servers, cloud | Personal computers, labs |

9. **Define Virtualization. Describe the working principles of Type 1 and Type 2 Hypervisors with examples.** *[Combined Bank Assistant Engineer (IT) 28.11.2026 (ET: CTI)]*

   Answer: `Virtualization` is a technology that uses software to divide one physical computer (CPU, RAM, storage, network) into multiple isolated `Virtual Machines (VMs)`. Each VM acts like a complete, independent computer with its own operating system. The software layer that creates and manages these VMs is called a `hypervisor` (or Virtual Machine Monitor).

   ![Comparison diagram of Type 1 bare-metal hypervisor directly on hardware versus Type 2 hosted hypervisor on a host OS](images/hypervisor-types-gfg.webp)

   *Type 1 (Bare-Metal) vs Type 2 (Hosted) hypervisor architecture. (Diagram: GeeksforGeeks, "Hypervisor".)*

   Type 1 Hypervisor (Bare-Metal)
   - **Working Principle:** Installed **directly on the physical hardware** (`Hardware -> Hypervisor -> VMs`) without needing a host OS underneath. Because it talks directly to CPU and RAM, there is almost no extra overhead.
   - **Strengths:** Very high speed, strong security isolation, and high reliability—ideal for bank data centers and cloud servers.
   - **Examples:** VMware ESXi, Microsoft Hyper-V, KVM, Citrix XenServer.

   Type 2 Hypervisor (Hosted)
   - **Working Principle:** Installed as a normal program **on top of an existing operating system** (`Hardware -> Host OS -> Hypervisor -> VMs`). When a VM needs hardware resources, the request passes through the host OS first.
   - **Strengths & Limits:** Easy to install and great for developers testing software on a laptop, but slower and less secure than Type 1 because it depends on the host OS.
   - **Examples:** Oracle VirtualBox, VMware Workstation, Parallels Desktop.

## Cloud Storage & Fundamentals (7)

1. **What is cloud computing? Why is it used? State the difference between cloud storage and traditional storage.** *[Combined Bank Officer (IT) 09.05.2026 debug it (ET: N/A)]*

Answer: Cloud computing is the delivery of computing services — servers, storage, databases, networking and software — over the internet on a pay-as-you-go basis, instead of owning and maintaining physical hardware.

   Why it is used
   - Removes the large upfront cost of buying servers and building a data centre.
   - Capacity can be increased or reduced within minutes as demand changes.
   - Accessible from anywhere on any internet-connected device.
   - The provider handles maintenance, patching and hardware replacement.
   - Built-in replication across data centres gives disaster recovery for free.
   - A new environment is ready in minutes instead of weeks.

   Cloud storage vs traditional storage

   | Point | Cloud storage | Traditional (local) storage |
   |---|---|---|
   | Location | Remote data centres of the provider | On-premises hard disk, SAN or NAS |
   | Access | Over the internet, from anywhere | Only from the local machine or LAN |
   | Cost model | Operating cost, pay per GB per month | Capital cost, buy the hardware upfront |
   | Scalability | Virtually unlimited, expand instantly | Limited by the hardware bought |
   | Maintenance | Handled by the provider | Handled by the organization's IT team |
   | Backup and redundancy | Automatic, replicated across sites | Must be arranged and paid for separately |
   | Internet dependency | Required | Not required |
   | Data control | Data sits with a third party | Full physical control |
   | Examples | Google Drive, Amazon S3, Dropbox, OneDrive | Internal hard disk, USB drive, office file server |

   - Cloud storage suits growing, distributed or unpredictable workloads; local storage still suits data that must never leave the premises for legal reasons.

   Where cloud storage sits
   ![A cloud architecture with the front end accessed by users and the back end holding the storage and compute resources](images/cloud-architecture-gfg.png)

   ***Cloud computing** is the whole service — compute, storage, network, platform, software — delivered on demand over the internet. **Cloud storage** is just one part of it: data kept on the provider's disks and reached over the network. Every cloud storage service is cloud computing; most cloud computing is more than storage. (Diagram: GeeksforGeeks, "Architecture of Cloud Computing".)*

2. **What is Cloud Computing? What are its characteristics? Briefly describe the types of cloud computing.** *[Senior Officer IT (Job ID: 10225) Date: 22-05-2026 (ET: N/A)]*

Answer: Cloud computing delivers computing resources — compute, storage, networking, databases and software — as an on-demand service over the internet, billed by usage.

   Five essential characteristics (the NIST definition)
   - On-demand self-service — a user provisions resources without contacting a person.
   - Broad network access — available over the network from any standard device.
   - Resource pooling — the provider's resources serve many customers, assigned and reassigned dynamically.
   - Rapid elasticity — capacity scales out and back in quickly, appearing unlimited to the customer.
   - Measured service — usage is metered, so billing matches consumption exactly.

   Types by SERVICE MODEL
   - IaaS — rents virtual machines, storage and networks. Examples: AWS EC2, Azure VMs.
   - PaaS — provides a ready platform for developing and deploying applications. Examples: Google App Engine, Heroku.
   - SaaS — delivers finished software over the browser. Examples: Gmail, Salesforce.

   Types by DEPLOYMENT MODEL
   - Public cloud — owned by a provider and shared by many customers. Cheapest and most elastic. Examples: AWS, Azure, GCP.
   - Private cloud — dedicated to one organization, on-premises or hosted. Most control and security, highest cost.
   - Hybrid cloud — combines public and private, keeping sensitive data private while bursting to public capacity when demand rises.
   - Community cloud — shared by several organizations with common requirements, such as a group of banks or government agencies.

   What a cloud is made of
   ![Cloud computing architecture showing the client-side front end, the provider-side back end with its servers, storage and management services, and the internet connecting the two](images/cloud-architecture-gfg.png)

   *Five essential characteristics define a cloud: **on-demand self-service**, **broad network access**, **resource pooling**, **rapid elasticity** and **measured service**. Four deployment types: **public**, **private**, **hybrid** and **community**. (Diagram: GeeksforGeeks, "Architecture of Cloud Computing".)*

3. **Explain cloud computing and evaluate its advantages and disadvantages.** *[NPCBL Sub Assistant Engineer: Cyber Security Analyst Date: 11 July 2026 (ET: N/A)]*

Answer: Cloud computing means using computing resources — servers, storage, databases, networking and software — over the internet, provided on demand and paid for by usage, rather than owning the physical infrastructure.

   Advantages
   - Cost efficiency — capital expenditure on hardware becomes an operating expense; pay only for what is used.
   - Scalability and elasticity — resources expand during a peak and shrink afterwards, within minutes.
   - Global accessibility — reachable from anywhere, on any device with a connection.
   - Automatic maintenance — patching, upgrades and hardware replacement are the provider's responsibility.
   - Reliability and disaster recovery — data is replicated across regions, and major providers offer 99.9%+ availability SLAs.
   - Speed to market — a full environment is ready in minutes rather than after weeks of procurement.
   - Collaboration — teams work on shared data simultaneously from different locations.

   Disadvantages
   - Internet dependency — no connectivity means no access, a serious constraint where the network is unreliable.
   - Security and privacy risk — sensitive data resides on third-party infrastructure, exposed to breaches and insider threats.
   - Limited control — the customer cannot touch the hardware and, in SaaS, cannot even choose the software version.
   - Vendor lock-in — proprietary services make migrating to another provider expensive and technically hard.
   - Downtime risk — a provider outage affects every customer at once.
   - Compliance and data sovereignty — data may be stored abroad, which some regulations prohibit.
   - Long-term cost — for a steady, predictable workload, owning hardware can eventually be cheaper.

   - Overall evaluation: the cloud is clearly advantageous for variable, growing or geographically distributed workloads. For stable, highly regulated workloads with predictable capacity, a private or hybrid model is usually the better fit.

   The architecture behind the benefits
   ![Cloud computing architecture with front end, back end and the connecting network](images/cloud-architecture-gfg.png)

   *Advantages: no capital cost, elastic capacity, access from anywhere, managed backup and disaster recovery, automatic updates. Disadvantages: needs constant connectivity, raises data-sovereignty and privacy questions, creates vendor lock-in, and gives you less control over the underlying hardware. (Diagram: GeeksforGeeks, "Architecture of Cloud Computing".)*

4. **(খ) Cloud computing কী? উহার বৈশিষ্ট্য ও সুবিধা বর্ণনা করুন ।** *[17th NTRCA Lecturer (ICT) (CSE): 2023 compact it 616 (ET: N/A)]*

Answer: Cloud computing is the on-demand delivery of computing services — servers, storage, databases, networking, software and analytics — over the internet, charged according to usage.

   Characteristics
   - On-demand self-service — resources are provisioned automatically without human interaction with the provider.
   - Broad network access — available over the network through standard mechanisms, from laptops, phones and tablets.
   - Resource pooling — the provider's compute, storage and network serve multiple customers, dynamically assigned. The customer generally does not know the physical location.
   - Rapid elasticity — capacity can be added or released quickly, and appears unlimited.
   - Measured service — usage is monitored and reported, so charging is transparent and proportional.
   - Virtualization based — every cloud rests on virtualization technology.
   - Multi-tenancy — one instance serves many customers with logical data separation.

   Advantages
   - No large upfront investment in hardware or a data centre.
   - Scales up during peaks and down afterwards, so no capacity is wasted.
   - Accessible from anywhere, which supports remote and distributed teams.
   - Maintenance, patching and upgrades are handled by the provider.
   - Automatic backup and geographic replication give strong disaster recovery.
   - New environments are ready in minutes, which speeds up projects.
   - Environmentally better, since shared data centres use resources far more efficiently than many small server rooms.

   ক্লাউড কম্পিউটিং-এর কাঠামো
   ![The front end and back end of a cloud computing system joined by the network](images/cloud-architecture-gfg.png)

   *বৈশিষ্ট্য — চাহিদামতো সেবা, যেকোনো জায়গা থেকে প্রবেশাধিকার, সম্পদের সম্মিলিত ব্যবহার, দ্রুত সম্প্রসারণ-সংকোচন এবং ব্যবহার অনুযায়ী বিল। সুবিধা — প্রাথমিক বিনিয়োগ লাগে না, রক্ষণাবেক্ষণের ঝামেলা নেই, স্বয়ংক্রিয় ব্যাকআপ, এবং যেকোনো সময় ক্ষমতা বাড়ানো যায়। (Diagram: GeeksforGeeks, "Architecture of Cloud Computing".)*

5. **What is Cloud Computing? Write its adventages and Disadventages?** *[NPCBL Junior Assistant Manager (ICT) 2022 compact it 642 (ET: BUET)]*

Answer: Cloud computing is the delivery of IT resources — computing power, storage, databases and software — over the internet, on demand and billed by usage, instead of owning physical servers.

   Advantages
   - Low upfront cost, since no hardware has to be purchased.
   - Elastic scaling — capacity follows demand within minutes.
   - Accessible from anywhere with an internet connection.
   - Automatic updates and maintenance by the provider.
   - Strong disaster recovery through multi-region replication.
   - Rapid deployment of new services and environments.
   - Easy collaboration on shared data across locations.

   Disadvantages
   - Requires a reliable internet connection at all times.
   - Data security and privacy depend on the provider.
   - Limited control over the infrastructure and software versions.
   - Vendor lock-in makes switching providers costly.
   - A provider outage takes down all its customers together.
   - Ongoing subscription cost can exceed the cost of owning hardware over many years.
   - Legal and compliance risk when data is stored in another country.

   - Practical guidance: use the cloud for variable or fast-growing workloads, and keep highly sensitive or strictly regulated data in a private or hybrid arrangement.

6. **Describe the cloud base database briefly.** *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 compact it 677 (ET: N/A)]*

Answer: A cloud database is a database that runs on cloud infrastructure and is accessed over the internet. The provider handles the hardware, the operating system and usually the database software itself, so the customer works only with the data and the schema.

   Two ways it is offered
   - DBaaS (Database as a Service) — fully managed. The provider handles installation, patching, backup, replication and scaling. Examples: Amazon RDS, Azure SQL Database, Google Cloud SQL, MongoDB Atlas.
   - Self-managed on a cloud VM — the customer installs MySQL or PostgreSQL on an IaaS virtual machine and manages everything except the hardware.

   Types by data model
   - Relational (SQL) — structured tables with ACID guarantees. Amazon RDS, Azure SQL, Cloud SQL.
   - NoSQL — document, key-value, column or graph stores for unstructured and very large data. DynamoDB, MongoDB Atlas, Firebase, Cassandra.
   - Data warehouse — optimised for analytics on huge datasets. Amazon Redshift, Google BigQuery, Snowflake.

   Advantages
   - No hardware to buy or maintain; storage and compute scale on demand.
   - Automated backup, point-in-time recovery and multi-region replication.
   - High availability through automatic failover to a standby replica.
   - Pay only for the storage and compute actually used.
   - Accessible from anywhere, which suits distributed applications.

   Disadvantages
   - Network latency compared with a database on the same LAN.
   - Sensitive data resides with a third party, raising security and compliance questions.
   - Vendor lock-in, especially with proprietary engines such as DynamoDB or BigQuery.
   - Ongoing cost grows with data volume and query traffic.

7. **A server processes 2 million requests per day, with each request generating 1 KB of data. An additional 20% storage overhead is required for metadata and indexing. If the system maintains 3 copies of the data for redundancy, calculate the total storage capacity required to store the data for 30 days.** *[Combined Bank Assistant Engineer (IT) 28.11.2026 (ET: CTI)]*

   Answer: The total storage capacity required for 30 days is **216 GB** (using decimal units, $1\text{ GB} = 10^6\text{ KB}$; or about **206 GiB** in binary units).

   ![Diagram of a cloud storage system showing client applications storing data across redundant cloud storage servers over the internet](images/cloud-storage-gfg.webp)

   *Redundant cloud storage systems keep multiple copies of user data across servers. (Diagram: GeeksforGeeks, "Cloud Storage".)*

   Step-by-Step Calculation
   - **Step 1 — Daily raw data:**
     - Requests per day $= 2,000,000$
     - Data per request $= 1\text{ KB}$
     - $\text{Daily raw data} = 2,000,000 \times 1\text{ KB} = 2,000,000\text{ KB} = 2\text{ GB}$ *(since $10^6\text{ KB} = 1\text{ GB}$)*
   - **Step 2 — Raw data for 30 days:**
     - $\text{30-day raw data} = 2\text{ GB/day} \times 30\text{ days} = 60\text{ GB}$
   - **Step 3 — Add 20% metadata and indexing overhead:**
     - $\text{Data with overhead} = 60\text{ GB} + (0.20 \times 60\text{ GB}) = 60 \times 1.20 = 72\text{ GB}$
   - **Step 4 — Multiply by 3 for redundancy (3 copies):**
     - $\text{Total storage required} = 72\text{ GB} \times 3 = \mathbf{216\text{ GB}}$

   Points to note
   - In binary storage units ($1\text{ GiB} = 1024^2\text{ KB}$), $216,000,000\text{ KB} \div 1,048,576 \approx 205.99\text{ GiB}$ ($pprox 206\text{ GiB}$). Writing `216 GB` with the decimal conversion shown is standard in system design exams.

## Cluster, Grid & Distributed Computing (4)

1. **(ক) উদাহরণসহ distributed এবং centralized computing -এর সংজ্ঞা লিখুন।** *[প্রাসঙ্গিক টেকনিক্যাল, বিষয় কোড: ১০৫, মান: ৮০ - পাসপোর্ট অফিস সহকারী প্রোগ্রামার এক্সাম: ২০২৪]*

Answer:

   Centralized computing
   - All processing, storage and control happen on a single central computer. Users connect to it through terminals or thin clients that do little or no processing themselves.
   - Example: a traditional bank mainframe. Every branch terminal sends transactions to one central mainframe, which performs all the processing and holds all the data.
   - Advantages: simple to manage and secure, data is consistent because there is only one copy, and backup is straightforward.
   - Disadvantages: a single point of failure, limited scalability, and performance degrades as users increase.

   Distributed computing
   - Processing and data are spread across many independent computers connected by a network. They coordinate with each other and appear to the user as one system.
   - Example: Google Search. A single query is answered by thousands of servers across many data centres working together. Another example is a bank with a local server in each branch that synchronises with the others.
   - Advantages: no single point of failure, scales by adding more machines, better performance through parallel work, and resources can sit close to the users.
   - Disadvantages: complex to design and debug, network dependency, and difficulty keeping data consistent across nodes.

   | Point | Centralized | Distributed |
   |---|---|---|
   | Processing location | One central machine | Many machines |
   | Failure impact | Whole system stops | Other nodes continue |
   | Scalability | Vertical only, limited | Horizontal, nearly unlimited |
   | Complexity | Low | High |
   | Cost | One powerful expensive machine | Many ordinary machines |
   | Data consistency | Easy — one copy | Hard — needs synchronisation |

2. **Difference between cluster computing and grid computing.** *[BDCCL Assistant Manager (Cloud) 14.10.2022 compact it 750 (ET: N/A)]*

Answer: Both connect multiple computers to work as one, but they differ in how similar the machines are and how far apart they sit.

   | Point | Cluster computing | Grid computing |
   |---|---|---|
   | Hardware | Homogeneous — same type of machines | Heterogeneous — different machines and OSes |
   | Location | Same site, connected by a fast LAN | Geographically dispersed, connected over WAN or internet |
   | Ownership | Owned and managed by ONE organization | Owned by MANY organizations |
   | Coupling | Tightly coupled | Loosely coupled |
   | Scheduling | Centralized scheduler | Distributed scheduling across domains |
   | Network speed | Very high, low latency | Slower, higher latency |
   | Task type | One large task split across nodes | Many independent tasks distributed to volunteers |
   | Example | A university HPC cluster; a web server farm behind a load balancer | SETI@home, Folding@home, World Community Grid |

   - Cluster computing suits tightly coupled problems such as weather simulation, where nodes must exchange data constantly.
   - Grid computing suits embarrassingly parallel problems, where each task is independent and can be sent anywhere, tolerating slow links.
   - Cloud computing borrowed from both: it uses clusters inside a data centre and grid-like distribution across regions, adding virtualization and pay-per-use billing.

   Clusters and grids
   ![A load balancer distributing work across a tightly coupled group of servers acting as one system](images/load-balancer-gfg.webp)

   *A **cluster** is a group of similar machines in **one** location, tightly coupled on a fast local network, usually under one administration, and presenting itself as a single system. A **grid** is a collection of **heterogeneous**, geographically dispersed machines under different administrations, loosely coupled over a WAN and co-operating on a shared task. Cluster = one organisation, one room; grid = many organisations, many places. (Diagram: GeeksforGeeks, "Load Balancing".)*

3. **Imagine data in a system is green, red, yellow and blue in the system using distributed server in parallel. Design the system using reduce map.** *[BDCCL Assistant Manager (Cyber Security) 14.10.2022 compact it 755 (ET: N/A)]*

Answer: MapReduce processes large data in parallel across many servers in two phases — Map produces key-value pairs, and Reduce aggregates the values for each key. Counting the occurrences of the colours green, red, yellow and blue fits this model exactly.

   ```
   MAPREDUCE FOR COUNTING GREEN / RED / YELLOW / BLUE

   INPUT split into blocks, one per node
        block 1            block 2            block 3
     green red blue     red green green     yellow blue red
          |                  |                   |
          v                  v                   v
   MAP PHASE - each mapper emits (colour, 1) for every item it sees
      Mapper 1           Mapper 2            Mapper 3
    (green,1)          (red,1)             (yellow,1)
    (red,1)            (green,1)           (blue,1)
    (blue,1)           (green,1)           (red,1)
          \                 |                   /
           \                |                  /
            v               v                 v
   SHUFFLE AND SORT - group every pair by its key (the colour)
      green -> [1, 1, 1]     red -> [1, 1, 1]
      blue  -> [1, 1]        yellow -> [1]
            |               |                 |
            v               v                 v
   REDUCE PHASE - each reducer sums the list for its key
      Reducer A        Reducer B        Reducer C
      green = 3        red = 3          yellow = 1, blue = 2
            \               |                 /
             v              v                v
   OUTPUT : green 3 | red 3 | blue 2 | yellow 1
   ```

   *Why this design parallelises: the **map** step is independent per block, so every node works at the same time with no coordination. All the coordination happens once, in the **shuffle**, which is also where the network cost lies. The **reduce** step is then independent again, one reducer per colour.*

   Step 1 — Split
   - The dataset is divided into blocks and each block is sent to a different server.

   Step 2 — Map phase (runs in parallel on every server)
   ```
   map(key, record):
       colour = record.colour
       emit(colour, 1)
   ```
   - Mapper 1 output: `(green,1) (red,1) (green,1)`
   - Mapper 2 output: `(blue,1) (yellow,1) (red,1)`
   - Mapper 3 output: `(green,1) (blue,1)`

   Step 3 — Shuffle and Sort
   - All pairs with the same key are grouped and sent to the same reducer.
   - `green → [1,1,1]`, `red → [1,1]`, `yellow → [1]`, `blue → [1,1]`

   Step 4 — Reduce phase
   ```
   reduce(colour, list_of_counts):
       total = sum(list_of_counts)
       emit(colour, total)
   ```

   Final output

   | Colour | Count |
   |---|---|
   | green | 3 |
   | red | 2 |
   | yellow | 1 |
   | blue | 2 |

   - Why this scales: the Map phase is fully parallel with no communication between mappers, so doubling the servers roughly halves the time.
   - An optional Combiner running on each mapper (a local reduce) would cut network traffic during the shuffle by pre-summing counts.
   - Implementations: Apache Hadoop MapReduce and Apache Spark.

4. **(খ) Distributed processing কী? উহার বৈশিষ্ট্য ও সুবিধাগুলো লিখুন।** *[16th NTRCA Lecturer (ICT) (ICT): 2019 compact it 1094 (ET: N/A)]*

Answer: Distributed processing means dividing a computing task among several computers connected by a network, so that they work on it simultaneously and appear to the user as a single system.

   Characteristics
   - Resource sharing — CPU, storage, printers and data are shared across the network.
   - Concurrency — many nodes execute parts of the work at the same time.
   - Transparency — the user sees one system and does not know which node did the work or where the data lives.
   - Scalability — capacity grows by adding more nodes.
   - Fault tolerance — the failure of one node does not stop the whole system.
   - Openness and heterogeneity — nodes may run different hardware and operating systems, communicating through standard protocols.
   - No global clock — nodes coordinate by message passing, which is why distributed algorithms are hard.

   Advantages
   - Higher performance through genuine parallel execution.
   - Reliability — redundancy means the system survives individual failures.
   - Economy — many ordinary machines cost less than one very powerful one.
   - Incremental growth — add nodes as demand rises, without replacing anything.
   - Geographic distribution — processing sits close to the users, reducing latency.
   - Better resource utilisation, since idle capacity on one node serves another.

   Disadvantages worth noting
   - Complex to design, program and debug.
   - Depends entirely on the network; a partition can split the system.
   - Keeping data consistent across nodes is difficult — the CAP theorem forces a trade-off between consistency and availability.
   - Security is harder, because data travels over the network and there are more points to protect.

## Scalability (Horizontal & Vertical Scaling) (3)

1. **Server rack digram to draw horizontal and vertical scalling.** *[RPGCL Assistant Manager (ICT) 2022 compact it 655 (ET: BUET)]*

Answer: Vertical scaling makes ONE server bigger; horizontal scaling adds MORE servers.

   Vertical scaling (scale up) — same rack slot, stronger machine
   ```
   BEFORE                          AFTER
   +----------------------+        +----------------------+
   |  Server 1            |        |  Server 1            |
   |  4 CPU cores         |  --->  |  16 CPU cores        |
   |  8 GB RAM            |        |  64 GB RAM           |
   |  500 GB SSD          |        |  2 TB SSD            |
   +----------------------+        +----------------------+
        (one machine)                  (same one machine,
                                        upgraded hardware)
   ```

   Horizontal scaling (scale out) — more machines behind a load balancer
   ```
   BEFORE                    AFTER
                                    +----------------+
                                    | Load Balancer  |
                                    +--+----+----+---+
                                       |    |    |
   +--------------+           +--------+ +--+---+ +--------+
   |  Server 1    |   --->    |Server 1| |Server2| |Server 3|
   |  4 CPU, 8 GB |           |4CPU 8GB| |4CPU8GB| |4CPU 8GB|
   +--------------+           +--------+ +-------+ +--------+
    (one machine)                    (three identical machines
                                      sharing the traffic)
   ```

   | Point | Vertical scaling (scale up) | Horizontal scaling (scale out) |
   |---|---|---|
   | Method | Add CPU, RAM, disk to one server | Add more servers |
   | Limit | Bounded by the largest machine available | Practically unlimited |
   | Downtime | Usually needed to upgrade hardware | None — new nodes join live |
   | Cost | Rises steeply for high-end hardware | Uses many commodity machines |
   | Complexity | Simple, no code change | Needs a load balancer and stateless design |
   | Fault tolerance | Poor — still a single point of failure | Good — other nodes survive a failure |
   | Suitable for | Databases, legacy applications | Web servers, microservices, cloud apps |

   - Cloud platforms favour horizontal scaling because it is elastic — instances are added automatically during a traffic peak and removed afterwards.

2. **Difference between elasticity and scalability of resources in the cloud.** *[BDCCL Assistant Manager (Cloud) 14.10.2022 compact it 749 (ET: N/A)]*

Answer: Both describe growth of capacity, but scalability is about long-term CAPABILITY while elasticity is about short-term AUTOMATIC adjustment.

   Scalability
   - The ability of a system to handle a growing workload by adding resources.
   - Usually planned and often manual, responding to predicted long-term growth.
   - Two forms: vertical (a bigger machine) and horizontal (more machines).
   - Example: a bank expects 50% more customers next year, so it plans to add servers over the coming months.

   Elasticity
   - The ability to automatically add and REMOVE resources in real time as demand rises and falls.
   - Fully automatic, driven by monitoring rules such as "if CPU exceeds 70% for 5 minutes, add an instance".
   - Includes shrinking back, which pure scalability does not.
   - Example: an e-commerce site automatically runs 20 servers during an Eid sale and drops back to 4 servers the next week.

   | Point | Scalability | Elasticity |
   |---|---|---|
   | Definition | Capability to grow with demand | Automatic real-time expansion and contraction |
   | Direction | Mainly one way — grow | Both ways — grow and shrink |
   | Timing | Planned, long term | Immediate, short term |
   | Trigger | Human decision or capacity planning | Automated monitoring rules |
   | Cost effect | Capacity is retained and paid for | Pay only for what is running at that moment |
   | Applies to | Both on-premises and cloud | Essentially a cloud property |

   - Relationship: elasticity requires scalability. A system must be scalable before it can be made elastic, but a scalable system is not automatically elastic.
   - AWS Auto Scaling Groups, Azure Virtual Machine Scale Sets and Kubernetes Horizontal Pod Autoscaler are elasticity mechanisms.

   Scaling and elasticity
   ![A load balancer spreading incoming requests across several identical backend servers, so more servers can be added to carry more traffic](images/load-balancer-gfg.webp)

   ***Scalability** is the **capability** of growing — adding servers (horizontal) or a bigger server (vertical) when demand rises. **Elasticity** is doing that **automatically and in both directions**, so capacity follows demand minute by minute and shrinks again afterwards. Scalability is the ability; elasticity is the automation of it. (Diagram: GeeksforGeeks, "Load Balancing".)*

3. **Suppose ICB's server traffic increases from 10,000 to 50,000 hits, but ICB does not migrate to the cloud. Discuss the possible consequences from both the business and technical perspectives.** *[ICB Securities Trading Company Limited Assistant Programmer 27.06.2026 debug it (ET: N/A)]*

    Answer: On-premises servers are sized for a fixed capacity, so a 5x jump in traffic with no cloud elasticity to fall back on hits both the business and the technical side hard.

    Business perspective
    - Investors could face slow order placement or failed trades during peak trading hours, which means lost trading opportunities, unhappy clients and reputational damage for ICB.
    - Buying and setting up new on-premises servers takes weeks to months of procurement, unlike cloud servers that scale in minutes — so ICB loses business while it waits.
    - Downtime during high-traffic periods can also invite regulatory scrutiny, since ICB deals directly with securities trading.

    Technical perspective
    - Fixed hardware gets overloaded — CPU, RAM and network bandwidth run out, causing high latency, timeouts and possible server crashes.
    - No auto-scaling exists on-premises, so the system cannot add capacity on its own the way a cloud platform does.
    - The database layer also feels the load — more concurrent connections and queries can exhaust the connection pool and slow down every request.
    - A sudden, large traffic spike is also harder to tell apart from a DDoS attack without cloud-based traffic filtering, adding a security risk on top of the performance problem.

   How extra traffic is absorbed
   ![Incoming requests distributed by a load balancer across a pool of servers that can be grown or shrunk as traffic changes](images/load-balancer-gfg.webp)

   ***Horizontal scaling (scale out)** adds more machines behind a load balancer — effectively unlimited, and a failed node simply drops out of the pool. **Vertical scaling (scale up)** makes one machine bigger — simpler, but bounded by the largest machine available and still a single point of failure. For a jump from 10,000 to 50,000 hits, horizontal scaling with auto-scaling is the standard answer. (Diagram: GeeksforGeeks, "Load Balancing".)*

## Edge Computing & Fog Computing (2)

1. **What is the need of edge server?** *[Bangladesh Oil Gas Mineral Corporation (PetroBangla) Assistant Manager (CSE/IT) 31.06.2024 compact it 1455 (ET: BUET)]*

Answer: An edge server is a computing node placed close to where the data is produced and consumed, instead of in a distant central data centre. It processes data locally and sends only what is necessary to the cloud.

   Why edge servers are needed
   - Low latency — a round trip to a central cloud can take 100 ms or more. A self-driving car, an industrial robot or a remote surgery system cannot wait that long. An edge server responds in a few milliseconds.
   - Bandwidth saving — a factory with 500 cameras cannot stream all its video to the cloud. The edge server analyses locally and uploads only alerts and summaries, cutting network cost dramatically.
   - Reliability during network failure — an oil rig or a remote gas field may lose its internet link. The edge server keeps operating and synchronises later.
   - Data privacy and compliance — sensitive data can be processed and discarded locally, so it never crosses a border or leaves the premises.
   - Real-time decision making — IoT sensors on a pipeline can trigger a shutdown instantly rather than waiting for a cloud round trip.
   - Reduced cloud load and cost — filtering at the edge means less storage and compute billed centrally.

   ```
                       WITHOUT an edge server
   IoT devices / sensors ------- every reading ------> Central cloud
            ^                                              |
            +------------ every response -----------------+
            high latency, huge bandwidth use, fails if the link drops


                        WITH an edge server
   IoT devices / sensors <----> EDGE SERVER  (at the site)
       (milliseconds)           - filters and aggregates
                                - runs the time-critical logic
                                - keeps working if the WAN is down
                                        |
                        only summaries and alerts
                                        |
                                        v
                               CENTRAL CLOUD
                               - long-term storage
                               - heavy analytics and ML training
   ```

   *The principle: **process near the data, send only what matters onward.** A camera producing 4 GB an hour can send a few kilobytes of "person detected" events instead of the whole video stream, and it can still react in milliseconds when the internet link is down.*

   - Typical use in the oil and gas sector: sensors on a rig feed an edge server, which detects an abnormal pressure reading and shuts a valve within milliseconds, while sending only aggregated trend data to head office.

2. **(গ) Edge Computing এর ধারণা সংক্ষেপে উপস্থাপন করুন।** *[প্রাসঙ্গিক টেকনিক্যাল, বিষয় কোড: ১০৫, মান: ৮০ - পাসপোর্ট অফিস সহকারী প্রোগ্রামার এক্সাম: ২০২৪]*

Answer: Edge computing is a distributed model in which data is processed near the place it is generated — at the "edge" of the network — instead of being sent to a centralised cloud data centre.

   Basic idea
   - Traditional model: device → internet → cloud → process → send result back. This costs latency and bandwidth.
   - Edge model: device → nearby edge node → process immediately → act, and forward only a summary to the cloud.

   Key characteristics
   - Processing happens close to the data source.
   - Very low latency, typically single-digit milliseconds.
   - Reduces the volume of data travelling to the cloud.
   - Works even when the connection to the cloud is temporarily lost.
   - Improves privacy, since raw data can stay local.

   Related terms
   - Fog computing sits between the edge and the cloud, at gateways and routers, aggregating data from many edge nodes. Edge is at the device; fog is one layer above it.
   - Cloud computing remains the layer for long-term storage, heavy analytics and model training.

   Applications
   - Self-driving vehicles, smart traffic signals, industrial IoT and predictive maintenance, smart CCTV with local face or object detection, healthcare wearables, AR/VR, and 5G base stations.

   - Limitations: an edge node has far less compute and storage than a data centre, many distributed nodes are harder to manage and update, and physical security of remote nodes is a real concern.

## Virtualization & Resource Allocation (1)

1. **A physical server has 32 CPU cores, 96\text{ GB} RAM, and 4\text{ TB} storage. Each virtual machine (VM) requires 4 CPU cores, 16\text{ GB} RAM, and 500\text{ GB} storage. Calculate the maximum number of VMs that can be hosted on the server without overcommitting resources. Identify which hardware resource limits the number of VMs.** *[Officer (IT) 31 Jul 2026 bscs 02 (ET: N/A)]*

Answer:

   Given

   | Resource | Available on server | Required per VM |
   |---|---|---|
   | CPU cores | 32 | 4 |
   | RAM | 96 GB | 16 GB |
   | Storage | 4 TB = 4096 GB | 500 GB |

   Step 1 - VMs allowed by each resource
   - By CPU: `32 ÷ 4 = 8 VMs`
   - By RAM: `96 ÷ 16 = 6 VMs`
   - By storage: `4096 ÷ 500 = 8.19` → `8 VMs` (a partial VM is not possible)

   Step 2 - take the minimum
   - Without overcommitting, every resource must be sufficient at the same time.
   - `Maximum VMs = min(8, 6, 8) = 6`

   Final answer
   - Maximum number of VMs = 6
   - The limiting resource is RAM. It allows only 6 VMs while CPU and storage each allow 8.

   Step 3 - resources left unused with 6 VMs

   | Resource | Used by 6 VMs | Remaining |
   |---|---|---|
   | CPU cores | 6 × 4 = 24 | 8 cores idle |
   | RAM | 6 × 16 = 96 GB | 0 GB — fully consumed |
   | Storage | 6 × 500 = 3000 GB | 1096 GB free |

   - The bottleneck is clear: RAM is exactly exhausted while 8 CPU cores and about 1 TB of disk sit idle.
   - To reach the CPU and storage limit of 8 VMs, the server would need `8 × 16 = 128 GB` of RAM, so adding 32 GB more would balance the machine.
   - Note that RAM is the one resource hypervisors overcommit most cautiously, because unlike CPU time it cannot be time-shared without heavy swapping.

## High Availability & System Redundancy (1)

1. **High-Availability Design: [BSCCPL AME 21-08-2026 (BUET)] A submarine cable operator wants to ensure that a DNS service remains available even if one physical server fails. where VM/container technology helps and where network redundancy is required.**

Answer: High availability means the service keeps running even when a component fails. For DNS at a cable landing station, redundancy is needed at BOTH the server layer and the network layer — one alone is not enough.

   Where VM / container technology helps
   - Fast failover — DNS runs as a VM/container on two or more hosts; a clustered hypervisor (VMware HA, Proxmox HA) restarts it on a surviving host within seconds.
   - Live migration — a running VM moves off a host before planned maintenance, so patching causes zero downtime.
   - Identical replicas (container images) remove configuration drift; extra replicas can scale up in seconds during a query flood.
   - Snapshot/rollback undoes a bad config instantly, and isolating DNS from web/database workloads stops one fault taking down the others.

   Where NETWORK redundancy is still required
   - VM technology cannot help if the network path itself fails — a single switch, NIC or upstream link dying makes both DNS hosts unreachable.
   - Needed: dual NICs (bonding/LACP) to two different switches, redundant switches (MLAG), VRRP/HSRP for a floating gateway IP.
   - Anycast DNS — the same IP advertised from multiple sites via BGP, routing queries to the nearest live server (how real resilient DNS is built).
   - Diverse upstream/submarine cable paths and redundant power (dual PSUs, UPS, generator).

   ```
   HIGH-AVAILABILITY DNS - no single point of failure

                        Clients
                           |
              +------------------------+
              |  Anycast / Virtual IP  |   one address, two possible owners
              +------------------------+
                  /                \
         +------------+        +------------+
         |  Switch 1  |        |  Switch 2  |   redundant switches
         +------------+        +------------+
               |                     |
       +---------------+     +---------------+
       |    HOST 1     |     |    HOST 2     |   separate physical servers,
       | DNS VM ACTIVE |     | DNS VM STANDBY|   ideally separate racks
       +---------------+     +---------------+   and separate power feeds
               |                     |
               +---- heartbeat ------+
                 (HA cluster link)

   How a failure is handled
     1. The two hosts exchange a heartbeat every second.
     2. If host 1 stops answering, host 2 claims the virtual IP (VRRP/keepalived)
        or withdraws host 1's anycast route.
     3. Clients keep using the SAME address; the switch-over takes a few seconds.
     4. Zone data is replicated continuously, so the standby is already current.

   What must NOT be shared, or it becomes the new single point of failure
     the switch, the power feed, the rack, the storage, and the WAN uplink.
   ```

   Summary of the division of responsibility
   - VM/container technology protects against SERVER and SOFTWARE failure.
   - Network redundancy protects against LINK, SWITCH and PATH failure.
   - A complete design also needs at least two geographically separate sites, so that losing the whole landing station does not stop DNS resolution.

   The building block of high availability
   ![A load balancer in front of several redundant servers, routing traffic only to healthy nodes so that the failure of any one is invisible to users](images/load-balancer-gfg.webp)

   *High availability is built from three ideas: **redundancy** (no component without a twin), **failure detection** (health checks), and **automatic failover** (traffic rerouted before users notice). The load balancer provides all three for the server tier; equivalents exist for links, power and sites. (Diagram: GeeksforGeeks, "Load Balancing".)*

## Cloud Security & Compliance (1)

1. **How do assessment and audit reports help detect vulnerabilities and ensure compliance to cloud security posture?** *[Bangladesh Satellite Company Limited Assistant Engineer (CSE) 23.08.2025 compact it 1431 (ET: BUET)]*

Answer: Assessment and audit reports turn the cloud's invisible configuration into a written, checkable record. They are the main evidence that security controls actually exist and work.

   How they help DETECT vulnerabilities
   - Configuration assessment — automated scanners (AWS Security Hub, Azure Defender, CSPM tools) compare live settings against a benchmark (CIS) and flag misconfigurations like a public S3 bucket or open port.
   - Vulnerability scanning reports — list unpatched packages and known CVEs in VM/container images, ranked by severity.
   - IAM/access review reveals over-privileged accounts, unused keys and missing MFA; penetration tests show whether a flaw is actually exploitable.
   - Log/drift analysis (e.g. AWS CloudTrail) exposes unauthorised changes, and a good report prioritises findings by risk.

   How they ensure COMPLIANCE
   - Mapping findings to standards (ISO 27001, PCI DSS, GDPR, HIPAA) makes gaps visible per requirement, and the report is the documentary evidence regulators require.
   - Automated CSPM tools re-check continuously instead of once a year, catching drift within hours.
   - The report clarifies shared responsibility (what the provider secures vs. the customer), and remediation tracking gives each finding an owner, deadline and closure status — turning it into an action plan, with trends showing whether posture is improving.

   Typical cycle
   ```
   THE ASSESS - REPORT - REMEDIATE - RE-AUDIT CYCLE

      +--------------------------------------------------+
      |                                                  |
      v                                                  |
   1. ASSESS / SCAN                                       |
      automated vulnerability scanning, configuration     |
      review against CIS benchmarks, IAM and permission   |
      review, penetration testing                         |
      |                                                   |
      v                                                   |
   2. REPORT THE FINDINGS                                  |
      each finding with its severity (CVSS), the affected  |
      asset, the evidence, the business impact, and the    |
      control it breaches (ISO 27001, PCI-DSS, SOC 2)      |
      |                                                    |
      v                                                    |
   3. REMEDIATE                                             |
      patch, close the open port, fix the public storage    |
      bucket, tighten the IAM role, enable encryption       |
      and logging - each with a named owner and a date      |
      |                                                     |
      v                                                     |
   4. RE-AUDIT / VERIFY  --------------------------------->-+
      confirm the fix actually worked, and that it did not
      break something else; then the cycle starts again
   ```

   *It is a **loop, not a project**. A cloud environment changes every day — new instances, new permissions, new services — so a posture that was clean last month is not clean today. That is exactly why continuous **CSPM** (Cloud Security Posture Management) tooling has replaced the annual audit.*

   - Limitation worth stating: a report is only a snapshot unless the scanning is continuous. In a cloud where a developer can create a public bucket in seconds, annual audits are far too slow — continuous automated assessment is what actually maintains the security posture.
