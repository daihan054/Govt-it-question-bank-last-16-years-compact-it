# AI & Machine Learning — Short Suggestion (Bangladesh Bank AD)

Extracted from `hand-note/ai-and-ml.md` — only the topics from Sir's short suggestion list. Counts are written as **(MCQ count, Written count)**.

## Topics

1. AI Basics, History & Programming Languages (3, 7)
2. Supervised, Unsupervised & Reinforcement Learning (2, 10)
3. Linear & Logistic Regression (0, 0)
4. Overfitting & Underfitting (0, 1)

---

## AI Basics, History & Programming Languages (3, 7)

### What is Artificial Intelligence?
AI is the technology that lets machines do tasks that normally need human intelligence: learning, reasoning, decision making, seeing, understanding language. In simple words: **making a machine intelligent** (this is the correct choice in the MCQ "What is AI?").

**GfG definition:** "Artificial Intelligence (AI) is a technology that enables machines and computers to perform tasks that typically require human intelligence." It works by learning from data, finding patterns and making decisions.

**Analogy:** a normal program is a recipe followed word by word. An AI program is a cook who has tasted thousands of dishes and can now invent or adjust a dish for a new situation.

### Key ideas
- AI simulates human thinking by **learning** and **reasoning**.
- It finds patterns in large data and improves with experience and feedback.
- Example (GfG): a spam filter reads the email → analyses content, sender and links → compares with learned patterns → predicts spam or not → moves it to the right folder.

### How AI works (5 steps, GfG)
1. **Data collection** — images, text, sensor readings.
2. **Processing & learning** — algorithms extract features/patterns.
3. **Model training** — the model adjusts internal parameters to improve accuracy.
4. **Decision making** — applies learned patterns to new, unseen inputs.
5. **Feedback & improvement** — refines itself (mainly in reinforcement learning, by rewards and penalties).

### AI, ML, DL – how they relate
- **AI** is the big idea. **Machine learning** is a subset of AI ("learn from data without explicit programming"). **Deep learning** is a subset of ML (many-layer neural networks).
- **Generative AI** creates new text, images, audio, video. **NLP** understands and generates human language (Siri, Alexa, translation).
- **LLMs** (Large Language Models) are AI models trained on huge text to understand and generate human-like language (ChatGPT).
- Warning for T/F: "Machine learning is a subset of *cloud computing*" is **false**. ML is a subset of AI.

### Branches / fields of AI (not from GfG list)
| Branch | What it does | Example |
|---|---|---|
| Machine learning | Learn from data | Spam filter |
| NLP | Understand language | Chatbot, translator |
| Computer vision | Understand images | Face unlock |
| Robotics | Physical action | Industrial robot arm |
| Expert systems | Rule-based expert advice | MYCIN medical diagnosis |
| Search & planning | Find best moves/paths | Chess engine, GPS route |

### Types of AI
| By capability | Meaning |
|---|---|
| Narrow (weak) AI | One task only (speech recognition, recommendation). All real AI today. |
| General AI (AGI, strong AI) | Human-level ability in many areas. Only theory. |
| Super AI | Better than humans in reasoning and decisions. Hypothetical. |

| By function | Meaning | Example |
|---|---|---|
| Reactive machines | Only react to the present input, no memory | **IBM Deep Blue** (chess) |
| Limited memory | Use past data to decide | Self-driving cars, chatbots |
| Theory of mind | Understands human emotions and beliefs (theory) | Research stage |
| Self-aware | Has consciousness (hypothetical) | None |

(The example column is not from GfG.)

### History of AI (timeline)
| Period | Event |
|---|---|
| 1943 | McCulloch–Pitts artificial neuron |
| 1950 | **Alan Turing** paper "Computing Machinery and Intelligence"; proposed the **Turing Test** |
| 1956 | **John McCarthy** coined "Artificial Intelligence" at the **Dartmouth Conference**. AI became a field |
| 1958 | McCarthy created **LISP** |
| 1960s–70s | Symbolic, rule-based reasoning; ELIZA chatbot (1966, not from GfG), first industrial robot; limits led to the first **AI winter** |
| 1970s–80s | **Expert systems**; backpropagation became popular; **AI winters** (low funding after unmet expectations) |
| 1990s | Machine learning era (decision trees, SVM, neural nets); recommendation, speech, NLP become practical. **IBM Deep Blue beat chess champion Garry Kasparov (1997)** |
| 2000s–2010s | **Deep learning** revolution (image and speech breakthroughs); IBM Watson wins Jeopardy! (2011), AlphaGo beats Lee Sedol (2016) — both not from GfG |
| Recent | **Transformers** (2017), GPT series, ChatGPT (2022) — writing, coding, problem solving |

- **Father of AI:** **John McCarthy** (coined the term at Dartmouth 1956; also invented **LISP** in 1958). Alan Turing is often called the father of **computer science / theoretical AI** — read the options carefully.

### Turing Test (GfG)
- Proposed by **Alan Turing, 1950** (originally called the "imitation game").
- **Set-up:** a human **judge** chats by **text only** with a hidden human and a hidden machine.
- **Pass rule:** if the judge **cannot reliably tell** which is the machine, the machine passes.
- The machine needs: fluent language, knowledge to give relevant answers, reasoning, and ideally learning.
- **It does not test whether a machine "thinks"** — only whether it can imitate human answers.
- **Criticism:** measures conversational mimicry, not real understanding — **John Searle's "Chinese Room" argument** (a person following rule-books can answer in Chinese without understanding Chinese).

```mermaid
flowchart LR
  J["Human judge (text only)"] --> H["Hidden human"]
  J --> M["Hidden machine"]
  H --> D{"Can the judge tell which is the machine?"}
  M --> D
  D -->|"No"| P["Machine passes"]
  D -->|"Yes"| F["Machine fails"]
```

- **Intelligence T/F question:** intelligence has many sides (reasoning, language, creativity, emotion, social skill), and it is studied by psychology, neuroscience, philosophy and computer science. So the statement "Intelligence cannot be measured only by intelligence test because it is related to other subjects" is **True**. Even the Turing Test checks only one side (conversation).
- **Enigma (not from GfG):** **Alan Turing** is the person credited for breaking the German Enigma codes in World War II (at Bletchley Park, with the "Bombe" machine). His ideas are seen as a base of modern computing and AI.

### Deep Blue (Bangla question "Deep Blue কী?")
- **Deep Blue** was a **chess-playing supercomputer built by IBM**.
- In **1997** it defeated world chess champion **Garry Kasparov** in a six-game match — the first time a computer beat a reigning world champion under standard tournament rules (year and match detail not from GfG).
- How: special chess hardware + **brute-force search** (minimax with alpha-beta pruning, ~200 million positions per second) + a hand-made evaluation function — **not machine learning**.
- It is a classic example of a **reactive machine** / narrow AI.

### Knowledge and its computer representation (Bangla question "Knowledge কী?")
- **Knowledge** = facts, rules and experience about a subject that lets an agent decide. Hierarchy (not from GfG): **Data** (raw facts: "38.5") → **Information** (processed: "temperature is 38.5 °C") → **Knowledge** (rule: "above 38 °C means fever, give paracetamol").
- Flow to put human knowledge into a computer: Human expert → **knowledge acquisition** (knowledge engineer interviews the expert) → choose a representation (rules, semantic network, frames, logic) → store in **knowledge base** → **inference engine** reasons on it → answer to user through the user interface.

```mermaid
flowchart LR
  E["Human expert"] --> KA["Knowledge acquisition by knowledge engineer"]
  KA --> R["Representation: rules, frames, semantic net, logic"]
  R --> KB["Knowledge base"]
  KB --> IE["Inference engine"]
  IE --> UI["User interface"]
  UI --> U["User gets answer"]
```

- More on representation types is in the "Knowledge Representation" topic.

### Programming languages for AI
| Language | Why used (GfG) |
|---|---|
| **Python** | Simple syntax; OOP + functional + procedural; huge libraries (NumPy, PyBrain, scikit-learn, TensorFlow, PyTorch). Fastest-adopted and most used today |
| **R** | Statistics and data analysis; publication-quality plots; packages like RODBC, Gmodels, Class, Tm |
| **LISP** | Invented 1958 by John McCarthy. Symbolic processing, quick prototyping, dynamic objects, garbage collection — one of the oldest AI languages |
| **Prolog** | Logic programming (PROgramming in LOGic). Pattern matching, tree structures, automatic **backtracking**. Expert systems, medical projects |
| **Java** | Search algorithms, neural networks, genetic programming; easy debugging; good for large projects and GUIs (Swing, SWT) |

- MCQ trap: if **Prolog** is in the options with C, Java, J2EE, the classic answer is **Prolog** (or **LISP**). If Python is present with them, Python is the most used today.

#### Tiny Prolog example (not from GfG)

```prolog
parent(rahim, karim).
parent(karim, salma).
grandparent(X, Z) :- parent(X, Y), parent(Y, Z).

?- grandparent(rahim, salma).
true.
```
Lines 1–2 are **facts**. Line 3 is a **rule**: X is grandparent of Z if X is parent of some Y and Y is parent of Z. The query asks Prolog, which searches (with backtracking) and answers `true`.

### Advantages, applications, challenges (GfG)
- Good: automates repeated work, faster data-driven decisions, personalised service, works 24/7.
- Uses: healthcare (diagnosis, imaging), retail (recommendations, inventory), customer service chatbots, manufacturing (predict machine failure), finance (fraud detection, risk).
- Challenges: data privacy, **bias** from bad data, lack of transparency (black box), job loss, ethics/accountability.

```mermaid
flowchart TD
  AI["Artificial Intelligence"] --> ML["Machine Learning"]
  ML --> DL["Deep Learning"]
  DL --> GEN["Generative AI / LLM"]
  AI --> ES["Expert Systems"]
  AI --> NLP["NLP, Vision, Robotics"]
```
Each inner box is a smaller part of the box that contains it.

### Common exam traps & quick MCQ facts
- Term "AI" coined by **John McCarthy, 1956, Dartmouth Conference**.
- Father of AI = **John McCarthy**; Turing Test = **Alan Turing, 1950**.
- LISP = **1958**, McCarthy; Prolog = logic programming (Alain Colmerauer, 1972 — not from GfG).
- Most popular AI language today = **Python**; classic AI languages = **LISP, Prolog**.
- **Deep Blue (IBM)** beat **Kasparov** in **1997** — chess, search-based, reactive machine.
- Enigma code breaker = **Alan Turing**.
- All AI in use today is **Narrow (weak) AI**.
- AI ⊃ ML ⊃ DL (subsets). ML is **not** a subset of cloud computing.
- Chinese Room argument = **John Searle**, a criticism of the Turing Test.
- AI winters = periods of low funding/interest (1970s, late 1980s).
- Expert systems were the AI boom of the **1980s**.

### How to answer the previous questions
- **"Which language is used in AI / extensively for AI?"** (MCQ): **Prolog / LISP** if listed with C, Java; **Python** if present. Give one-line reason from the table.
- **"What is Artificial Intelligence?"**: GfG definition + "making a machine intelligent" + 5 working steps + types + spam example.
- **"Deep Blue কী?"**: IBM chess computer; beat Kasparov 1997; brute-force search, not learning; reactive narrow AI.
- **"Intelligence cannot be measured only by an intelligence test... (T/F)"**: **True** — intelligence is multi-dimensional and linked to other subjects.
- **"Father of AI?"**: **John McCarthy**.
- **"Knowledge কী? Flow diagram"**: data → information → knowledge definition + the expert → knowledge base → inference engine → user diagram.
- **"Who broke the Enigma codes?"**: **Alan Turing**.
- **Incomplete "AI related question"**: write definition, history (Turing, McCarthy), types, applications, challenges.

*Source (GfG): artificial-intelligence-an-introduction, evolution-of-ai, top-programming-languages-for-artificial-intelligence, turing-test-artificial-intelligence — https://www.geeksforgeeks.org/artificial-intelligence/artificial-intelligence-an-introduction/, https://www.geeksforgeeks.org/artificial-intelligence/evolution-of-ai/, https://www.geeksforgeeks.org/blogs/top-programming-languages-for-artificial-intelligence/, https://www.geeksforgeeks.org/artificial-intelligence/turing-test-artificial-intelligence/. Turing–Enigma point, Deep Blue 1997 match detail, ELIZA/Watson/AlphaGo dates, branches table, type examples, Prolog example and Colmerauer credit are (not from GfG).*

**Previous MCQ questions:**
- **Which language uses in AI?** *[BREB Assistant Programmer 2023 compact it 32 (ET: N/A)]*
- **What is Artificial Intelligence?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 45 (ET: N/A)]*
- **Which programming language is used extensively for Artificial Intelligence (AI)?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 160 (ET: N/A)]*

**Previous Written questions:**
- **AI related Question [সম্পূর্ণ প্রশ্ন সংগ্রহ করা সম্ভব হয়নি]** *[Senior Officer (IT) Date: 17 October 2015 Full Marks: 200 Time: 2 hours [bitbox it book 229]]*
- **ক) Deep Blue কী?** *[Bangladesh Public Service Commission Assistant Maintenance Engineer; Date: 09 February, 2024 Exam Taker: BPSC; Written [bitbox it book 331]]*
- **What is Artificial Intelligence?** *[Mongla Port Authority Assistant Programmer 2023 compact it 573 (ET: N/A)]*
- **Intelligence can not be measured only by intelligence test because it is related to other subjects. (True or False)** *[BCC Assistant Programmer 11.11.2023 compact it 545 (ET: N/A)]*
- **What is the father of AI?** *[BARC Data Entry Officer 10.09.2022 compact it 703 (ET: N/A)]*
- **(i) ‘Knowledge’ কী? Human Knowledge কে Computer এ প্রকাশ করার একটি flow diagram দেখান।** *[BPSC Assistant Network Engineer 2020 compact it 952 (ET: N/A)]*
- **Who is Largely credited for breaking the German Enigma codes that provided a foundation for artificial intelligence?** *[Sadharan Bima Corporation Programmer/ AP/AME 2020 compact it 1002 (ET: DU)]*

## Supervised, Unsupervised & Reinforcement Learning (2, 10)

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

```mermaid
flowchart TD
  ML["Machine Learning"] --> S["Supervised: labelled data"]
  ML --> U["Unsupervised: no labels"]
  ML --> R["Reinforcement: reward and penalty"]
  S --> S1["Classification / Regression"]
  U --> U1["Clustering / Association / Dim. reduction"]
  R --> R1["Agent + Environment loop"]
```
ML has three main branches. The branch depends on what feedback the learner gets: answers, nothing, or rewards.

```mermaid
flowchart LR
  A["Agent"] -->|"action"| E["Environment"]
  E -->|"new state"| A
  E -->|"reward or penalty"| A
```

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

## Linear & Logistic Regression (0, 0)

**Why it may come:** the paper already asks "classification vs regression" and loss functions. Regression is the first supervised algorithm every syllabus lists.

### Linear regression
- Supervised. Predicts a **continuous number** by fitting the **best straight line** (the line that keeps the gap between actual and predicted values smallest).
- Line: `y = mx + b` (slope m, intercept b). Simple: `h(x) = β0 + β1x`. Multiple: `h = β0 + β1x1 + … + βkxk`. Coefficients β show how strongly each input affects the output.
- **Residual** = `yi − ŷi`. **Least squares** minimises `Σ(yi − ŷi)²`.
- **Cost function (MSE):** `J = (1/n) Σ (ŷi − yi)²`.
- **Gradient descent** (GfG): start with random parameters → compute error → find each parameter's share of the error → update parameters → repeat until convergence.
- **Types:** simple (one input, e.g. salary vs years of experience) and multiple (many inputs, e.g. house price from location, size, amenities).
- **Assumptions (7):** linearity, independent errors, constant error variance (homoscedasticity), normal errors, no multicollinearity, no autocorrelation, additivity.
- **Metrics:** MSE, MAE, RMSE, R² (share of variance explained, 0–1), adjusted R² (penalises useless features).
- **Regularisation:** **Lasso (L1)**, **Ridge (L2)** (good with multicollinearity), **Elastic Net** (both).
- Uses: house price, sales forecast, stock trends, crop yield, disease progression, marketing impact.
- Good: simple, fast, easy to read, good baseline, real-time friendly. Bad: only linear patterns, hurt by outliers and multicollinearity, can over/underfit.

#### Worked example 1 – find the line (calculated)
Points: (1,2), (2,3), (3,5). x̄ = 2, ȳ = 3.333.
- `Sxy = Σ(x−x̄)(y−ȳ) = (−1)(−1.333) + (0)(−0.333) + (1)(1.667) = 3.0`
- `Sxx = Σ(x−x̄)² = 1 + 0 + 1 = 2`
- Slope `m = Sxy/Sxx = 1.5`; intercept `b = ȳ − m·x̄ = 3.333 − 3 = 0.333`.
- Line: `ŷ = 1.5x + 0.333`. Predict x = 4 → ŷ = **6.333**.

#### Worked example 2 – MSE
Actual y = 3, 5, 7; predicted ŷ = 2, 5, 9. Errors = 1, 0, −2. Squares = 1, 0, 4. `MSE = 5/3 = 1.67`, `RMSE = √1.67 = 1.29`, `MAE = (1+0+2)/3 = 1`.

#### Python (GfG)
```python
from sklearn.linear_model import LinearRegression
model = LinearRegression()
model.fit(X, Y)            # learn slope and intercept
Y_pred = model.predict(X)  # predictions
print(model.coef_, model.intercept_)
```
GfG demo data (`Y = 3.5X + noise`) gave slope ≈ 3.455 and intercept ≈ 1.934.

### Logistic regression
- Supervised **classification** (despite the name). Outputs a **probability 0–1**: "predicts the probability that an input belongs to a specific class."
- `z = w·X + b`, then **sigmoid** `σ(z) = 1/(1 + e^−z)`. Threshold usually 0.5: σ ≥ 0.5 → class 1, otherwise class 0.
- **Odds** = `p/(1−p) = e^z`. **Log-odds (logit):** `log[p/(1−p)] = w·X + b`.
- Trained by **Maximum Likelihood Estimation**: maximise `log L = Σ[yi·log p(xi) + (1−yi)·log(1−p(xi))]` (same as minimising log loss / cross-entropy). Gradient: `Σ(yi − p(xi))·xij`.
- Types: **binomial** (2 classes), **multinomial** (3+ unordered, uses **softmax**), **ordinal** (3+ ordered, e.g. Low/Medium/High).
- Assumptions: independent observations, binary target, linear log-odds, no extreme outliers, large sample.
- Metrics: accuracy `(TP+TN)/Total`, precision `TP/(TP+FP)`, recall `TP/(TP+FN)`, F1 `2PR/(P+R)`, AUC-ROC, AUC-PR.

#### Worked example 3 – sigmoid values (calculated)
- z = 0 → σ = 1/(1+1) = **0.5** (on the boundary).
- z = 2 → σ = 1/(1+e^−2) = 1/(1+0.1353) = **0.881** → class 1.
- z = −2 → σ = 1/(1+7.389) = **0.119** → class 0.
- z = 0.5 → σ = **0.622** → class 1.

#### Worked example 4 – one prediction
w = 0.8, b = −2, x = 4 (hours studied). `z = 0.8·4 − 2 = 1.2`. `σ(1.2) = 1/(1+e^−1.2) = 1/(1+0.301) = 0.769` → 76.9% chance of "pass" → predict **Pass**.

#### Python (GfG)
```python
from sklearn.linear_model import LogisticRegression
clf = LogisticRegression(max_iter=10000)
clf.fit(X_train, y_train)
print(clf.score(X_test, y_test))
```
GfG breast-cancer demo accuracy ≈ 96.49%.

### Comparison
| Point | Linear | Logistic |
|---|---|---|
| Output | Continuous value | Probability / class |
| Problem | Regression | Classification |
| Curve | Straight line | S-curve |
| Method | Least squares | Maximum likelihood |
| Loss | MSE | Log loss (cross-entropy) |
| Why not use linear for classes? | Output can go below 0 or above 1 | Sigmoid keeps it in 0–1 |

```mermaid
flowchart LR
  X["Features X"] --> Z["z = w.X + b"]
  Z --> S["Sigmoid"]
  S --> P["Probability"]
  P --> C["Class by threshold 0.5"]
```
Logistic regression is a linear model followed by a sigmoid that turns the score into a probability.

### Common exam traps & quick MCQ facts
- Linear regression → continuous output; logistic regression → classification (name is misleading).
- Sigmoid output lies strictly between 0 and 1; σ(0) = 0.5.
- Default threshold = 0.5.
- Linear: least squares; logistic: maximum likelihood.
- Softmax replaces sigmoid for multi-class.
- R² close to 1 = good fit; range 0–1.
- Lasso = L1, Ridge = L2.
- MSE is sensitive to outliers; MAE less so.
- Gradient descent = iterative parameter update to reduce cost.
- Multicollinearity = inputs strongly correlated.
- Log-odds are **linear** in logistic regression.

### How to answer the previous questions
This topic has no direct past question, but it supports many: "classification vs regression", "loss function", "sigmoid". Answer pattern: define the model, give the equation with symbols, show one numeric example (examples 1 or 3), then the comparison table. For "which algorithm for yes/no prediction" → logistic regression; "for predicting price" → linear regression.

*Source (GfG): ml-linear-regression, understanding-logistic-regression, ml-linear-regression-vs-logistic-regression (search summary) — https://www.geeksforgeeks.org/machine-learning/ml-linear-regression/ , https://www.geeksforgeeks.org/machine-learning/understanding-logistic-regression/. Worked examples 1-4 and the MSE/log-loss row are calculated here (not from GfG).*

## Overfitting & Underfitting (0, 1)

### The idea
A good model is **complex enough to learn real patterns** but **not so complex that it memorises noise**. The goal is **generalisation**: doing well on **new, unseen** data.

GfG: underfitting = model too simple; overfitting = model captures noise and "essentially memorizes training data"; optimal fit = complex enough to find real patterns without learning noise.

**Analogy:** a student who reads only the chapter title (underfit) fails. A student who memorises last year's exact questions word by word (overfit) fails when the questions change. A student who understands concepts (good fit) passes.

### Underfitting
- Model is too simple. Bad on **both training and test** data.
- **High bias, low variance.**
- Causes: too simple model, too much regularisation, weak features, too little training.
- Fixes: more complex model, add features (feature engineering), reduce regularisation, train longer, scale features.
- Example: fitting a straight line to curved data.
- Bias example (GfG): assuming all birds are small fliers, then failing on ostriches.

### Overfitting
- Model learns the training data **too well, including noise**. Great on training data, **poor on test data**.
- **Low bias, high variance.**
- Causes: model too complex, too many features, too little data, no regularisation.
- Fixes: **more data**, simpler model, **regularisation (L1/L2)**, **dropout** (neural nets), **early stopping**, remove noisy data, **cross-validation**, ensembles.
- Example: a very deep decision tree or a high-degree polynomial that passes through every training point.

### "What happens when a machine is highly trained vs slightly trained?" (the exam question)
- **Highly trained (too long / too complex):** it **overfits**. It memorises training data and fails on new data.
- **Slightly trained:** it **underfits**. It has not learned the pattern yet and is poor on both training and test data.
- Best model sits in the middle: **good generalisation**.

### How to detect them (diagnosis table)
| Training accuracy | Test accuracy | Diagnosis |
|---|---|---|
| Low (e.g. 60%) | Low (e.g. 58%) | **Underfitting** |
| Very high (99%) | Much lower (70%) | **Overfitting** |
| High (92%) | High (90%) | Good fit |

(Percent values are illustrative, not from GfG.)

### Comparison
| Point | Underfitting | Overfitting |
|---|---|---|
| Training error | High | Very low |
| Test error | High | High |
| Bias / variance | High / low | Low / high |
| Cause | Too simple | Too complex |
| Fix | Add complexity | Regularise, more data |
| Gap train–test | Small | Large |

### Bias–variance trade-off
Raising complexity lowers bias but raises variance (overfit risk). Simplifying lowers variance but raises bias (underfit risk). Aim for the balance where total error is smallest.

```mermaid
flowchart LR
  A["Too simple: underfit (high bias)"] --> B["Just right: good fit"]
  B --> C["Too complex: overfit (high variance)"]
```
As model complexity grows, bias falls and variance rises. Aim for the balance point.

### Prevention checklist
1. Split data into train / validation / test.
2. Use k-fold cross-validation.
3. Add regularisation (L1 lasso, L2 ridge).
4. Use dropout and early stopping in neural networks.
5. Collect more data or use data augmentation.
6. Prune decision trees; limit depth.

### Common exam traps & quick MCQ facts
- Underfitting = **high bias**; overfitting = **high variance**.
- Overfit: training accuracy high, test accuracy low.
- Underfit: both low.
- Too much training / too complex → overfit. Too little training / too simple → underfit.
- Fix for overfit: more data, regularisation, dropout, early stopping.
- Fix for underfit: more complex model, more features, train longer.
- L1 = Lasso, L2 = Ridge.
- Goal = generalisation.
- Deep decision tree without pruning → overfit.
- Cross-validation helps detect overfitting.

### How to answer the previous questions
- **"What will happen when a machine is highly trained vs slightly trained?":** two parts. Highly trained → **overfitting** (memorises noise; low training error, high test error; low bias/high variance). Slightly trained → **underfitting** (too simple; high error on both; high bias/low variance). Finish with the balance point, the comparison table, and fixes.

*Source (GfG): underfitting-and-overfitting-in-machine-learning — https://www.geeksforgeeks.org/machine-learning/underfitting-and-overfitting-in-machine-learning/ , https://www.geeksforgeeks.org/underfitting-and-overfitting-in-machine-learning/. The diagnosis table, analogy and prevention checklist are not from GfG.*

**Previous Written questions:**
- **In machine learning. What will happen, when a machine is highly trained up a slight trained up?** *[BPDB Assistant Engineer (CSE) 10.05.2024 compact it 395 (ET: BUET)]*
