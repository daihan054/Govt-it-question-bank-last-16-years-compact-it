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

### Key ideas
- AI simulates human thinking by **learning** and **reasoning**.
- It finds patterns in large data and improves with experience and feedback.
- Example: a spam filter reads the email → compares with learned patterns → predicts spam or not → moves it to the right folder.

### How AI works (5 steps)
1. Collect data. 2. Learn patterns with algorithms. 3. Train a model (adjust parameters). 4. Decide on new inputs. 5. Improve with feedback (mainly in reinforcement learning).

### AI, ML, DL – how they relate
- **AI** is the big idea. **Machine learning** is a subset of AI. **Deep learning** is a subset of ML.
- **Generative AI** creates new text, images, audio. **NLP** understands human language.
- Warning for T/F: "Machine learning is a subset of *cloud computing*" is **false**. ML is a subset of AI.

### Types of AI
| By capability | Meaning |
|---|---|
| Narrow (weak) AI | One task only (speech recognition, recommendation). All real AI today. |
| General AI | Human-level ability in many areas. Only theory. |
| Super AI | Better than humans. Hypothetical. |

| By function | Meaning |
|---|---|
| Reactive machines | Only react to the present input, no memory |
| Limited memory | Use past data to decide |
| Theory of mind | Understands human emotions and beliefs (theory) |
| Self-aware | Has consciousness (hypothetical) |

### History of AI (timeline)
| Period | Event |
|---|---|
| 1943 | McCulloch–Pitts artificial neuron |
| 1950 | **Alan Turing** paper "Computing Machinery and Intelligence"; proposed the **Turing Test** |
| 1956 | **John McCarthy** coined "Artificial Intelligence" at the **Dartmouth Conference**. AI became a field |
| 1960s–70s | ELIZA chatbot, first industrial robot; limits led to the first **AI winter** |
| 1980s | **Expert systems**; backpropagation became popular |
| 1990s | Machine learning era (decision trees, SVM, neural nets). **IBM Deep Blue beat chess champion Garry Kasparov** |
| 2000s–2010s | **Deep learning** revolution |
| Recent | **Transformers**, large language models, ChatGPT |

- **Father of AI:** **John McCarthy** (coined the term; also invented **LISP** in 1958).
- **Turing Test:** a machine passes if a human judge cannot tell it from a human in conversation. Intelligence cannot be judged by one test alone, so "intelligence can only be measured by an intelligence test" is a weak claim (the T/F question says intelligence is linked to other fields, which is true).
- **Enigma (not from GfG):** **Alan Turing** is the person credited for breaking the German Enigma codes in World War II. His ideas are seen as a base of modern computing and AI.
- **Deep Blue:** an IBM chess-playing computer. Search + evaluation, not learning. (Deep Blue fact is from the GfG search summary.)

### Knowledge and its computer representation (Bangla question "Knowledge কী?")
- **Knowledge** = facts, rules and experience about a subject that lets an agent decide.
- Flow to put human knowledge into a computer: Human expert → **knowledge acquisition** → choose a representation (rules, semantic network, frames, logic) → store in **knowledge base** → **inference engine** reasons on it → answer to user.
- More on representation types is in the "Knowledge Representation" topic.

### Programming languages for AI
| Language | Why used |
|---|---|
| **Python** | Simple, huge libraries (NumPy, scikit-learn, TensorFlow). Most used today |
| **Prolog** | Logic programming. Pattern matching, tree structures, automatic **backtracking**. Expert systems, medical projects |
| **LISP** | Invented 1958 by John McCarthy. Symbolic processing, quick prototyping, garbage collection |
| **R** | Statistics and data analysis |
| **Java** | Search algorithms, neural networks, easy debugging, large projects |
- MCQ trap: if **Prolog** is in the options with C, Java, J2EE, the classic answer is **Prolog**. If Python is present with them, Python is the most used today.

### Advantages, applications, challenges
- Good: automates repeated work, faster decisions, personalised service, works 24/7.
- Uses: healthcare, retail, chatbots, manufacturing, finance (fraud detection).
- Challenges: data privacy, **bias** from bad data, lack of transparency, job loss, ethics.

```mermaid
flowchart TD
  AI["Artificial Intelligence"] --> ML["Machine Learning"]
  ML --> DL["Deep Learning"]
  DL --> GEN["Generative AI / LLM"]
  AI --> ES["Expert Systems"]
  AI --> NLP["NLP, Vision, Robotics"]
```
Each inner box is a smaller part of the box that contains it.

*Source (GfG): artificial-intelligence-an-introduction, evolution-of-ai, top-programming-languages-for-artificial-intelligence — https://www.geeksforgeeks.org/artificial-intelligence-an-introduction/. Turing–Enigma point is not from GfG.*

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
Machine learning (ML) is a part of AI. The system learns from data and makes decisions with little human help. The three main ways of learning are supervised, unsupervised and reinforcement learning.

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

### Unsupervised learning
- The data has **no labels**. The model finds hidden structure by itself. No teacher.
- Three types:
  - **Clustering:** group similar items (K-Means, DBSCAN, Hierarchical).
  - **Association rule learning:** find items that go together (Apriori, FP-Growth).
  - **Dimensionality reduction:** keep fewer features but the same information (PCA, ICA).
- Examples: customer segmentation, anomaly detection, market basket analysis.
- Drawback: results are hard to check because there is no "right answer".
- **Exam trick:** "class labels of the training set are unknown" → **clustering** (unsupervised).

### Reinforcement learning (RL)
- An **agent** acts in an **environment**. It gets a **reward** for good actions and a **penalty** for bad ones. It learns by **trial and error** to collect the maximum total reward.
- Main goal of RL: **learn the best actions by trial and error** to maximise long-term reward.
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

- Working loop: observe state → choose action by policy → environment gives new state and reward → agent updates its knowledge → repeat. It must balance **exploration** (try new things) and **exploitation** (use what is known).
- The problem is modelled as a **Markov Decision Process (MDP)**.
- **Q-learning update:** `Q(s,a) = Q(s,a) + α [ r + γ · max Q(s',a') − Q(s,a) ]` where α = learning rate and γ = discount factor.
- Algorithms: Q-learning, SARSA, Deep Q-Network (DQN).
- Types of reinforcement: **positive** (add a reward) and **negative** (remove something unpleasant).
- Uses: games (chess, Go, AlphaGo), robots, self-driving cars, traffic-signal control.
- Weak points: needs lots of computing, reward design is hard, hard to debug.

### Full comparison

| Point | Supervised | Unsupervised | Reinforcement |
|---|---|---|---|
| Data | Labelled | Unlabelled | No fixed data; experience from environment |
| Feedback | Correct answer | None | Reward / penalty |
| Problem | Classification, regression | Clustering, association | Sequential decisions |
| Goal | Predict accurately | Find hidden patterns | Maximise total reward |
| Algorithms | SVM, Decision Tree, NN | K-Means, PCA | Q-learning, SARSA |
| Example | Spam filter | Customer groups | Robot, game AI |

### Two more learning types (good for "other" questions)
- **Semi-supervised:** small labelled data + large unlabelled data. Used when labelling is costly.
- **Self-supervised:** the model makes its own labels from raw data (BERT, GPT pre-training).

### Federated learning (from the RL / DL / FL question)
- Model is trained **on each user's device**. Only the model updates go to a central server. Raw data never leaves the device.
- Steps: (1) devices download the model, (2) train locally, (3) send encrypted updates, (4) server **aggregates** them into a better model.
- Good: privacy, less data transfer, uses diverse data. Bad: network delay, different devices, uneven data quality.
- Types: horizontal (same features, different samples) and vertical (same samples, different features). Example: Google keyboard (Gboard).
- **How the three differ (RL vs DL vs FL):** RL learns from rewards with no fixed dataset. DL learns with many-layer neural networks and backpropagation on a large central dataset. FL trains across many devices without moving the data.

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

*Source (GfG): supervised-vs-reinforcement-vs-unsupervised, what-is-reinforcement-learning, types-of-machine-learning, collaborative-learning-federated-learning — https://www.geeksforgeeks.org/machine-learning/supervised-vs-reinforcement-vs-unsupervised/*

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
- Supervised. Predicts a **continuous number** by fitting the **best straight line**.
- Line: `y = mx + b` (slope m, intercept b). Simple: `h(x) = β0 + β1x`. Multiple: `h = β0 + β1x1 + … + βkxk`.
- **Cost function (MSE):** `J = (1/n) Σ (ŷi − yi)²`. **Gradient descent** changes slope and intercept to reduce J.
- **Assumptions:** linear relation, independent errors, constant error variance (homoscedasticity), normal errors, no multicollinearity, no autocorrelation.
- **Metrics:** MSE, MAE, RMSE, R² (share of variance explained, 0–1), adjusted R².
- **Regularisation:** **Lasso (L1)**, **Ridge (L2)**, **Elastic Net** (both).
- Uses: house price, sales forecast, stock trends, crop yield.
- Good: simple, fast, easy to read. Bad: only linear patterns, hurt by outliers and multicollinearity.

### Logistic regression
- Supervised **classification** (despite the name). Outputs a **probability 0–1**.
- `z = w·X + b`, then **sigmoid** `σ(z) = 1/(1 + e^−z)`. Threshold usually 0.5.
- **Log-odds:** `log[p/(1−p)] = w·X + b`.
- Trained by **Maximum Likelihood** (equal to minimising log loss / cross-entropy).
- Types: **binomial** (2 classes), **multinomial** (3+ unordered, uses softmax), **ordinal** (3+ ordered).
- Metrics: accuracy, precision, recall, F1, AUC-ROC.

| Point | Linear | Logistic |
|---|---|---|
| Output | Continuous value | Probability / class |
| Problem | Regression | Classification |
| Curve | Straight line | S-curve |
| Method | Least squares | Maximum likelihood |
| Why not use linear for classes? | Output can go below 0 or above 1 | Sigmoid keeps it in 0–1 |

```mermaid
flowchart LR
  X["Features X"] --> Z["z = w.X + b"]
  Z --> S["Sigmoid"]
  S --> P["Probability"]
  P --> C["Class by threshold 0.5"]
```
Logistic regression is a linear model followed by a sigmoid that turns the score into a probability.

*Source (GfG): ml-linear-regression, understanding-logistic-regression, ml-linear-regression-vs-logistic-regression (search summary) — https://www.geeksforgeeks.org/machine-learning/ml-linear-regression/*

## Overfitting & Underfitting (0, 1)

### The idea
A good model is **complex enough to learn real patterns** but **not so complex that it memorises noise**.

### Underfitting
- Model is too simple. Bad on **both training and test** data.
- **High bias, low variance.**
- Causes: too simple model, too much regularisation, weak features, too little training.
- Fixes: more complex model, add features, reduce regularisation, train longer, scale features.

### Overfitting
- Model learns the training data **too well, including noise**. Great on training data, **poor on test data**.
- **Low bias, high variance.**
- Causes: model too complex, too many features, too little data, no regularisation.
- Fixes: **more data**, simpler model, **regularisation (L1/L2)**, **dropout** (neural nets), **early stopping**, remove noisy data, **cross-validation**, ensembles.

### "What happens when a machine is highly trained vs slightly trained?" (the exam question)
- **Highly trained (too long / too complex):** it **overfits**. It memorises training data and fails on new data.
- **Slightly trained:** it **underfits**. It has not learned the pattern yet and is poor on both training and test data.
- Best model sits in the middle: **good generalisation**.

| Point | Underfitting | Overfitting |
|---|---|---|
| Training error | High | Very low |
| Test error | High | High |
| Bias / variance | High / low | Low / high |
| Cause | Too simple | Too complex |
| Fix | Add complexity | Regularise, more data |

```mermaid
flowchart LR
  A["Too simple: underfit (high bias)"] --> B["Just right: good fit"]
  B --> C["Too complex: overfit (high variance)"]
```
As model complexity grows, bias falls and variance rises. Aim for the balance point.

*Source (GfG): underfitting-and-overfitting-in-machine-learning — https://www.geeksforgeeks.org/machine-learning/underfitting-and-overfitting-in-machine-learning/*

**Previous Written questions:**
- **In machine learning. What will happen, when a machine is highly trained up a slight trained up?** *[BPDB Assistant Engineer (CSE) 10.05.2024 compact it 395 (ET: BUET)]*
