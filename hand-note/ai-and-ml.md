# AI & Machine Learning — Hand Note

Source: `all-previous-year-answer/written-answers/ai-and-ml.md` and `all-previous-year-answer/mcq-answers/ai-and-ml.md`. Counts are written as **(MCQ count, Written count)**.

# TOPIC which has previous year questions

1. [Supervised, Unsupervised & Reinforcement Learning (2, 10)](#supervised-unsupervised--reinforcement-learning-2-10)
2. [Neural Networks & Deep Learning (ANN, Activation, CNN, RNN, LSTM) (2, 9)](#neural-networks--deep-learning-ann-activation-cnn-rnn-lstm-2-9)
3. [AI Basics, History & Programming Languages (3, 7)](#ai-basics-history--programming-languages-3-7)
4. [Model Evaluation, Validation & Hyperparameters (2, 5)](#model-evaluation-validation--hyperparameters-2-5)
5. [Generative AI, GPT & Large Language Models (2, 4)](#generative-ai-gpt--large-language-models-2-4)
6. [Machine Learning Basics & Applications (2, 3)](#machine-learning-basics--applications-2-3)
7. [AI Search & Game Playing (Informed, Hill Climbing, Alpha-Beta) (1, 2)](#ai-search--game-playing-informed-hill-climbing-alpha-beta-1-2)
8. [Intelligent Agents & PEAS (0, 2)](#intelligent-agents--peas-0-2)
9. [Decision Tree (0, 2)](#decision-tree-0-2)
10. [Association Rule Learning (Market Basket, Apriori) (1, 1)](#association-rule-learning-market-basket-apriori-1-1)
11. [K-Nearest Neighbors (KNN) (1, 0)](#k-nearest-neighbors-knn-1-0)
12. [Genetic Algorithm (1, 0)](#genetic-algorithm-1-0)
13. [Dimensionality Reduction (PCA) (1, 0)](#dimensionality-reduction-pca-1-0)
14. [Overfitting & Underfitting (0, 1)](#overfitting--underfitting-0-1)
15. [Clustering (K-Means & Hierarchical) (0, 1)](#clustering-k-means--hierarchical-0-1)
16. [Ensemble Learning (Bagging, Boosting, Weak vs Strong Learner) (0, 1)](#ensemble-learning-bagging-boosting-weak-vs-strong-learner-0-1)

# TOPIC which may come in future exam

1. [Linear & Logistic Regression](#linear--logistic-regression-0-0)
2. [Expert Systems & Rule-Based Systems](#expert-systems--rule-based-systems-0-0)
3. [Natural Language Processing (NLP)](#natural-language-processing-nlp-0-0)
4. [Gradient Descent & Backpropagation](#gradient-descent--backpropagation-0-0)
5. [Bias–Variance Trade-off](#biasvariance-trade-off-0-0)
6. [Support Vector Machine (SVM)](#support-vector-machine-svm-0-0)
7. [Naive Bayes Classifier](#naive-bayes-classifier-0-0)
8. [Explainable AI (XAI) & the Black-Box Problem](#explainable-ai-xai--the-black-box-problem-0-0)
9. [Knowledge Representation & Logic in AI](#knowledge-representation--logic-in-ai-0-0)
10. [Computer Vision & CNN](#computer-vision--cnn-0-0)
11. [Feature Engineering & Data Preprocessing](#feature-engineering--data-preprocessing-0-0)
12. [AI Ethics, Bias & Fairness](#ai-ethics-bias--fairness-0-0)

---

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

![Types of machine learning: supervised learning splits into classification and regression, unsupervised learning splits into clustering, dimension reduction and association rule learning, and reinforcement learning stands on its own](images/ml-types-gfg.webp)

*The three families, and **the thing that separates them is what the data looks like**. **Supervised** learning gets **labelled data** — every example comes with its right answer — and splits by what it predicts: **classification** for a category (spam / not spam) and **regression** for a number (tomorrow's price). **Unsupervised** learning gets **no labels at all** and must find structure by itself: **clustering** (group similar customers), **dimension reduction** (PCA — fewer features, same information) and **association rule learning** (people who buy bread also buy butter). **Reinforcement** learning has neither — an **agent learns by trial and error from rewards and penalties**, which is how game-playing and robotics work. Two exam traps live here: **clustering is unsupervised but classification is supervised** (both sort things into groups, but only one is told the groups in advance), and **semi-supervised** learning is the fourth case, with a few labels and a lot of unlabelled data. (Diagram: GeeksforGeeks, "Types of Machine Learning".)*
ML has three main branches. The branch depends on what feedback the learner gets: answers, nothing, or rewards.

![Reinforcement learning in ML: raw data feeds an environment, the agent and environment form a closed loop in which the agent acts and the environment returns a new state, and the output is the learned grouping](images/reinforcement-learning-gfg.webp)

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

## Neural Networks & Deep Learning (ANN, Activation, CNN, RNN, LSTM) (2, 9)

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

![A perceptron: inputs x1, x2 up to xn each multiplied by a weight w1, w2, wn, summed at a weighted-sum node, passed through an activation function, and emitted as the output y-hat](images/perceptron-struct-gfg.webp)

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

![A fully connected neural network: an input layer of three nodes, two hidden layers of four nodes each, and a single output node, with every node joined to every node in the next layer](images/neural-network-gfg.webp)

![A worked backpropagation example: inputs x1 = 0.35 and x2 = 0.7 with weights 0.2, 0.2, 0.3, 0.3 feed hidden nodes h1 and h2 producing 0.5522 and 0.5781, which feed the output node through weights 0.3 and 0.9 to give 0.665](images/backprop-gfg.webp)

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

| Element of the test | Detail |
|---|---|
| **Who is in it** | a **human judge (interrogator)**, a **hidden human** and a **hidden machine** |
| **How they communicate** | **text only** — so appearance and voice cannot give the machine away |
| **The judge's task** | after conversing with both, decide **which one is the machine** |
| **The machine passes if** | the judge **cannot reliably tell** — the machine is then called intelligent |
| **Proposed by** | **Alan Turing, 1950**, in *"Computing Machinery and Intelligence"*; he called it the **Imitation Game** |

**What the test actually claims, and its famous criticism.** Turing's move was to replace the
unanswerable question "can a machine think?" with a **behavioural** one: can it *act*
indistinguishably from a thinker? That is also the objection — **Searle's Chinese Room**
argument says a system could manipulate symbols convincingly while **understanding nothing**,
so passing the test shows **imitation, not comprehension**. The related names to recognise:
**John McCarthy** coined the term **"Artificial Intelligence"** at the **Dartmouth
Conference of 1956**, which is treated as the birth of the field, and **CAPTCHA** is
literally a **reverse Turing test** — a machine judging whether the user is human.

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

![An expert system in three stages: user input of fever, cough and fatigue; the expert system's reasoning, IF patient has fever AND cough THEN possible flu; and the system output, possibly flu, take medicines](images/expert-system-gfg.webp)

*An expert system doing its job on a medical example, which shows exactly what the knowledge base contains. The **user input** is the facts; the middle box is **one rule from the knowledge base** in the standard **IF-THEN** form; the **output** is the conclusion plus a recommendation. Getting those rules in there is the hard part, and it has a name: **knowledge acquisition**, done by a **knowledge engineer** who interviews the human expert and encodes what they know — this is the famous **knowledge-acquisition bottleneck**, the main reason expert systems are expensive to build. The knowledge can be represented as **production rules** (as here), **frames**, **semantic networks** or **predicate logic**. The **inference engine** then applies the rules, either **forward-chaining** (start from the facts and see what follows — data-driven) or **backward-chaining** (start from a hypothesis and look for supporting facts — goal-driven). Classic systems: **MYCIN** (blood infections), **DENDRAL** (chemistry), **XCON** (computer configuration). The headline difference from machine learning: an expert system's knowledge is **hand-written by humans and fully explainable**, while an ML model **learns its own rules from data** and usually cannot explain them. (Diagram: GeeksforGeeks, "Expert Systems".)*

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

![Nested circles: Artificial Intelligence contains Machine Learning, which contains Deep Learning, with a Data Science circle overlapping all three](images/ai-ml-dl-gfg.webp)

*The nesting is the single most asked fact in this chapter: **AI ⊃ ML ⊃ DL**. **Artificial Intelligence** is the broadest — any technique that makes a machine behave intelligently, **including things with no learning at all**, such as rule-based expert systems, search algorithms and classical robotics. **Machine Learning** is the subset that **learns patterns from data instead of being explicitly programmed**. **Deep Learning** is the subset of ML that uses **multi-layer neural networks**, and its advantage is **automatic feature extraction** — traditional ML needs a human to decide which features matter, deep learning works them out itself, which is why it needs far more data and GPU power. **Data Science** is drawn overlapping rather than inside, because it is a different thing: a discipline about **extracting insight from data** using statistics, visualisation and ML together. Where to put the modern terms: **generative AI and LLMs sit inside deep learning**, as very large transformer networks. (Diagram: GeeksforGeeks, "Introduction to Deep Learning".)*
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

## Model Evaluation, Validation & Hyperparameters (2, 5)

### Why we evaluate a model
A model that scores 100% on the data it learned from may still fail on new data — like a student who memorised last year's answers but cannot solve a new question. **Model evaluation** measures how well the model will work on **unseen** data (its **generalisation**). We need: (1) a fair way to split data, (2) metrics, (3) a way to tune settings without cheating.

**Analogy — exam preparation:**
- **Training set** = textbook exercises you practise on.
- **Validation set** = mock tests you use to decide your study method (more revision? different book?).
- **Test set** = the real final exam, taken **once**.

### Train, validation and test sets
| Point | Training set | Validation set | Test set |
|---|---|---|---|
| Purpose | Learn patterns, fit weights | Tune hyperparameters, choose model | Final unbiased score |
| Weights updated? | Yes, many times | No | No |
| Used | Every epoch | Many times while experimenting | **Once** at the very end |
| Size | Largest (60–70%) | 15–20% | 15–20% |
| Risk if misused | Overfitting | Validation overfitting (leakage) | Fake high score |

**Role of the validation set:** it guides model choice and hyperparameter tuning (learning rate, tree depth), enables **early stopping** (stop training when validation error starts rising), and warns about overfitting, **without touching the test data**. A common split is 80/10/10 or 70/15/15.

**Test vs validation difference:** validation is used *during development* to make decisions. Test is used *after all decisions* only to report performance. If you tune on the test set, the reported score becomes optimistic (biased) — this is called **data leakage**.

#### Worked example — splitting 10,000 rows (70/15/15)
Training = 7,000 rows; validation = 1,500; test = 1,500. Train 5 different tree depths on the 7,000 → pick the depth with the best validation accuracy → retrain (optionally on train + validation) → report accuracy on the 1,500 test rows once.

### Model parameters vs hyperparameters
| Point | Parameters | Hyperparameters |
|---|---|---|
| Set by | Learned from data | Set by human **before** training |
| Examples | Weights, bias, slope, intercept, split thresholds | Learning rate, epochs, batch size, number of layers/neurons, `k` in KNN/K-Means, tree max depth, C and kernel in SVM |
| Found by | Optimisation (gradient descent) | Tuning: **Grid search**, Random search, Bayesian |
| Saved in model? | Yes — they *are* the model | No — they control how the model is built |

- MCQ: "hyperparameter" = a value set before training that controls how the model is built/learned (the given answer: parameters that define the structure of the model). It is **not** learned by the model.

#### Hyperparameter tuning methods (GfG)
| Method | How | Pro / Con |
|---|---|---|
| **Grid search** | Try **every** combination from a fixed list | Exhaustive, simple; very slow for many values |
| **Random search** | Try **random** combinations from ranges | Faster, often finds good values in fewer tries; may miss the exact best |
| Bayesian optimisation | Uses past results to choose the next try (not from GfG detail) | Efficient; more complex |

Worked example: learning rate ∈ {0.1, 0.01, 0.001} and depth ∈ {3, 5, 7, 9} → grid search trains **3 × 4 = 12** models (×5 if using 5-fold CV = 60 fits). Random search might try only 6 random pairs.

### Cross-validation
- GfG: a method to check how well a model performs on **unseen data** while reducing overfitting — split data into parts, train on some, test on others, repeat and **average**.
- **Holdout:** one split (70/30, 80/20, 75/25). Fast but can be unlucky.
- **K-fold:** `k` equal folds. Train on k−1, test on 1, repeat k times. Usually k = 5 or 10 (GfG recommends 10).
- **Stratified k-fold:** each fold keeps the same class ratio (for imbalanced data).
- **LOOCV (leave-one-out):** k = number of samples. Low bias, high variance, very slow.
- **Repeated k-fold:** run k-fold several times with different shuffles; average again for more stable results.

5-fold example with 25 rows (GfG):

| Iteration | Training rows | Testing rows |
|---|---|---|
| 1 | 5–24 | 0–4 |
| 2 | 0–4, 10–24 | 5–9 |
| 3 | 0–9, 15–24 | 10–14 |
| 4 | 0–14, 20–24 | 15–19 |
| 5 | 0–19 | 20–24 |

Worked average: fold accuracies 0.90, 0.92, 0.88, 0.94, 0.91 → mean = 4.55/5 = **0.91**.

| Feature | K-fold | Holdout |
|---|---|---|
| Splits | k folds, each tested once | One split |
| Training runs | k | 1 |
| Bias | Lower | Higher if split is unlucky |
| Speed | Slower | Faster |
| Best for | Small–medium data | Very large data |

- Good: reliable estimate, uses all data for both training and testing, reduces overfitting risk. Bad: slow. Too few folds → high bias, too many → high variance.

#### Code (GfG, scikit-learn)

```python
from sklearn.model_selection import cross_val_score, KFold
from sklearn.svm import SVC
from sklearn.datasets import load_iris

X, y = load_iris(return_X_y=True)
kf = KFold(n_splits=5, shuffle=True, random_state=42)
scores = cross_val_score(SVC(kernel='linear'), X, y, cv=kf)
print(scores.mean())     # about 0.973 (97.33%)
```
`KFold(n_splits=5)` makes 5 folds; `cross_val_score` trains and tests 5 times; `.mean()` averages the 5 accuracies.

- **How to validate and check reliability of a model:**
  1. Keep a **hold-out test set** never used in training.
  2. Use **k-fold cross-validation**; a **low standard deviation** across folds = stable model.
  3. Use proper metrics (confusion matrix, precision, recall, F1, ROC-AUC; MSE/RMSE for regression).
  4. Compare **train vs validation/test scores** — big gap = overfitting; both low = underfitting.
  5. Tune with the validation set; check on new real-world data and monitor after deployment.

### Confusion matrix (binary)
GfG: "a simple table used to measure how well a classification model is performing." Rows = actual, columns = predicted.

| | Predicted Positive | Predicted Negative |
|---|---|---|
| **Actual Positive** | TP | FN (Type II error) |
| **Actual Negative** | FP (Type I error) | TN |

| Metric | Formula | Meaning |
|---|---|---|
| Accuracy | (TP+TN)/(TP+TN+FP+FN) | Overall correct |
| Precision | TP/(TP+FP) | Of predicted positives, how many are right |
| Recall (Sensitivity, TPR) | TP/(TP+FN) | Of real positives, how many found |
| Specificity (TNR) | TN/(TN+FP) | Real negatives found |
| F1 score | 2·P·R/(P+R) | Harmonic mean of precision and recall |
| Type I error rate (FPR) | FP/(FP+TN) | Healthy person called sick |
| Type II error rate (FNR) | FN/(TP+FN) | Sick person missed |

- Use **recall** when missing a positive is costly (cancer test). Use **precision** when a false alarm is costly (spam).
- Accuracy misleads on **imbalanced** data: if 99% of transactions are genuine, a model that always says "genuine" gets 99% accuracy but catches **zero** fraud (recall = 0).

**Worked example 1 (from the question):** TP=560, TN=330, FP=60, FN=50, total = 1000.
- Accuracy = 890/1000 = **0.89**
- Precision = 560/620 = **0.9032**
- Recall = 560/610 = **0.9180**
- Specificity = 330/390 = **0.8462**
- F1 = 2×0.9032×0.9180 / (0.9032+0.9180) ≈ **0.9105**
- Error rate = 1 − 0.89 = **0.11**

**Worked example 2 (GfG dog images):** 10 images, TP=5, FN=1, FP=1, TN=3.
- Accuracy = 8/10 = 0.80; Precision = 5/6 = 0.833; Recall = 5/6 = 0.833; F1 = 0.833.

**Worked example 3 (multi-class, GfG):**

| | Pred Cat | Pred Dog | Pred Horse |
|---|---|---|---|
| Actual Cat | 8 | 1 | 1 |
| Actual Dog | 2 | 10 | 0 |
| Actual Horse | 0 | 2 | 8 |

Diagonal = correct = 26 of 30 → accuracy = **0.867**. Precision(Dog) = 10/(1+10+2) = 10/13 = **0.769** (column). Recall(Dog) = 10/12 = **0.833** (row). Off-diagonal cells are mistakes.

### Regression metrics (not from GfG fetch)
| Metric | Formula | Note |
|---|---|---|
| MAE | (1/n) Σ abs(y − ŷ) | Average absolute error |
| MSE | (1/n) Σ (y − ŷ)² | Punishes big errors |
| RMSE | √MSE | Same unit as y |
| R² | 1 − SS_res/SS_tot | 1 = perfect fit |

Example: actual (3, 5), predicted (2, 7) → errors 1, −2 → MAE = 1.5, MSE = (1+4)/2 = 2.5, RMSE ≈ 1.58.

### ROC curve and AUC (not from GfG fetch)
ROC plots **TPR (recall)** vs **FPR** for every threshold. **AUC** = area under it: 1.0 perfect, 0.5 = random guessing.

### Loss / objective function for binary classification
- Model: `p = σ(w1·f1 + w2·f2 + w3·f3 + b)` (logistic regression, sigmoid), where σ(z) = 1/(1+e^−z), and p = P(y=1).
- **Step 1 — likelihood of one sample:** P(yi) = pi^yi · (1−pi)^(1−yi).
- **Step 2 — objective:** maximise the likelihood of all n samples: Π pi^yi (1−pi)^(1−yi).
- **Step 3 — take log and negate** (easier to minimise). Same as minimising the **binary cross-entropy (log loss):**
  `L = −(1/n) Σ [ yi·ln(pi) + (1−yi)·ln(1−pi) ]`
- **Step 4 — minimise** with **gradient descent**. Gradient: `∂L/∂wj = (1/n) Σ (pi − yi)·xij`, update `wj = wj − α·∂L/∂wj`. Add L1/L2 regularisation (`+ λΣwj²`) if needed.
- Numeric check: true y = 1, predicted p = 0.9 → loss = −ln(0.9) = **0.105** (small). If p = 0.1 → −ln(0.1) = **2.303** (large penalty for a confident wrong answer).

| Split | Typical share | What it is for | How often the model sees it |
|---|---|---|---|
| **Training set** | ~60-70% | the model **learns its weights** from this | constantly |
| **Validation set** | ~15-20% | **tuning hyperparameters** and choosing between models | repeatedly, but never trained on |
| **Test set** | ~15-20% | the **final, honest estimate** of performance | **exactly once, at the very end** |

**Why three and not two.** If you tune your settings against the test set, you have
effectively **leaked information from it into the model** and its score is no longer an
honest estimate of unseen performance. The validation set absorbs that tuning so the test
set stays genuinely untouched.

**Parameters vs hyperparameters** is the matching definition question: **parameters are
learned by the model** (the weights and biases), while **hyperparameters are set by you
before training** (learning rate, number of layers, K in KNN, C in SVM, tree depth, number
of epochs). They are chosen by **grid search**, **random search** or **Bayesian
optimisation**.

**k-fold cross-validation** is the better alternative when data is scarce: split the data
into **k folds**, train on **k-1** of them and validate on the remaining one, repeat **k
times** so every fold serves as validation once, then **average the k scores**. It uses all
the data and gives a far more stable estimate; **k = 5 or 10** is standard, and **stratified**
k-fold keeps the class proportions in each fold, which matters on imbalanced data.
Train to learn, validate to tune, test once to report the final score.

### Common exam traps & quick MCQ facts
- Cross-validation = estimate performance on **unseen data** by rotating train/test splits.
- Most common k in k-fold = **10** (or 5). LOOCV: k = n.
- Stratified k-fold keeps the **class ratio** — use for imbalanced data.
- Hyperparameters are set **before** training; parameters are **learned**.
- Learning rate, k in KNN, number of trees, depth = hyperparameters; weights/bias = parameters.
- Grid search = all combinations; random search = random samples (faster).
- FP = **Type I** error; FN = **Type II** error.
- Recall = sensitivity = TPR; specificity = TNR.
- F1 = **harmonic** mean of precision and recall.
- Test set is used **once**, at the end.
- Validation set enables **early stopping**.
- Log loss / binary cross-entropy is the loss for logistic regression.
- AUC 0.5 = random classifier.

### How to answer the previous questions
- **"What does cross-validation mean?"** (MCQ): evaluating a model on unseen data by repeatedly splitting into train/test folds and averaging.
- **"What is a hyperparameter?"** (MCQ): a setting fixed **before** training that defines the model's structure/learning (learning rate, k, depth).
- **"Role of validation set"**: tune hyperparameters, select model, early stopping, detect overfitting without touching test data.
- **"Given following values" (TP/TN/FP/FN numerical)**: write the confusion matrix, then each formula and the numbers, as in worked example 1.
- **"How to validate and check reliability?"**: the 5-point list + k-fold explanation + metrics.
- **"Derive objective and loss for binary classification with f1, f2, f3"**: steps 1–4 (sigmoid model → likelihood → log loss → gradient descent).
- **"Test set vs validation set"**: the 3-column table rows for validation and test + leakage point.

*Source (GfG): training-vs-testing-vs-validation-sets, difference-between-model-parameters-vs-hyperparameters, cross-validation-machine-learning, confusion-matrix-machine-learning, understanding-logistic-regression, comparing-randomized-search-and-grid-search — https://www.geeksforgeeks.org/machine-learning/cross-validation-machine-learning/, https://www.geeksforgeeks.org/machine-learning/confusion-matrix-machine-learning/, https://www.geeksforgeeks.org/machine-learning/comparing-randomized-search-and-grid-search-for-hyperparameter-estimation-in-scikit-learn/. Exam analogy, regression metrics, ROC/AUC, log-loss numeric check, Bayesian detail and fold-average example are (not from GfG).*

**Previous MCQ questions:**
- **What does cross-validation mean in AI?** *[Combined Bank Officer (IT) 04.10.2024 compact it 14 (ET: BIBM)]*
- **What does the term 'hyperparameter' refer in AI?** *[Combined Bank Officer (IT) 04.10.2024 compact it 14 (ET: BIBM)]*

**Previous Written questions:**
- **Write down the Role of Validation set in ML.** *[National Legal Aid Services Organization Assistant Maintenance Engineer 18.10.2025 compact it 1448 (ET: N/A)]*
- **(b) Given following values:** *[BPSC (Ministry of Power, Energy & Mineral Resources) Assistant Director (ICT) (CS/CSE) 29.05.2025 compact it 1353 (ET: N/A)]*
- **b) How can we validate and check reliability of a machine learning model?** *[BPSC (Ministry of Food) Network/Website Manager (ICT) 21.05.2025 compact it 1345 (ET: N/A)]*
- **You are a designing a machine learning model for a binary classification problem. The model has three features: f1, f2, f3. Derive the objective and loss function for this problem.** *[BDCCL Assistant Manager (Cloud) 14.10.2022 compact it 746 (ET: N/A)]*
- **Write down the difference between test set and validation set.** *[Microcredit Regulatory Authority Assistant Maintenance Engineer 2020 compact it 1033 (ET: BUET)]*

## Generative AI, GPT & Large Language Models (2, 4)

### Generative AI
- **GfG definition:** "Generative AI is a type of artificial intelligence designed to create new content such as text, images, music or even code by learning patterns from existing data."
- Generative AI creates **new content** (text, images, music, code, video). **Discriminative** AI only classifies or predicts (e.g. "is this email spam?").
- **Analogy:** a discriminative model is an art **critic** who says "this is a Van Gogh / not a Van Gogh". A generative model is an art **student** who has studied thousands of paintings and can paint a new picture in that style.

| Point | Discriminative AI | Generative AI |
|---|---|---|
| Question it answers | "Which class is this?" | "Make something new like this" |
| Learns | Boundary between classes, P(y given x) | How data itself looks, P(x) or P(x, y) |
| Output | Label / number | Text, image, audio, code |
| Examples | Logistic regression, SVM, spam filter | GPT, DALL·E, Stable Diffusion, GAN |

#### How Generative AI works (GfG)
1. Train a deep network on a **massive dataset** (billions of parameters).
2. The model learns the **patterns** (grammar, styles, shapes).
3. The user gives a **prompt**.
4. The model **generates** content that fits the prompt:
   - **Text:** LLM predicts the next token again and again.
   - **Images:** diffusion model starts from random **noise** and removes it step by step (DALL·E, Stable Diffusion).
   - **Speech:** text-to-speech models acoustic features.
   - **Video:** multimodal models like **Sora** generate clips from text.

#### Model types
- **Transformers / autoregressive** (GPT): predict the next token using **self-attention**.
- **Diffusion models:** start from noise and remove it step by step to make an image. Also used for inpainting and style transfer.
- **VAE (Variational Autoencoder):** encode data to a compressed hidden (latent) space, then decode — controllable generation.
- **GAN (Generative Adversarial Network):** **generator** makes fakes, **discriminator** judges real vs fake; they compete. Sharp images, unstable training.
- **Encoder–decoder:** translation, summary, image captions (T5, BART).

#### Adapting and improving a model (GfG)
- **Fine-tuning:** further training on domain data — **LoRA, QLoRA, PEFT** (cheap, train only small extra parts).
- **RLHF** (Reinforcement Learning from Human Feedback): humans rank answers; the model learns to prefer good ones.
- **Distillation:** a small "student" model learns from a big "teacher".
- **RAG (Retrieval-Augmented Generation):** first fetch relevant documents at query time, then answer using them. This reduces **hallucination** (made-up facts) and keeps answers up to date.
- **Agents:** semi-autonomous components that reason, plan and run chains of tasks (using tools).

#### Evaluation (GfG)
Factual accuracy (RAG reduces hallucination), quality metrics (**BLEU, ROUGE** for text; **FID, IS** for images), efficiency, bias/fairness (BBQ, StereoSet), user experience.

#### Applications (GfG)
| Domain | Uses |
|---|---|
| Text | Chatbots, content writing, code (GitHub Copilot), summarisation |
| Images | Digital art, product/fashion design, medical imaging |
| Audio | Voice assistants, dubbing, music, voice cloning |
| Video | Animation, special effects, games, simulations |
| Business | Customer support agents, knowledge search, drug discovery, forecasting |

- Good: speeds up work and research, personal content, makes creative tools easy for non-experts, economic growth.
- Bad: output depends on training-data quality (wrong or biased output), limited control, costly compute, deepfakes, misinformation, privacy and copyright problems.
- GfG: it **augments** humans rather than replacing them.

### Large Language Model (LLM)
- **LLM = Large Language Model.** A huge deep-learning model (billions of parameters) trained on lots of text. Core job (GfG): "an LLM predicts the **next token** based on the tokens that came before it."
- "Large" = huge training text **and** huge number of parameters.
- Work in 5 steps (GfG):
  1. **Tokenisation** — "Machine learning is useful" → ["Machine", " learning", " is", " useful"].
  2. **Embeddings** — each token becomes a vector of numbers carrying its meaning.
  3. **Transformer blocks** — self-attention + feed-forward layers, stacked many times.
  4. **Self-attention** — finds which tokens matter to each other (in "The animal crossed the road because it was tired", "it" points to "animal").
  5. **Next-token prediction** — pick the next token, append it, repeat until the reply is complete.
- LLM ⊂ Generative AI. LLM = text-focused (modern ones are often multimodal).
- Examples: GPT (OpenAI), Gemini (Google), Claude (Anthropic), Llama (Meta, open-weight), Mistral, DeepSeek, Qwen (Alibaba). Version numbers change fast — check the latest (as of 2026, verify).
- Skills: **zero-shot** (do a task with no examples) and **few-shot** learning (with a few examples in the prompt), without retraining.
- Uses: chatbots, code generation and debugging, documentation, translation (100+ languages), summary, Q&A.
- Limits: very costly to train (weeks or months), needs huge high-quality data, high energy use, can spread bias and false information, **hallucination**, knowledge cut-off.

#### Worked example — next-token prediction
Prompt: "The capital of Bangladesh is". The model gives probabilities: " Dhaka" 0.92, " Chittagong" 0.03, " a" 0.02 … It picks " Dhaka", appends it, then predicts the next token (e.g. "."). **Temperature** (not from GfG) controls randomness: low = safer, high = more creative.

### GPT and ChatGPT
- **GPT = Generative Pre-trained Transformer** (not "General Pre-trained…", not "Generative Program Technology"). *Generative* = creates text. *Pre-trained* = learned first on huge text. *Transformer* = the architecture.
- The Transformer came from the 2017 paper **"Attention Is All You Need"** (Vaswani et al., Google).

| Version | Year (GfG) | Parameters | Key point |
|---|---|---|---|
| GPT-1 | 2018 | 117 million | Pre-training + fine-tuning (transfer learning) |
| GPT-2 | 2019 | 1.5 billion | Very coherent text; release first restricted for misuse fear |
| GPT-3 | 2020 | 175 billion | **Few-shot learning** |
| GPT-4 | 2023 | not disclosed | Better context, safety, multimodal input |

- **ChatGPT** is an **AI chatbot** by **OpenAI**, built on GPT models and tuned with **RLHF**. It answers a prompt with human-like text. Launched **30 November 2022** (not from GfG).
- **Pros of ChatGPT** *(not from GfG)*: fast answers, 24/7, helps writing, coding and learning, many languages, easy to use, cheap compared with human help for routine tasks.
- **Cons of ChatGPT** *(not from GfG)*: can be wrong or invent facts (hallucination), may show bias, knowledge may be old or limited, privacy risk if you share secrets, can be used to cheat or spread misinformation, no real understanding, depends on internet and the provider.
- **LLM full form:** Large Language Model.

### Government citizen-service chatbot (scenario question)
**How Generative AI powers it:**
1. **Answer citizen questions** in natural Bangla/English using an LLM.
2. **Summarise** long policy documents and circulars into short points.
3. **Draft** replies, application forms, letters.
4. **Translate** between Bangla and English.
5. Use **RAG** on official gazettes/FAQs so answers come from **verified government documents**, not from memory → fewer hallucinations.
6. Fine-tune (LoRA) on the agency's past Q&A for local terms.

**How Explainable AI (XAI) makes it transparent, reliable, accountable** (details in the XAI topic):
- **Source citation** — every answer shows which document/section it came from (RAG makes this possible).
- **Feature attribution tools** such as **LIME / SHAP** explain which inputs drove a decision (e.g. why an application was flagged).
- **Confidence scores** and "I don't know" when unsure; route low-confidence cases to a **human officer** (human-in-the-loop).
- **Audit logs** of prompt, retrieved documents and answer — for accountability.
- **Bias checks** across regions, gender, language; regular evaluation.
- **Clear disclaimer** that it is AI; data privacy (no personal data leakage; follow data-protection law).

| Step | What happens | Why it is there |
|---|---|---|
| 1 | A **citizen asks a question** in plain Bangla or English | — |
| 2 | A **retriever searches the official documents** (circulars, acts, forms) and pulls the relevant passages | this is the **R in RAG — Retrieval-Augmented Generation** |
| 3 | The **LLM writes the answer using only the retrieved text** | stops the model **hallucinating** policy that does not exist |
| 4 | An **XAI layer attaches the sources, a confidence score and an explanation** | the citizen can **check the answer against the actual circular** |
| 5a | **High confidence → answer delivered with citations** | fast, and auditable |
| 5b | **Low confidence → routed to a human officer** | the **human-in-the-loop** safeguard |

**Why RAG rather than just asking the model.** A plain LLM answers from what it absorbed
during training, so it is **frozen at its cut-off date** and will **invent plausible-sounding
rules** when it does not know — unacceptable for a government service. RAG fixes both
problems at once: the answer is **grounded in the current official document**, and because
the passage is cited, a **wrong answer can be traced and corrected**. Updating the policy
then means **updating the document store, not retraining the model**. The low-confidence
branch matters just as much: for anything touching **legal rights, money or eligibility**,
the design assumption should be that **AI drafts and a human decides**.

![The transformer architecture: inputs are embedded and given positional encoding, pass through encoder layers of multi-head attention and feed-forward blocks each with add and norm, and the decoder layers use masked multi-head attention plus attention over the encoder output before a linear layer and softmax produce output probabilities](images/transformer-gfg.webp)

*What is actually inside an LLM. Read it bottom to top. The prompt is **tokenised** and each token becomes an **embedding** — a vector whose position in space encodes meaning, so "king" and "queen" land near each other. Because the model sees all tokens at once rather than one by one, **positional encoding** is added to tell it the word order. Then come the **transformer blocks**, and the mechanism that makes them work is **self-attention**: every token looks at every other token and weighs how relevant it is, which is how the model resolves "it" in "the cup fell off the table because **it** was wet". **Multi-head** attention simply does that several times in parallel, each head learning a different kind of relationship. Finally a **linear layer and softmax turn the result into a probability for every possible next token**, and one is chosen. That is the key insight about GPT: it is **only ever predicting the next token**, repeatedly — everything else is emergent. Note the two halves: **encoder-only** models (BERT) are used for understanding, **decoder-only** models (GPT) for generation, and **encoder-decoder** for translation. The transformer comes from the 2017 paper **"Attention Is All You Need"**, and it replaced RNNs because **attention can be computed in parallel while recurrence cannot**. (Diagram: GeeksforGeeks, "Getting Started with Transformers".)*
An LLM turns text to numbers, understands context with attention, and builds the reply one token at a time.

### Common exam traps & quick MCQ facts
- GPT = **Generative Pre-trained Transformer**.
- LLM = **Large Language Model**.
- ChatGPT is made by **OpenAI**; Gemini by **Google**; Claude by **Anthropic**; Llama by **Meta**.
- Transformer paper = "**Attention Is All You Need**" (2017).
- GPT-3 had **175 billion** parameters; GPT-1 had 117 million.
- Core job of an LLM = **next-token prediction**.
- Hallucination = confident but false output; **RAG** reduces it.
- RLHF = Reinforcement Learning from Human Feedback.
- Diffusion = image from noise (Stable Diffusion, DALL·E); GAN = generator vs discriminator.
- LoRA/QLoRA/PEFT = cheap fine-tuning methods.
- Zero-shot = no examples; few-shot = a few examples in the prompt.
- Discriminative models classify; generative models create.

### How to answer the previous questions
- **"GPT stands for"** (MCQ): **Generative Pre-trained Transformer**.
- **"What is ChatGPT?"** (MCQ): an **AI chatbot / language model by OpenAI** based on GPT.
- **"Gov chatbot with Generative AI + XAI"**: the 6-point "how Gen AI powers it" list + XAI bullet list + flow diagram.
- **"Briefly discuss Generative AI & LLMs"**: Gen AI definition, model types, applications, pros/cons; LLM definition, 5 working steps, examples, limits.
- **"LLM stands for"**: **Large Language Model**.
- **"What is ChatGPT? Pros and cons"**: definition (OpenAI, GPT, RLHF, 2022) + pros list + cons list.

*Source (GfG): what-is-generative-ai, large-language-model-llm, large-language-model-llm-tutorial, the-history-of-gpt — https://www.geeksforgeeks.org/artificial-intelligence/what-is-generative-ai/, https://www.geeksforgeeks.org/artificial-intelligence/large-language-model-llm/, https://www.geeksforgeeks.org/artificial-intelligence/the-history-of-gpt/. GPT/ChatGPT pros and cons, ChatGPT launch date, temperature, the discriminative-vs-generative table, XAI-for-chatbot list and the chatbot diagram are (not from GfG).*

**Previous MCQ questions:**
- **GPT stands for-** *[Combined Bank Assistant Programmer 09.02.2024 compact it 18 (ET: BIBM)]*
- **What is ChatGPT?** *[BPDB Assistant Engineer (CSE) 24.02.2023 compact it 29 (ET: BUET)]*

**Previous Written questions:**
- **Imagine a government agency is developing an AI-based citizen service chatbot that can automatically generate responses, summarize documents, and provide policy information to citizens. Explain how Generative AI can be used to power such a system, and how Explainable AI (XAI) techniques can ensure that its responses are transparent, reliable, and accountable.** *[Combined Bank Senior Officer (IT) 17.10.2025 compact it 1428 (ET: E-Zone)]*
- **b) Briefly discuss "Generative Artificial Intelligence (GAI)" & "Large Language Models (LLMs)".** *[BPSC (Ministry of Food) Network/Website Manager (ICT) 21.05.2025 compact it 1346 (ET: N/A)]*
- **LLM stands for __________.** *[BARI Assistant Maintenance Engineer 15.11.2025 compact it 1451 (ET: N/A)]*
- **What is ChatGPT? Write down the Pros and cons of ChatGPT.** *[Combined Bank Senior Officer (IT) 13.10.2023 compact it 521 (ET: MIST)]*

## Machine Learning Basics & Applications (2, 3)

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

## AI Search & Game Playing (Informed, Hill Climbing, Alpha-Beta) (1, 2)

### Search in AI — the basic idea
Many AI problems are "find a path from a start state to a goal state": route on a map, solving the 8-puzzle, the next chess move. A **search problem** has:
- **Initial state** (start), **actions** (moves), **transition model** (what a move does), **goal test**, **path cost**.
- The set of all states reachable = **state space**, usually drawn as a **search tree**.

**Analogy:** finding a friend's house in a new city. **Uninformed** = walk every street one by one. **Informed** = you know the house is "north, about 2 km" — you walk mostly north (a heuristic).

### Uninformed vs informed search
- **Uninformed (blind) search:** GfG: "explores the search space without using any heuristic or additional knowledge about the goal." Uses only the problem definition. Examples: **BFS, DFS, DLS (depth-limited), IDDFS, UCS (uniform cost)**.
- **Informed (heuristic) search:** GfG: "uses additional information called a heuristic to estimate how close a current state is to the goal." Uses `h(n)` = estimated cost from node n to the goal. Examples: **A\*, Greedy Best-First Search**.

| Parameter | Informed | Uninformed |
|---|---|---|
| Extra knowledge | Heuristic / evaluation function | None — only problem definition |
| Strategy | Follows promising paths | Explores systematically |
| Speed | Faster | Slower on big spaces |
| Efficiency | Smaller search space | Explores many useless states |
| Cost | Lower (guided) | Higher (exhaustive) |
| Optimality | Optimal with a good (admissible) heuristic | Some (BFS, UCS) are optimal |
| Memory | Often more (stores heuristic and queue) | Often less |
| Evaluation function | Yes | No |
| Best for | Large, complex problems | Small, simple problems |
| Examples | A*, Greedy best-first | BFS, DFS, UCS, IDDFS |

- Uses (GfG): GPS routing, game AI, robot path planning, search engines, puzzle solving (8-puzzle, Sudoku), scheduling, recommendation.

#### Uninformed algorithms in one line each (properties not from GfG fetch)
| Algorithm | Data structure | Complete? | Optimal? | Note |
|---|---|---|---|---|
| BFS | Queue (FIFO) | Yes | Yes (equal step cost) | Level by level; lots of memory |
| DFS | Stack (LIFO) | No (infinite paths) | No | Deep first; little memory |
| DLS | Stack + depth limit | No | No | DFS that stops at depth L |
| IDDFS | Repeated DLS, L = 0,1,2… | Yes | Yes (equal cost) | BFS's optimality + DFS's memory |
| UCS | Priority queue by g(n) | Yes | Yes | Expands cheapest path first |

#### Informed algorithms
- **Greedy best-first:** expand the node with the smallest **h(n)** only. Fast, but not optimal.
- **A\***: expand the node with the smallest **f(n) = g(n) + h(n)**, where g(n) = cost so far from start, h(n) = estimated cost to goal. A* is optimal if h is **admissible** (never overestimates the true cost) — not from GfG fetch.

**Worked A\* example:** from S, two options:
- Node A: g = 2, h = 6 → f = 8
- Node B: g = 4, h = 2 → f = 6
A* expands **B first** (smaller f). Greedy also picks B (h = 2 < 6). If instead h(A) = 1, greedy picks A (h smallest) while A* compares f(A) = 3 vs f(B) = 6 and picks A too — but A* always accounts for cost already spent.

### Hill climbing
- GfG: "a heuristic search algorithm used to find an optimal or near-optimal solution by repeatedly moving from the current state to a better neighbouring state based on an evaluation function."
- A **local search**, **greedy** algorithm, a variant of **generate-and-test**. It keeps only the current state (no search tree, **no backtracking**).
- **Analogy:** climbing a mountain in thick fog. You can only feel the ground around your feet, so you always step uphill. When every step goes down, you stop — but you may be on a small hill, not the highest peak.
- Steps (GfG): (1) start with a random solution, (2) generate neighbours by small changes, (3) move if a neighbour is better, (4) stop when nothing is better.
- Variants: **Simple** (take the first better neighbour), **Steepest-ascent** (check all neighbours, take the best), **Stochastic** (pick a random neighbour and decide by chance).
- State-space terms: **local maximum** (better than neighbours but not best overall), **global maximum** (best state), **plateau / flat local maximum** (all neighbours equal), **ridge** (narrow high area, hard to climb with single moves), **shoulder** (plateau with an uphill edge), **current state**.

```
 value
   ^          global max
   |   local     /\
   |    max     /  \
   |    /\     /    \___ plateau ___
   |   /  \___/                     \
   |  /                              \
   +----------------------------------------> state
```

- **Main problem = getting stuck at a local maximum** (exam answer; Bangla MCQ "প্রধান সমস্যা" → **Local maximum**). Others: plateau, ridge, no backtracking, depends on the start point.
- Good (GfG): very little memory, fast when direction is clear, problem independent, easy to customise. Uses: pathfinding, scheduling, resource allocation, game AI, hyper-parameter search.
- Fixes: **random restart** (start again from several random points), **simulated annealing** (sometimes accept a worse move to escape), allow sideways moves for plateaus.

**Worked example (GfG code idea):** maximise f(x) = −x² + 5, start x = 2.0, step 0.1.
- f(2.0) = 1.0; neighbours 2.1 → 0.59, 1.9 → 1.39 → move to 1.9.
- Keep moving left: 1.8, 1.7 … 0.1, 0.0. At x = 0, f = 5; neighbours ±0.1 give 4.99 → no better → **stop at x = 0, f = 5** (here the global max, because the curve has only one peak).

```python
def hill_climb(f, x, step=0.1):
    while True:
        best = max([x + step, x - step], key=f)   # best neighbour
        if f(best) <= f(x):                         # no improvement
            return x
        x = best                                    # climb
```

### Game playing: Minimax
- Used for **two-player, zero-sum, perfect-information** games (chess, tic-tac-toe). This is **adversarial search**.
- Two players: **MAX** (wants a high score) and **MIN** (wants a low score). The game is a tree. MAX levels take the largest child, MIN levels take the smallest child. Values go up from the leaves (computed by a **utility / evaluation function**).
- Plain minimax checks **every** node: time **O(b^d)** (b = branching factor, d = depth) — not from GfG fetch.

**Worked minimax example:**
```
            A (MAX)
          /         \
      B (MIN)      C (MIN)
     /  |  \      /  |  \
    3   5   6    9   1   2
```
B = min(3,5,6) = 3; C = min(9,1,2) = 1; A = max(3,1) = **3**. Minimax looked at all 6 leaves.

### Alpha-beta pruning
- An optimisation of minimax. GfG: it reduces "the number of nodes that Minimax needs to evaluate by skipping branches that cannot affect the final decision."
- **α** = best value MAX can already guarantee. **β** = best value MIN can already guarantee. Start `α = −∞`, `β = +∞`.
- **Prune when α ≥ β.**
- At a MAX node: `α = max(α, child)`. At a MIN node: `β = min(β, child)`. α and β are passed **down** to children; values are passed **up**.

**Step-by-step on the same tree:**
1. Visit B (MIN) with α = −∞, β = +∞. Leaves 3, 5, 6 → β becomes 3 → B = 3.
2. Back at A (MAX): α = max(−∞, 3) = **3**.
3. Visit C (MIN) with α = 3, β = +∞. First leaf 9 → β = 9 (9 > 3, continue).
4. Next leaf 1 → β = 1. Now **α = 3 ≥ β = 1** → **prune**: leaf 2 is never looked at. MIN at C will give at most 1, and MAX already has 3.
5. A = max(3, 1) = **3** — same answer as minimax with fewer leaves evaluated.

- **Why better than minimax:** same result, but fewer nodes are evaluated, so it is faster, uses less time, and can search **deeper** in the same time (= stronger play).
- Best case (not from GfG): with good move ordering it needs about `b^(d/2)` nodes instead of `b^d` — effectively doubling search depth. Worst case (bad ordering) = same as minimax.
- Limits: still costly for huge trees; needs good move ordering and a good evaluation function.
- Uses: chess, checkers, Othello, tic-tac-toe (IBM Deep Blue used alpha-beta search).

| Point | Minimax | Alpha-beta pruning |
|---|---|---|
| Result | Optimal move | **Same** optimal move |
| Nodes evaluated | All | Fewer (prunes useless branches) |
| Time | O(b^d) | Best O(b^(d/2)), worst O(b^d) |
| Extra values | None | α and β |
| Depth reachable in same time | Less | About double (best case) |

| Family | Algorithms | How it chooses the next node | Key property |
|---|---|---|---|
| **Uninformed (blind)** | **BFS**, **DFS**, **Uniform Cost Search**, **IDDFS** | no knowledge of the goal's location — only the structure | **BFS is complete and optimal for equal step costs**; **DFS uses less memory but is not optimal**; **UCS is optimal for varying costs**; **IDDFS gets BFS's optimality with DFS's memory** |
| **Informed (heuristic)** | **A\***, **Greedy Best-First** | uses a **heuristic h(n)** estimating the distance to the goal | **A\* uses f(n) = g(n) + h(n)** and is **optimal if h is admissible** (never overestimates); **Greedy uses h(n) alone — fast but not optimal** |
| **Local** | **Hill Climbing**, Simulated Annealing, Genetic Algorithm | keeps only the current state and moves to a better neighbour | tiny memory, but **hill climbing gets stuck on local maxima, plateaus and ridges**; simulated annealing escapes them by sometimes accepting a worse move |
| **Adversarial (game)** | **Minimax** + **Alpha-Beta pruning** | assumes an opponent playing to minimise your score | **alpha-beta gives the same answer as minimax while examining far fewer nodes** — with perfect move ordering it roughly **doubles the depth searchable**, from O(b^d) to O(b^(d/2)) |

**The one-line distinction** that most questions reduce to: **uninformed search knows nothing
about where the goal is and explores blindly; informed search uses a heuristic to aim at it.**
And for games, remember that **alpha-beta pruning never changes the result** — it only skips
branches that cannot affect it.
Pick blind search when nothing is known, heuristic search when a distance estimate exists, local search for optimisation, and minimax for two-player games.

### Common exam traps & quick MCQ facts
- Hill climbing's main problem = **local maximum** (also plateau, ridge).
- Hill climbing is **greedy**, local, keeps no tree, **no backtracking**.
- Simulated annealing / random restart help escape local maxima.
- A*: **f(n) = g(n) + h(n)**; optimal with an **admissible** heuristic.
- Greedy best-first uses only **h(n)**; UCS uses only **g(n)**.
- BFS uses a **queue**; DFS uses a **stack**.
- BFS, DFS, DLS, IDDFS, UCS = **uninformed**; A*, greedy = **informed**.
- Alpha-beta prunes when **α ≥ β**; gives the **same** result as minimax.
- α starts at −∞ (MAX's best), β at +∞ (MIN's best).
- Minimax = adversarial search for two-player zero-sum games.

### How to answer the previous questions
- **"Hill climbing search এর প্রধান সমস্যা কোনটি?"** (MCQ): **Local maximum** (getting stuck at a local optimum).
- **"Difference between informed and uninformed search"**: definitions + the 10-row table + examples (A* vs BFS/DFS) + when to use each.
- **"How is α-β pruning better than minimax?"**: explain α, β and the α ≥ β rule, work the A/B/C tree showing the pruned leaf, then the minimax vs alpha-beta table (same answer, fewer nodes, deeper search, b^(d/2)).

*Source (GfG): difference-between-informed-and-uninformed-search-in-ai, introduction-hill-climbing-artificial-intelligence, alpha-beta-pruning-in-adversarial-search-algorithms — https://www.geeksforgeeks.org/artificial-intelligence/difference-between-informed-and-uninformed-search-in-ai/, https://www.geeksforgeeks.org/artificial-intelligence/introduction-hill-climbing-artificial-intelligence/, https://www.geeksforgeeks.org/artificial-intelligence/alpha-beta-pruning-in-adversarial-search-algorithms/. The `b^(d/2)` point, BFS/DFS property table, A* admissibility, O(b^d), the fog analogy and the A* worked numbers are (not from GfG).*

**Previous MCQ questions:**
- **Hill climbing search এর প্রধান সমস্যা কোনটি?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 188 (ET: N/A)]*

**Previous Written questions:**
- **Write down the difference between informed and uninformed search algorithm.** *[DPDC Junior Assistant Manager (JAM) 27.06.2025 compact it 1440 (ET: BUET)]*
- **How $\alpha$-$\beta$ pruning is better than minimax search in game planning?** *[ICT Ministry Assistant Programmer 2017 compact it 1243 (ET: N/A)]*

## Intelligent Agents & PEAS (0, 2)

### What is an agent?
An **agent** is anything that **senses** its environment through **sensors** and **acts** on it through **actuators**. An **intelligent agent** chooses actions to reach a goal. (The incomplete question "an artificial intelligence agent is an entity that continuously reviews its environment…" is describing exactly this: perceive → decide → act.)

GfG definition: "An AI agent is a software system that perceives its environment, processes information, and takes actions to achieve specific goals."

**Analogy:** a human is an agent. Eyes and ears = sensors. Hands and legs = actuators. The brain = the decision program (agent function).

- **Percept:** what the agent senses at one moment.
- **Percept sequence:** the full history of percepts.
- **Agent function:** maps a percept sequence to an action.
- **Rational agent:** one that picks the action expected to maximize its performance measure, using what it knows.

### Key features of an AI agent (GfG)
1. **Autonomous** – acts without constant human direction.
2. **Goal-driven** – works to optimize defined objectives.
3. **Perceptive** – collects information using sensors, APIs or inputs.
4. **Adaptable** – changes strategy when conditions change.
5. **Collaborative** – can work with humans or other agents.

Other classifications: **reactive** (responds to the present stimulus), **proactive** (plans ahead), **single-agent**, **multi-agent**, **rational**.

### Working of an agent (the loop)
1. Environment produces a **percept**.
2. Sensors deliver it to the agent program.
3. The agent program **decides** an action (rules / model / goal / utility).
4. Actuators **execute** the action.
5. The environment changes, and the loop repeats.

![A simple reflex agent: the environment supplies percepts to the agent's sensors, the agent works out what the world is like now, condition-action rules decide what action to do now, and actuators carry the action back out into the environment](images/ai-agent-gfg.webp)

*An **intelligent agent** is anything that **perceives its environment through sensors and acts on it through actuators** — and the dashed box makes the boundary clear: everything inside is the agent, everything outside is the environment. The agent shown is the simplest kind, a **simple reflex agent**, which maps the current percept straight to an action through **condition-action rules** and keeps no memory; it fails whenever the right action depends on history. The ladder above it: a **model-based** agent keeps internal state about the parts of the world it cannot currently see; a **goal-based** agent considers whether an action gets it closer to a goal; a **utility-based** agent weighs *how good* each outcome is when several goals compete; and a **learning agent** improves from experience. For describing a task, use **PEAS — Performance measure, Environment, Actuators, Sensors**: for a self-driving car that is safety and speed; roads, traffic and pedestrians; steering, accelerator and brake; cameras, LIDAR and GPS. Environments are classified as **fully vs partially observable, deterministic vs stochastic, episodic vs sequential, static vs dynamic, discrete vs continuous, and single- vs multi-agent**. (Diagram: GeeksforGeeks, "Agents in Artificial Intelligence".)*
The agent runs a loop: perceive, decide, act, and the environment changes.

### PEAS framework
PEAS describes the task of an agent:
- **P – Performance measure:** how success is judged.
- **E – Environment:** where the agent works.
- **A – Actuators:** what the agent uses to act.
- **S – Sensors:** what the agent uses to perceive.

**Steps to write a PEAS answer in the exam:** (1) name the agent; (2) write 3-5 performance goals; (3) list the places/people/things around it; (4) list output devices; (5) list input devices. Use a 4-column table.

| Agent | Performance | Environment | Actuators | Sensors |
|---|---|---|---|---|
| **Automated taxi** | Safe, fast, legal, comfortable trip, low fuel, profit | Roads, traffic, pedestrians, passengers | Steering, accelerator, brake, horn, signals, display | Cameras, GPS, speedometer, odometer, sonar / radar |
| **Automatic clinical test / medical diagnosis** | Correct diagnosis, healthy patient, low cost, fast report | Patient, hospital, lab, staff | Test-report display, prescription, diagnosis, alerts | Symptom inputs, patient answers, lab sensors, scans |
| Autonomous car (GfG) | Safety, comfort, efficiency | Roads, traffic | Steering, accelerator, brakes | Camera, GPS, odometer |
| Part-picking robot (GfG) | % parts placed correctly | Conveyor belt, bins | Arm, gripper | Camera, position sensors |
| Robot vacuum (extra, not from GfG) | Area cleaned, battery used, time | Rooms, furniture, dirt | Wheels, brushes, suction | Bump sensors, dirt sensor, cliff sensor |
| Chess program (extra, not from GfG) | Win/draw/loss | Board, opponent | Move output | Board state input |

(The taxi and clinical-test rows are built by the same PEAS pattern; they are typical textbook answers — write them in your own words in the exam.)

### Types of agents
| Type | How it decides | Example |
|---|---|---|
| **Simple reflex** | Current input + IF-THEN rules, no memory | Traffic light |
| **Model-based reflex** | Keeps an internal model of the world (handles partly-seen worlds) | Robot vacuum |
| **Goal-based** | Plans actions to reach a goal | Delivery route planner |
| **Utility-based** | Picks the outcome with the highest "happiness" (utility) | Portfolio manager |
| **Learning agent** | Improves from experience | Chatbot that gets better |
| Multi-agent system | Many agents cooperate or compete | Warehouse robots |
| Hierarchical agent | High-level goals split to low-level tasks | Drone fleet |

#### 1. Simple reflex agent
- Rule: `if condition then action`. Reacts instantly. No memory, no learning, no future prediction.
- Works only in **fully observable, stable, simple** environments.
- Example: a traffic light with fixed timing; a thermostat (if temp > 30 then switch on fan).

#### 2. Model-based reflex agent
- Keeps an **internal state** (a model of how the world works and what its actions do).
- Can handle **partially observable** worlds. Needs more computation.
- Example: robot vacuum that remembers which areas are already cleaned.

#### 3. Goal-based agent
- Evaluates future states against a **goal**. Uses **search and planning**.
- Flexible: if the goal changes, the plan changes. Needs clear goals.
- Example: logistics route finder (shortest delivery route).

#### 4. Utility-based agent
- Goal says only "reached / not reached". **Utility** says "how good". The agent maximizes a **utility function**, so it can trade off cost, time, risk.
- Handles uncertainty. Utility functions are hard to design.
- Example: portfolio manager balancing risk, return and diversification.

#### 5. Learning agent
- Improves from feedback. Standard parts: **learning element** (improves), **performance element** (chooses actions), **critic** (gives feedback), **problem generator** (suggests new experiences) — these four parts are the textbook design (not from GfG).
- Balances **exploration vs exploitation**. Needs training data.
- Example: customer-service chatbot that gets more accurate.

#### 6. Multi-agent system (MAS)
- Many autonomous agents in one environment, no central control; robust if one agent fails.
- Kinds: **cooperative**, **competitive**, **mixed**.
- Weakness: unpredictable behaviour, communication problems.
- Example: smart traffic control with coordinating signals.

#### 7. Hierarchical agent
- Layers: **strategic (top) → tactical → operational (bottom)**. Higher levels set goals; lower levels execute.
- Scales to large tasks; needs well-defined interfaces between layers.
- Example: drone delivery — fleet manager at top, single-drone navigation at bottom.

### Comparison / when to use (GfG)
| Agent | Main strength | Limitation | Best for |
|---|---|---|---|
| Simple reflex | Instant reaction | No memory; fails when environment changes | Fully observable, stable |
| Model-based reflex | Handles partial observability | High computation | Dynamic environments |
| Goal-based | Plans ahead | Needs clear goals | Strategic tasks |
| Utility-based | Balances factors | Complex utility function | Multi-criteria decisions |
| Learning | Improves over time | Needs training data | Changing conditions |
| Multi-agent | Distributed solving | Unpredictable | Decentralized systems |
| Hierarchical | Task division | Needs clear interfaces | Multi-level operations |

### Architecture of a modern (LLM) agent (GfG)
| Module | Job | Example |
|---|---|---|
| Profiling | Understand role, gather perceptions | Car sensors detect obstacle |
| Memory | Store and recall past experience (short-term, long-term, episodic, consensus) | Chatbot remembers old chat |
| Planning | Decide by evaluating situations | Chess AI plans moves |
| Action | Execute decisions | Vacuum moves to clean |

An LLM acts as the "brain"; **tools** are external functions (search, calculator, APIs) the agent can call.

### Environment properties (common exam add-on, not from GfG)
| Property | Easy side | Hard side |
|---|---|---|
| Observability | Fully observable (chess) | Partially observable (taxi, poker) |
| Determinism | Deterministic (next state fixed by action) | Stochastic (traffic) |
| Episodes | Episodic (each decision independent, e.g. defect check) | Sequential (chess, driving) |
| Change | Static (crossword) | Dynamic (taxi) |
| Values | Discrete (chess) | Continuous (driving) |
| Agents | Single-agent | Multi-agent |

The hardest environment: **partially observable, stochastic, sequential, dynamic, continuous, multi-agent** — like taxi driving.

### Use cases, benefits, limits
- **Use cases:** robotics, smart homes, healthcare, finance (fraud detection), games.
- **Benefits:** fast, adaptive, scalable, autonomous, consistent.
- **Limits:** weak in unpredictable settings, heavy computation, communication issues in MAS, bias risk, hard to design goals/utility.

### Common exam traps & quick MCQ facts
- Agent = sensors + actuators + program.
- PEAS = Performance, Environment, Actuators, Sensors (not "Processor").
- Simple reflex = no memory; model-based = has internal state.
- Goal-based = yes/no goal; utility-based = degree of happiness.
- Learning agent has a **critic** and a **learning element**.
- Traffic light = simple reflex; robot vacuum = model-based; route planner = goal-based; portfolio = utility-based.
- Taxi driver environment = partially observable, stochastic, dynamic, continuous, multi-agent.
- Rational agent maximizes **expected** performance, not "perfect" results.
- MAS has no central control.
- Hierarchical agent layers: strategic, tactical, operational.
- Seven agent types in GfG: simple reflex, model-based, goal-based, utility-based, learning, multi-agent, hierarchical.

### How to answer the previous questions
- **"An AI agent is an entity that continuously reviews its environment…" (incomplete):** complete it as "…through sensors and acts upon it through actuators to achieve its goals." Then add the loop diagram and one example.
- **"Write PEAS for (a) auto taxi (b) automatic clinical test":** draw a table with P, E, A, S rows for each. Give 3-5 items in each cell (use the table above). Mention one line defining PEAS.
- If asked "types of agents": list the 5 classic types (simple reflex, model-based, goal-based, utility-based, learning) with one example each; add MAS and hierarchical for full marks.

*Source (GfG): types-of-agents-in-ai, understanding-peas-in-artificial-intelligence, agents-artificial-intelligence — https://www.geeksforgeeks.org/artificial-intelligence/types-of-agents-in-ai/ , https://www.geeksforgeeks.org/artificial-intelligence/agents-artificial-intelligence/. Taxi / clinical PEAS rows, learning-agent four parts and the environment properties list are not from GfG.*

**Previous Written questions:**
- **An artificial intelligence is an agent is an entity that continuously revious its enviornment.....** *[BPDB Assistant Engineer (CSE) 24.02.2023 compact it 449 (ET: BUET)]*
- **Write PEAS for (a) Auto taxi (b) Automatic clinical test.** *[BIWTA Assistant Engineer (CSE) 24.02.2023 compact it 457 (ET: BUET)]*

## Decision Tree (0, 2)

### What is a decision tree?
A decision tree is a **supervised** learning algorithm for **classification and regression**. It works like a **flowchart**: each step asks a question about a feature until a final answer is reached.

GfG: internal nodes = attribute tests, branches = attribute values, leaf nodes = final decisions or predictions. It is popular because of its "interpretability, flexibility and low preprocessing needs."

**Analogy:** the game "20 questions". Each yes/no question cuts the possibilities until only one answer is left.

- **Classification tree:** leaf holds a class label (Purchase / No purchase).
- **Regression tree:** leaf holds a number (average of the training values in that leaf, not from GfG).

### Parts of a tree
- **Root node:** the first question (the best feature).
- **Internal (decision) node:** a test on one attribute.
- **Branch:** one outcome of the test (an attribute value).
- **Leaf (terminal) node:** the final answer (class label or number).
- **Depth:** longest path from root to a leaf.
- **Pure node:** all its samples belong to one class.

### How it is built (recursive splitting)
1. Put all training data at the root.
2. Choose the **best attribute** using a splitting measure.
3. Split the data into subsets by that attribute.
4. Repeat for each subset (**recursive splitting**).
5. Stop when a subset is pure (one class), no attributes remain (use **majority vote**), or no data remains (use the **parent's majority**).

This is a **greedy, top-down** method (ID3-style): at each step it takes the locally best split and never goes back (not from GfG).

### Splitting measures
- **Entropy:** `H(S) = −Σ p(i)·log2 p(i)`. 0 = pure, highest (1 for two classes) when classes are equal.
- **Information Gain:** `Gain(S, A) = Entropy(S) − Σ (|Sv|/|S|)·Entropy(Sv)`. Pick the attribute with the **highest gain** (largest drop in uncertainty).
- **Gini Index:** `Gini = 1 − Σ pi²`. 0 = pure, 0.5 = worst for two classes. Lower is better. Faster than entropy (no log). Tends to favour equal-size child nodes.
- **Worked entropy:** set {a,a,a,b,b,b,b,b} → p(a)=3/8, p(b)=5/8 → `H = −(0.375·log2 0.375 + 0.625·log2 0.625) = 0.954`.

#### More worked examples (calculated from the formulas)
**Example A – Gini.** Node has 6 "Yes" and 4 "No". p(Yes)=0.6, p(No)=0.4. `Gini = 1 − (0.36 + 0.16) = 0.48`.

**Example B – pure node.** Node with 5 "Yes", 0 "No": `Entropy = −1·log2 1 = 0`, `Gini = 1 − 1 = 0`.

**Example C – maximum impurity.** 4 "Yes", 4 "No": `Entropy = 1`, `Gini = 0.5`.

**Example D – information gain.** Parent S has 8 samples: 4 Yes, 4 No → Entropy = 1. Attribute A splits it into
- left: 4 samples (3 Yes, 1 No) → `H = −(0.75·log2 0.75 + 0.25·log2 0.25) = 0.811`
- right: 4 samples (1 Yes, 3 No) → `H = 0.811`

`Gain = 1 − (4/8·0.811 + 4/8·0.811) = 1 − 0.811 = 0.189`. Compare with another attribute's gain and pick the larger.

### Example (weather → activity, GfG)
Root: Outlook. Sunny → ask Humidity (High → Swimming, Normal → Hiking). Cloudy → Hiking. Rainy → Stay inside. New day "Sunny + High humidity" → **Swimming**.

Another example (GfG): Income > 50k? → Age > 30? → Previous purchase? → Purchase / No purchase. (Income ≤ 50k → No purchase; Age ≤ 30 → No purchase.)

![Working of a decision tree predicting whether a person likes computer games: the root tests Age under 15, the no branch tests whether the person is male, and the leaves carry prediction scores of plus 2, plus 0.1 and minus 1](images/decision-tree-gfg.webp)

*A decision tree is a **flowchart of questions**, and this one shows every part. The **root node** holds the first test (`Age < 15`), each **internal node** is another test on one feature, each **branch** is an answer, and each **leaf** carries the **prediction** — a class for classification, a number for regression. Making one is a matter of choosing, at each node, **which feature splits the data best**, and that is measured by **information gain (based on entropy)** or **Gini impurity** — **the feature with the highest information gain / lowest Gini becomes the node**. **ID3, C4.5 and CART** are the standard algorithms. The great strength is that a decision tree is **completely explainable**: you can read the path and say exactly why it decided what it did, which is why banks like them for credit scoring. The great weakness is that a fully grown tree **overfits badly**, memorising the training data — which is fixed by **pruning** (cutting back branches that do not generalise) or by using many trees at once in a **Random Forest**. Note too that trees need **no feature scaling**, unlike KNN or SVM. (Diagram: GeeksforGeeks, "Decision Tree".)*
Each question splits the data. Leaves hold the final decision.

### Overfitting and pruning (not from GfG)
A tree grown to full depth memorises noise (**overfitting**). Fixes:
- **Pre-pruning:** stop early (max depth, minimum samples per leaf).
- **Post-pruning:** grow fully, then cut weak branches.
- Use **Random Forest** (many trees) for better accuracy.

### Decision tree vs related ideas
| Point | Decision tree | Random Forest | KNN |
|---|---|---|---|
| Type | One tree | Many trees, vote | Distance-based |
| Interpretable | Yes (white box) | Less | Medium |
| Overfits | Easily | Less | With small K |
| Needs scaling | No | No | Yes |

### Advantages
- Easy to read and explain (white-box).
- Handles classification and regression, numeric and categorical data.
- Needs little data preparation (no scaling).

### Disadvantages
- Can **overfit** (grows too deep). Fix by **pruning** or limiting depth (not from GfG).
- Small data change can change the whole tree (unstable).
- Gini may favour equal-size splits.
- Many trees together (Random Forest) give better accuracy.

### Common exam traps & quick MCQ facts
- Decision tree = **supervised**, both classification and regression.
- Root node = best splitting feature; leaf = final decision.
- Entropy 0 = pure; entropy max (1 for 2 classes) = equal mix.
- Gini range for 2 classes: 0 to 0.5.
- Choose the attribute with **highest information gain** or **lowest Gini**.
- Entropy of {3 a, 5 b} = 0.954.
- Gini is faster (no logarithm).
- No scaling/normalization needed.
- Deep tree → overfitting; cure = pruning.
- Decision tree is a **white-box** (explainable) model.
- Stop rules: pure subset / no attributes (majority) / no data (parent majority).

### How to answer the previous questions
- **"Decision tree model in Machine Learning" / "Decision Tree কী? উদাহরণসহ বর্ণনা করুন":** (1) one-line definition; (2) draw the tree with root, internal node, branch, leaf; (3) 5 building steps; (4) entropy / information gain / Gini formulas; (5) the weather or purchase example; (6) advantages and disadvantages. This plan fits a 5-10 mark answer. For the Bangla question, write the same points in Bangla and keep the example.

*Source (GfG): decision-tree-introduction-example (and search summary of decision-tree-algorithms). Pruning point, extra worked examples A-D and the comparison table are not from GfG. — https://www.geeksforgeeks.org/machine-learning/decision-tree-introduction-example/*

**Previous Written questions:**
- **Decisiontree model in Machine Learning.** *[National Legal Aid Services Organization Assistant Maintenance Engineer 18.10.2025 compact it 1448 (ET: N/A)]*
- **(ক) Decision Tree কী? উদাহরণসহ বর্ণনা করুন।** *[17th NTRCA Lecturer (ICT) (CSE): 2023 compact it 605 (ET: N/A)]*

## Association Rule Learning (Market Basket, Apriori) (1, 1)

### What is it?
Association rule learning is **unsupervised**. It finds items that **occur together** in many transactions. **Market basket analysis** is the classic use (customers who buy bread also buy butter). So market basket analysis belongs to **Association** (not classification, regression or clustering).

GfG: Apriori helps "identify items that frequently appear together in large datasets". Stores use it for shelf placement and combo offers.

**Analogy:** a shopkeeper notices that people who take tea also take biscuits, so he keeps them close and sells them as a combo.

- **Transaction:** one customer's basket (a set of items).
- **Itemset:** a group of items, e.g. {Bread, Milk}. A **k-itemset** has k items.
- **Rule:** `X → Y` ("if X is bought then Y is bought"). X = antecedent, Y = consequent.
- **Frequent itemset:** support ≥ minimum support.

### Key measures
| Measure | Formula | Meaning |
|---|---|---|
| **Support** | count(X) / total transactions | How often the itemset appears |
| **Confidence** | support(X∪Y) / support(X) | If X is bought, chance Y is bought |
| **Lift** | confidence(X→Y) / support(Y) | >1 positive link, =1 no link, <1 negative |

Remember: support is about the **itemset**, confidence is about the **rule** (direction matters: Bread→Milk may differ from Milk→Bread), lift tells if the link is better than chance.

### Apriori algorithm (the one for market basket)
Key rule (**Apriori property**): if an itemset is infrequent, **every bigger set that contains it is also infrequent**. So we can prune (GfG: "if a group of items does not appear often enough then any larger group that includes these items will also not appear often").

Steps:
1. Count each single item (1-itemsets). Keep those with support ≥ **minimum support**.
2. Join frequent items into 2-itemsets. Keep the frequent ones.
3. Grow to 3-itemsets, 4-itemsets… until none is frequent.
4. From frequent sets make **rules** and keep those with confidence ≥ minimum confidence.

So there are two phases: **(a) find frequent itemsets, (b) generate strong rules.** Each pass over the data produces the next level (**level-wise search**, not from GfG).

### Worked example 1 (GfG)
5 transactions, items Bread, Butter, Milk. Min support 50% (3 of 5), min confidence 70%.
- 1-itemsets: Bread 4 (80%), Butter 3 (60%), Milk 4 (80%) → all frequent.
- 2-itemsets: {Bread, Butter} 40% ✗, **{Bread, Milk} 60% ✓**, {Butter, Milk} 40% ✗.
- No 3-itemset possible.
- Rules: Bread→Butter 2/4 = 50% ✗. Butter→Bread 2/3 = 66.7% ✗. **Bread→Milk 3/4 = 75% ✓.**

### Worked example 2 (own numbers, calculated)
4 transactions: T1 {A,B,C}, T2 {A,B}, T3 {A,C}, T4 {B,D}. Min support = 50% (2 of 4), min confidence = 60%.
1. 1-itemsets: A=3, B=3, C=2, D=1 → D removed (25%).
2. 2-itemsets from A,B,C: {A,B}=2, {A,C}=2, {B,C}=1 → keep {A,B}, {A,C}.
3. 3-itemset {A,B,C}: contains {B,C} (infrequent) → **pruned** by the Apriori property.
4. Rules: A→B = 2/3 = 66.7% ✓; B→A = 2/3 = 66.7% ✓; A→C = 2/3 ✓; C→A = 2/2 = 100% ✓.
5. Lift(C→A) = 1.00 / support(A)=0.75 → 1.33 > 1 → positive link.

### Worked example 3 – lift
Support(Bread) = 0.8, confidence(Butter→Bread) = 0.667 → Lift = 0.667 / 0.8 = 0.83 < 1 → **negative** link (buying butter does not raise the chance of bread above normal).

### Other algorithms
- **FP-Growth:** builds a compact FP-tree, no candidate generation, faster than Apriori.
- **Eclat:** uses vertical data layout and set intersection.
Both are also association mining algorithms (not from GfG).

### Apriori vs classification/clustering
| Point | Association | Classification | Clustering |
|---|---|---|---|
| Learning | Unsupervised | Supervised | Unsupervised |
| Goal | Find co-occurring items / rules | Predict a label | Group similar items |
| Example | Bread → Milk | Spam / not spam | Customer groups |

### Uses
Store shelf layout and promotions, e-commerce "bought together", food-delivery combos (Zomato, Swiggy), streaming suggestions, travel packages, financial spending patterns, web-usage mining, health (symptom–disease links).

### Advantages / disadvantages (not from GfG)
- Good: simple, easy to understand, rules are readable.
- Bad: many scans of the database, many candidate sets, slow on large data; low support threshold gives too many rules.

![The Apriori lattice of itemsets: single items A, B, C and D at the top, then all pairs AB through CD, then triples ABC through BCD, then ABCD, with the frequent itemsets highlighted](images/apriori-gfg.webp)

*The lattice shows **every possible itemset**, and the point of Apriori is that you never have to examine most of them. The algorithm works **level by level**, from single items up to larger sets, counting how often each appears; and it prunes using the **Apriori property**: **every subset of a frequent itemset must itself be frequent** — so if {A, B} is already too rare, then {A, B, C} cannot possibly be frequent and the whole branch below it is discarded uncounted. That single rule is the entire optimisation. Once the frequent itemsets are found, rules are generated and scored on three measures you must be able to define: **Support = how often the itemset appears in all transactions** (is this common enough to care about?); **Confidence = P(B | A), how often B appears when A does** (how reliable is the rule?); and **Lift = Confidence ÷ P(B)**, where **lift > 1 means a genuine positive association, lift = 1 means independence and lift < 1 means they repel** — lift is the one that corrects for B simply being popular on its own. The classic application is **market basket analysis**, and the usual drawback is that Apriori **scans the database repeatedly**, which **FP-Growth** avoids. (Diagram: GeeksforGeeks, "Apriori Algorithm".)*
Apriori grows itemsets level by level and prunes the infrequent ones early.

### Common exam traps & quick MCQ facts
- Market basket analysis = **association rule learning** (unsupervised).
- Standard algorithm = **Apriori** (also FP-Growth, Eclat).
- Three measures: support, confidence, lift.
- Support(X) = count(X) / N. Confidence(X→Y) = support(X∪Y)/support(X). Lift = confidence / support(Y).
- Lift > 1 positive, = 1 independent, < 1 negative.
- Apriori property: subsets of a frequent set are frequent; supersets of an infrequent set are infrequent.
- Rule direction matters: confidence(X→Y) ≠ confidence(Y→X).
- Needs two thresholds: minimum support and minimum confidence.
- Not classification, regression, or clustering.
- Input is a set of transactions; there is **no label**.

### How to answer the previous questions
- **MCQ "Market basket analysis is part of:"** → **Association** (rule learning).
- **Written "Which ML algorithm suits market-basket analysis? Explain the steps":** answer "**Apriori** (association rule mining)". Then write: (1) set min support and min confidence; (2) count 1-itemsets, remove infrequent; (3) join to 2-itemsets, prune; (4) repeat until no frequent set; (5) make rules from frequent sets, keep confidence ≥ minimum; (6) check lift. Add the bread-butter-milk example and the formulas.

*Source (GfG): apriori-algorithm, association-rule (search summary) — https://www.geeksforgeeks.org/machine-learning/apriori-algorithm/. Worked examples 2-3, FP-Growth/Eclat notes and the advantages/disadvantages are not from GfG.*

**Previous MCQ questions:**
- **Market basket analysis is part of:** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 157 (ET: N/A)]*

**Previous Written questions:**
- **Which Machine Learning Algorithm is suitable for the case of Market - Basket Analysis? Explain the steps involved.** *[DPDC Assistant Manager (ICT) 27.06.2025 compact it 1364 (ET: BUET)]*

## K-Nearest Neighbors (KNN) (1, 0)

### What is KNN?
KNN is a **supervised** algorithm, mostly used for **classification** (also regression). A new point gets the class that most of its **K nearest neighbours** have. So KNN is a **classification algorithm** (not clustering, not association).

**Analogy:** "Tell me who your friends are and I will tell you who you are." If 2 of your 3 closest neighbours like cricket, KNN guesses you like cricket too.

### Special features
- **Lazy learner:** no training step. It stores all data and works only when a prediction is asked.
- **Non-parametric:** makes no assumption about data shape.
- **Instance-based:** keeps the whole dataset as its "model".

### Steps
1. Choose K.
2. Compute the distance from the new point to every training point.
3. Pick the K smallest distances.
4. **Classification:** majority vote. **Regression:** average of the K values.

### Distance formulas
- **Euclidean:** `d = √Σ(xi − yi)²` — straight-line distance.
- **Manhattan:** `d = Σ|xi − yi|` — grid / city-block distance.
- **Minkowski:** `d = (Σ|xi − yi|^p)^(1/p)`. p = 2 → Euclidean, p = 1 → Manhattan.

### Worked example 1 (GfG data)
Training: (1,2)-A, (2,3)-A, (3,4)-A, (6,7)-B, (7,8)-B. New point (4,5), K = 3.

| Training point | Class | Euclidean distance to (4,5) |
|---|---|---|
| (1,2) | A | √(9+9) = 4.24 |
| (2,3) | A | √(4+4) = 2.83 |
| (3,4) | A | √(1+1) = 1.41 |
| (6,7) | B | √(4+4) = 2.83 |
| (7,8) | B | √(9+9) = 4.24 |

Sorted: 1.41 (A), 2.83 (A), 2.83 (B). Votes: A, A, B → **A**. (Distances calculated here.)

### Worked example 2 – effect of K
Same point, K = 1 → nearest is (3,4) = A → **A**. K = 5 → votes A,A,A,B,B → A (3 vs 2). Answer stays A here, but in noisy data a change of K can flip the class.

### Worked example 3 – Manhattan
Distance from (4,5) to (6,7): |4−6| + |5−7| = 2 + 2 = **4**. Euclidean for the same pair = 2.83.

### Worked example 4 – regression
Neighbour values for K = 3 are 10, 14, 12 → predicted value = (10+14+12)/3 = **12**.

### Choosing K
- Small K → noisy, **overfits**. Large K → smooth, may **underfit**.
- Use an **odd K** for two classes (avoids ties), **cross-validation** or the **elbow method** (plot error vs K, pick where it flattens).

### Python code (GfG style)
```python
import numpy as np
from collections import Counter

def euclidean_distance(p1, p2):
    return np.sqrt(np.sum((np.array(p1) - np.array(p2))**2))

def knn_predict(train_x, train_y, test_point, k):
    distances = []
    for i in range(len(train_x)):
        d = euclidean_distance(test_point, train_x[i])
        distances.append((d, train_y[i]))
    distances.sort(key=lambda x: x[0])
    k_labels = [label for _, label in distances[:k]]
    return Counter(k_labels).most_common(1)[0][0]

print(knn_predict([[1,2],[2,3],[3,4],[6,7],[7,8]],
                  ['A','A','A','B','B'], [4,5], 3))   # A
```
Line by line: compute distance to each point, sort, take first k labels, return the most common label. Output: `A`.

### Advantages / disadvantages
- Good: simple, no training, few settings (K and distance), works for classification and regression.
- Bad: slow prediction on big data (compares with every point), hurt by many features (**curse of dimensionality** — distances lose meaning), needs **feature scaling**, sensitive to noise, small K overfits.

### Uses
Recommendation systems, spam detection, customer segmentation, speech recognition.

### KNN vs K-Means (classic confusion)
| Point | KNN | K-Means |
|---|---|---|
| Type | Supervised (classification) | Unsupervised (clustering) |
| K means | Number of neighbours | Number of clusters |
| Needs labels | Yes | No |
| Training | None (lazy) | Iterative |

![KNN with K = 3: an unknown yellow point is surrounded by a dashed circle enclosing its three nearest neighbours, which are mostly triangles of Class B, so the new point is voted into that class](images/knn-gfg.webp)

*KNN in one picture. To classify the **unknown yellow point**, measure its distance to **every** training point, keep the **K nearest** (here **K = 3**, the dashed circle) and take a **majority vote** of their labels. For regression, take their **average** instead. Three things follow directly. First, KNN is a **lazy learner** — there is **no training phase at all**; it simply stores the data and does all the work at prediction time, which makes it **slow to predict on large datasets, O(n) per query**. Second, **K matters**: a **small K is noisy and overfits** (K = 1 follows every outlier), a **large K oversmooths and underfits**, and **an odd K is chosen for two classes to avoid a tied vote**. Third, because everything depends on distance, **features must be scaled** — otherwise a feature measured in thousands will drown one measured in decimals. Distance is usually **Euclidean**, sometimes **Manhattan** or **Minkowski**. KNN also suffers from the **curse of dimensionality**: in very high dimensions all points become roughly equidistant and "nearest" stops meaning anything. (Diagram: GeeksforGeeks, "K-Nearest Neighbours".)*
KNN just asks its closest neighbours and copies the majority.

### Common exam traps & quick MCQ facts
- KNN = **classification** algorithm (supervised); not clustering or association.
- Lazy learner, non-parametric, instance-based.
- No training phase; all work at prediction time.
- Default distance = Euclidean. p=1 Minkowski = Manhattan; p=2 = Euclidean.
- Classification = majority vote; regression = average.
- Odd K avoids ties in 2-class problems.
- Small K → overfitting; large K → underfitting.
- Scale features before KNN.
- Curse of dimensionality hurts KNN.
- K in KNN ≠ K in K-Means.

### How to answer the previous questions
- **MCQ "K nearest neighbor algorithm is part of:"** → **Classification** (supervised learning).
- If a numeric question is asked: list all distances in a table, sort, take K, vote (like example 1). If it asks "what is KNN?": definition + 4 steps + distance formulas + example + pros/cons.

*Source (GfG): k-nearest-neighbours (plus search summary of how-to-find-the-optimal-value-of-k-in-knn) — https://www.geeksforgeeks.org/machine-learning/k-nearest-neighbours/. Feature scaling need, the distance table, examples 2-4 and the KNN vs K-Means table are not from GfG.*

**Previous MCQ questions:**
- **K nearest neighbor algorithm is part of:** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 172 (ET: N/A)]*

## Genetic Algorithm (1, 0)

### What is it?
A genetic algorithm (GA) is a **population-based optimisation** method inspired by **natural selection** ("survival of the fittest"). Good solutions "survive" and mix to make better ones. It needs **no gradient**, so it works on non-linear, non-convex and multimodal problems. It is a **probabilistic** (random-guided) search, not a fixed step-by-step one.

**Analogy:** a farmer keeps the best cows and bulls, breeds them, and over many generations the herd improves.

### Terms
| Term | Meaning |
|---|---|
| **Population** | A group of candidate solutions (keeps diversity, avoids local optima) |
| **Chromosome / Individual** | One full encoded solution |
| **Gene** | One part (variable) of a chromosome |
| **Fitness function** | Scores how good a solution is |
| **Encoding** | Binary (0/1 string), real-valued, or permutation (ordered list, e.g. city order in TSP) |
| **Generation** | One round of the loop |
| **Termination criteria** | When to stop |

### Genetic operators (the exam answer: selection, crossover, mutation)
- **Selection:** choose the fittest as parents. Methods: **Roulette wheel** (chance proportional to fitness), **Tournament** (pick a few at random, the fittest wins), **Stochastic universal sampling** (equally spaced pointers, less bias).
- **Crossover:** mix two parents to make children. Types: **one-point**, **multi-point**, **uniform**, Davis order (OX1, for permutations).
- **Mutation:** small random change to keep variety and avoid getting stuck. Types: **bit-flip**, swap, scramble, inversion.
- **Not operators:** *Population, Gene, Individual* are data elements, not operators. In the MCQ, **Mutation** is the operator.

### Steps
1. Create a random **population** inside the allowed range.
2. Compute **fitness** of each.
3. **Select** parents.
4. **Crossover** to make offspring.
5. **Mutate** offspring.
6. Replace the old generation with the new one.
7. Check the stop rule: max generations, target fitness reached, no improvement (stagnation), or time limit.
8. Return the best solution.

### Worked example (calculated, binary encoding)
Goal: maximise f(x) = x² for x from 0 to 31 (5-bit chromosome).
- Parents: **01101** (x=13, f=169) and **11000** (x=24, f=576).
- **One-point crossover** after bit 2: 01|101 and 11|000 → children **01000** (x=8, f=64) and **11101** (x=29, f=841).
- **Bit-flip mutation** on child 1, bit 1: 01000 → 11000 (x=24, f=576).
- The child 11101 (f = 841) is better than both parents. Repeating this over generations moves toward 11111 (x=31).

**Roulette wheel example:** fitness 169, 576, 64, 361 → total 1170. Probability of choosing the second = 576/1170 = 0.49.

### GfG demo parameters
Population 40, generations 100, x range −1.0 to 2.0, crossover probability 0.9, mutation probability 0.2; fitness `x·sin(10πx)+1` (a multimodal function). Uses tournament selection, arithmetic crossover, and normal-distribution mutation.

### Uses
Travelling Salesman Problem, timetable and job scheduling, feature selection, tuning neural-network weights and hyper-parameters, function optimisation.

### Advantages / disadvantages (not from GfG)
- Good: no gradient needed, works on complex search spaces, can find global optima, parallel-friendly.
- Bad: slow (many fitness evaluations), no guarantee of the best answer, many settings to tune (population size, rates), design of fitness function is hard.

### GA vs hill climbing (not from GfG)
Hill climbing keeps one solution and can get trapped in a local maximum. GA keeps many solutions and uses mutation to explore, so it is less likely to get trapped.

| Step | What happens | The biology it copies |
|---|---|---|
| 1 | **Initial population** — generate many random candidate solutions, each encoded as a **chromosome** (often a bit string) | a starting gene pool |
| 2 | **Fitness function** — score how good each candidate is | survival pressure |
| 3 | **Selection** — pick parents, with fitter ones more likely to be chosen (roulette-wheel, tournament, rank) | survival of the fittest |
| 4 | **Crossover** — combine two parents' chromosomes to make children (single-point, two-point, uniform) | reproduction |
| 5 | **Mutation** — randomly flip a few bits, at a **low rate** | random genetic mutation |
| 6 | **New generation** replaces the old, and the loop repeats until a fitness target or a generation limit is reached | evolution |

**What the two operators are each for** is the examined point. **Crossover exploits** — it
recombines good material that already exists. **Mutation explores** — it injects new material
and is the only thing that can **rescue the search from a local optimum** once the population
has converged. The mutation rate must stay **low** (typically ~0.1-1%), because a high rate
degenerates the whole process into random search.

A GA is a **population-based, stochastic, heuristic** search — so it **does not guarantee the
optimal answer**, only a good one in reasonable time, and it is used where the search space
is huge and gradient methods do not apply: scheduling, routing, timetabling, antenna design
and neural-network architecture search.
The loop repeats until a stop rule is met. Each generation is usually fitter.

### Common exam traps & quick MCQ facts
- GA operators: **selection, crossover, mutation** (not population/gene/individual).
- Based on natural selection / evolution (Darwin).
- Population-based, no gradient needed.
- Encodings: binary, real-valued, permutation.
- Selection methods: roulette wheel, tournament, SUS.
- Crossover: one-point, multi-point, uniform, OX1.
- Mutation keeps diversity and avoids local optima.
- Fitness function measures solution quality.
- Classic uses: TSP, scheduling, feature selection.
- Stop rule examples: max generations, target fitness, stagnation, time.

### How to answer the previous questions
- **MCQ "Which is a Genetic algorithm operator?":** pick **Mutation** (or Crossover/Selection if given). Reject Population, Gene, Individual and unrelated words.
- If a written question appears: define GA, give the 8 steps with the loop diagram, explain the three operators with one example each (use the 5-bit example), and list uses.

*Source (GfG): genetic-algorithms (dsa), crossover-in-genetic-algorithm (search summary) — https://www.geeksforgeeks.org/dsa/genetic-algorithms/ , https://www.geeksforgeeks.org/genetic-algorithms/. The GA vs hill-climbing line, the 5-bit worked example and the advantages/disadvantages are not from GfG.*

**Previous MCQ questions:**
- **নিচের কোনটি Genetic algorithm এর একটি operator?** *[BPSC Assistant Network Engineer 2019 compact it 196 (ET: N/A)]*

## Dimensionality Reduction (PCA) (1, 0)

### What is it?
Dimensionality reduction cuts the **number of features** (columns) but keeps the **important information**. The MCQ answer for "reducing dimensionality while keeping essential characteristics" is **Principal Component Analysis (PCA)**.

GfG: PCA "reduces the number of features in a dataset while keeping the most important information" by "transforming correlated features into a smaller set of uncorrelated components."

**Analogy:** a 3D object casts a 2D shadow. Choose the angle where the shadow keeps the most shape. PCA finds that best angle for your data.

### Why do it?
- Faster training, less storage.
- Less overfitting (removes extra features).
- Easier visualisation (2D/3D).
- Fights the **curse of dimensionality** (with many features, data becomes sparse and distances lose meaning).
- Removes noise and handles correlated features (multicollinearity).

### Two families
| | Feature selection | Feature extraction |
|---|---|---|
| Idea | **Keep** the best original features | **Make new** features from the old ones |
| Methods | Filter, Wrapper, Embedded, Missing-value ratio, Backward elimination, Forward selection, Random-forest importance | **PCA**, Factor Analysis, **ICA** |
| Result | Original columns (easy to explain) | New mixed columns (hard to explain) |

### PCA in simple steps (GfG)
1. **Standardise** the data: `Z = (X − μ) / σ` (mean 0, standard deviation 1).
2. Compute the **covariance matrix**: `cov(x1,x2) = Σ(x1i − x̄1)(x2i − x̄2) / (n−1)`.
3. Find **eigenvectors and eigenvalues** (`A·X = λ·X`: A only stretches X by the number λ).
4. Sort by eigenvalue (largest first). These are the **principal components**: **PC1** = direction of maximum variance, **PC2** = next best direction, perpendicular to PC1.
5. Keep the top k (often enough to explain about 95% of variance) and project the data.
- Result: new features that are **uncorrelated**, ordered by importance. PCA was introduced by **Karl Pearson (1901)**.
- PCA is **unsupervised** and linear.

### Worked example (own numbers, calculated)
Suppose after standardising, the covariance matrix is `[[2, 1],[1, 2]]`.
1. Solve `det(C − λI) = 0` → `(2−λ)² − 1 = 0` → `λ = 3` or `λ = 1`.
2. For λ = 3: `(2−3)x + y = 0` → y = x → eigenvector **(1, 1)/√2** → PC1.
3. For λ = 1: eigenvector **(1, −1)/√2** → PC2 (perpendicular to PC1).
4. Variance explained: PC1 = 3/(3+1) = **75%**, PC2 = 25%.
5. Keep only PC1 → 2 features become 1 and we keep 75% of the information.

### Python snippet (GfG style)
```python
from sklearn.preprocessing import StandardScaler
from sklearn.decomposition import PCA

X_scaled = StandardScaler().fit_transform(X)   # step 1: standardise
pca = PCA(n_components=2)                      # keep 2 components
X_pca = pca.fit_transform(X_scaled)            # steps 2-5 done inside
print(pca.explained_variance_ratio_)           # share of variance per component
```
Line by line: scale features, ask for 2 components, fit and transform, print how much variance each keeps.

### PCA vs other methods (not from GfG)
| Point | PCA | LDA | Feature selection |
|---|---|---|---|
| Supervised? | No | Yes | Depends |
| Goal | Max variance | Max class separation | Keep best columns |
| New features? | Yes | Yes | No |

### Uses
Text classification, image compression and retrieval, gene-expression analysis, intrusion detection, noise reduction, outlier detection.

### Good and bad (GfG)
- Good: handles multicollinearity, reduces noise, compresses data, speeds up processing, can reveal outliers.
- Bad: components are hard to interpret, **sensitive to scaling**, some information is lost, assumes **linear** relationships, costly on very large data, hard to choose k.

![Two scatter plots side by side: before PCA the data is plotted on the first two original standardized features and the two classes overlap along a diagonal, and after PCA the same data is projected onto two principal components and the classes separate along the first component](images/pca-gfg.webp)

*The same data before and after PCA. On the left the two classes lie along a **diagonal**, meaning the two original features are **correlated** — they are partly saying the same thing. On the right PCA has **rotated the axes** so the new axis, **Principal Component 1, points along the direction of greatest variance**, and the classes now separate neatly along it. That is all PCA does: find new, **uncorrelated (orthogonal)** axes ordered by how much variance each explains, then keep the top k and throw the rest away. The steps are **standardise → covariance matrix → eigenvectors and eigenvalues → keep the top-k eigenvectors → project**, and the key correspondence is that **each eigenvector is a principal component and its eigenvalue is the variance that component explains** — so you keep components until they account for, say, 95% of the total variance. Two cautions that get examined: PCA is **unsupervised** (it never looks at the labels) and the new components are **mathematical combinations of the originals, so they lose their real-world meaning** — you can no longer say "this axis is income". It is used to speed up training, to fight the curse of dimensionality, and to make high-dimensional data visualisable in 2-D. (Diagram: GeeksforGeeks, "Principal Component Analysis (PCA)".)*
PCA rotates the axes to the directions with the most variance and drops the weak ones.

### Common exam traps & quick MCQ facts
- Reducing dimensions while keeping essential information = **PCA**.
- PCA is **unsupervised** and linear.
- Always **standardise** before PCA.
- PC1 has the **largest variance**; components are **orthogonal** (uncorrelated).
- Uses eigenvectors (direction) and eigenvalues (importance).
- Number of components ≤ number of original features.
- Feature selection keeps original features; feature extraction creates new ones.
- Introduced by Karl Pearson, 1901.
- PCA is feature **extraction**, not feature selection.
- Curse of dimensionality = too many features make learning hard.

### How to answer the previous questions
- **MCQ "process of reducing dimensionality while maintaining essential characteristics":** **Dimensionality reduction / PCA** (if the options are PCA, clustering, regression, etc., choose PCA).
- For a written version: define, give reasons (speed, overfitting, visualisation), list the 5 steps, show the small eigenvalue example, add pros and cons.

*Source (GfG): dimensionality-reduction, principal-component-analysis-pca — https://www.geeksforgeeks.org/machine-learning/dimensionality-reduction/ , https://www.geeksforgeeks.org/principal-component-analysis-pca/. The worked example, PCA-vs-LDA table, and Karl Pearson date are not from GfG (verify the date).*

**Previous MCQ questions:**
- **What is the process of reducing the dimensionality of data while maintaining itsessential characteristics-** *[Combined Bank Officer (IT) 04.10.2024 compact it 14 (ET: BIBM)]*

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

![Three scatter plots of two classes with a decision boundary drawn through each: under-fitting with a straight line that misclassifies many points, appropriate fitting with a smooth curve, and over-fitting with a wildly contorted boundary that wraps around individual points](images/overfitting-gfg.webp)

*The same data, three boundaries. **Under-fitting (left):** the model is **too simple** to capture the pattern — a straight line where a curve is needed — so it performs **badly on both the training data and the test data**. That is **high bias**. **Appropriate fit (middle):** a smooth boundary that captures the real shape and ignores the noise. **Over-fitting (right):** the model is **too complex** and has bent itself around individual points, effectively **memorising the training set including its noise** — so it scores **excellently on training data and badly on test data**. That is **high variance**, and the gap between training and test accuracy is exactly how you detect it. The fixes differ: **under-fitting** needs a **more complex model, better features or longer training**; **over-fitting** needs **more training data, fewer features, regularisation (L1/L2), dropout in neural networks, pruning in trees, early stopping, or cross-validation**. The one-line summary examiners want: **under-fitting fails on both sets, over-fitting fails only on unseen data**. (Diagram: GeeksforGeeks, "Underfitting and Overfitting in Machine Learning".)*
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

## Clustering (K-Means & Hierarchical) (0, 1)

### What is clustering?
Clustering is **unsupervised**. It groups similar data points together without labels. If class labels are unknown, the task is clustering. Points inside a cluster are more similar to each other than to points in other clusters.

**Analogy:** sorting a basket of mixed fruits into piles by looking at them, without anyone telling you the names.

### Types of clustering (overview)
- **Partitioning:** K-Means.
- **Hierarchical:** agglomerative, divisive.
- **Density-based:** DBSCAN (not from GfG).
- Uses: customer segmentation, image compression, anomaly detection, document grouping.

### K-Means
1. Choose **K** (number of clusters).
2. Pick K random **centroids** (initialisation).
3. **Assign** each point to the nearest centroid (Euclidean distance `d = √Σ(xi − ci)²`).
4. **Update** each centroid = mean of its points `cj = (1/|Cj|) Σ xi`.
5. Repeat 3–4 until centroids stop moving (or max iterations).
- Goal: minimise the sum of squared distances to the centroids.
- Choose K with the **Elbow method** (plot total squared error vs K; pick the "elbow" bend).
- Weak points: must know K, sensitive to first centroids and outliers, assumes round, similar-size clusters.
- Uses (GfG): customer segmentation, image compression, anomaly detection, document clustering, organising large datasets.

#### K-Means worked example (own numbers, calculated)
1-D points: 1, 2, 3, 10, 11, 12. K = 2. Start centroids c1 = 1, c2 = 10.
- **Iteration 1 – assign:** 1→c1 (0), 2→c1 (1 vs 8), 3→c1 (2 vs 7), 10→c2, 11→c2, 12→c2. Clusters: {1,2,3} and {10,11,12}.
- **Update:** c1 = (1+2+3)/3 = **2**, c2 = (10+11+12)/3 = **11**.
- **Iteration 2 – assign:** same clusters. Centroids do not move → **converged**.

#### 2-D assignment example
Centroids C1 (1,1), C2 (5,5). Point (2,2): d to C1 = √2 = 1.41; d to C2 = √18 = 4.24 → assign to **C1**.

### Hierarchical clustering
- Builds a **tree of clusters**. **No need to give K first.** Shown as a **dendrogram** (shorter link = more similar; cut the tree at a height to get clusters).
- **Agglomerative (bottom-up):** every point starts alone → merge the two closest clusters → update distances → repeat till one cluster.
- **Divisive (top-down):** start with one cluster → split repeatedly.
- **Linkage (distance between clusters):**
  - **Single:** minimum distance between any two points (long, chain-like clusters; sensitive to outliers).
  - **Complete:** maximum distance.
  - **Average:** average of all pair distances.
  - **Ward:** smallest increase in squared error.
- Bad: heavy on big data, sensitive to outliers; once merged cannot undo (not from GfG).

### Worked example (single linkage, five points)
Question: P1(0.07,0.83), P2(0.85,0.14), P3(0.66,0.89), P4(0.49,0.64), P5(0.80,0.46). Group the first two points.
- Under single linkage the first merge is simply the **closest pair of points**. Compute Euclidean distance for all pairs:
  - P1–P2 1.041, P1–P3 0.593, P1–P4 0.461, P1–P5 0.818, P2–P3 0.774, P2–P4 0.616, P2–P5 **0.324**, P3–P4 **0.302**, P3–P5 0.452, P4–P5 0.359.
- The **smallest distance is P3–P4 = 0.302**, so the first two points grouped are **P3 and P4**.
- Next smallest is P2–P5 = 0.324, which forms the second cluster.
- Next step (single linkage): distance between cluster {P3,P4} and P5 = min(P3–P5 0.452, P4–P5 0.359) = 0.359; to P1 = min(0.593, 0.461) = 0.461. Cluster {P2,P5} to {P3,P4} = min(0.774, 0.616, 0.452, 0.359) = **0.359**, so these two clusters merge next.

Sample single-link distance check: P3–P4 = √((0.66−0.49)² + (0.89−0.64)²) = √(0.0289 + 0.0625) = √0.0914 = 0.302.

### Comparison
| | K-Means | Hierarchical |
|---|---|---|
| Need K first? | Yes | No |
| Output | Flat clusters | Dendrogram (tree) |
| Speed | Fast on big data | Slow on big data |
| Result stability | Changes with random start | Same each run |
| Cluster shape | Round | Depends on linkage |

### Clustering vs classification
| | Clustering | Classification |
|---|---|---|
| Labels | None | Given |
| Learning | Unsupervised | Supervised |
| Output | Groups discovered | Predefined classes |

![A dendrogram joining six items p, q, r, s, t and u into progressively larger clusters, with the height of each horizontal join showing the distance at which the two groups merged](images/dendrogram-gfg.webp)

![K-means assigning points to the nearest centroid: three red crosses mark the centroids and every point is joined by a line to its nearest one, forming three clusters](images/kmeans-gfg.webp)

*The two clustering families, and they work in opposite ways. **Top — hierarchical (agglomerative):** start with **every point as its own cluster**, repeatedly **merge the two closest clusters**, and stop when one cluster remains. The result is a **dendrogram**, and the **height of each horizontal bar is the distance at which that merge happened** — so you choose the number of clusters *afterwards*, by **cutting the dendrogram at a chosen height**, which is this method's big advantage: **k does not have to be decided in advance**. (Divisive hierarchical clustering is the same thing top-down.) **Bottom — K-means:** you **must choose k first**; the algorithm then places k **centroids**, assigns every point to its **nearest centroid**, recomputes each centroid as the **mean of its members**, and repeats until nothing moves. It is **much faster, O(n·k·i) against hierarchical's O(n³)**, which is why it is used on large data — but it is **sensitive to the initial centroid positions** (hence **k-means++**) and to outliers, and it **assumes roughly spherical, equal-sized clusters**. To pick k, use the **elbow method** (plot within-cluster sum of squares against k and look for the bend) or the **silhouette score**. Both are **unsupervised** — no labels anywhere. (Diagrams: GeeksforGeeks, "Hierarchical Clustering" and "K-Means Clustering".)*
Agglomerative clustering keeps merging the closest pair until everything is one tree.

### Common exam traps & quick MCQ facts
- Clustering = unsupervised, no labels.
- K-Means: K = number of clusters, centroid = mean, distance = Euclidean.
- Elbow method chooses K.
- K-Means is sensitive to initial centroids and outliers.
- Hierarchical needs no K; output = dendrogram.
- Agglomerative = bottom-up; divisive = top-down.
- Single linkage = minimum distance; complete = maximum.
- Ward minimises the increase in squared error.
- First merge in single linkage = closest pair of points.
- K-Means ≠ KNN.

### How to answer the previous questions
- **Single-linkage five-point question:** compute all 10 pairwise Euclidean distances, find the smallest (**P3–P4 = 0.302**), and state that P3 and P4 are grouped first. Show the distance table and (optionally) the next merge.
- For theory: definition, K-Means steps with example, hierarchical steps, linkage types, comparison table.

*Source (GfG): hierarchical-clustering, k-means-clustering-introduction, ml-types-of-linkages-in-clustering (search summary) — https://www.geeksforgeeks.org/machine-learning/hierarchical-clustering/ , https://www.geeksforgeeks.org/machine-learning/k-means-clustering-introduction/. K-Means worked example, density-based note, clustering-vs-classification table and the extra linkage step are not from GfG.*

**Previous Written questions:**
- **Consider the five points: P1 (0.07, 0.83), P2 (0.85, 0.14), P3 (0.66, 0.89), P4 (0.49, 0.64), and P5 (0.80, 0.46). Group first two points considering single-linkage hierarchical clustering technique.** *[Milk Vita Assistant Manager (CSE/MIS) 2023 compact it 473 (ET: N/A)]*

## Ensemble Learning (Bagging, Boosting, Weak vs Strong Learner) (0, 1)

### Idea
Ensemble learning combines **many models** to get a better and more stable prediction than one model. GfG: it "enhances accuracy, minimizes variance, and reduces overfitting." Each single model is a **weak learner** (only a little better than guessing). The combined result is a **strong learner**.

**Analogy:** "Wisdom of the crowd." Asking 100 people to guess the weight of an ox gives a better answer on average than one expert.

- **Weak learner:** a simple model with modest accuracy (e.g. a shallow decision tree / "stump"), just better than random (accuracy a little above 50% for two classes).
- **Strong learner:** a model with high accuracy, built by combining many weak learners.
- Key idea: errors of different models are partly **independent**, so they cancel when combined.

### Three main approaches (GfG)
#### 1. Bagging (Bootstrap Aggregating)
- Make many training subsets by **bootstrapping** (random sampling **with replacement**).
- Train models **in parallel** and independently, one per subset.
- Combine: **average** (regression) or **majority vote** (classification).
- Reduces **variance** (helps against overfitting). Good for high-variance models like deep decision trees.
- Examples: **Random Forest** = many decision trees + random feature choice at each node; **Bagged Decision Trees**.
- Uses: Random Forests, credit-risk assessment, medical diagnosis.

#### 2. Boosting
- Train models **one after another**. Each new model **fixes the errors** of the previous ones. Misclassified examples get more weight.
- Combine: weighted vote (classification) / weighted sum (regression).
- Reduces **bias**. Works well with weak learners.
- Examples: **AdaBoost** (re-weights misclassified instances), **Gradient Boosting** (fits the residual errors), **XGBoost** (optimised, regularised, parallel; popular in competitions).
- Use: fraud detection.

#### 3. Stacking
Different model types (e.g. decision tree, logistic regression, neural network) make predictions. A **meta-model** learns how to combine them. Variants: **generalized stacking**, **stacking with cross-validation**, **multi-layer stacking**.

### Step-by-step flow
**Bagging:** (1) draw N bootstrap samples; (2) train one model on each; (3) all models predict; (4) vote or average.
**Boosting:** (1) train model 1; (2) find its mistakes; (3) increase the weight of mistakes; (4) train model 2 on the weighted data; (5) repeat; (6) final = weighted vote.

### Worked example (own numbers, calculated)
**Voting:** three classifiers predict for one email: Spam, Spam, Not-spam → majority = **Spam**.

**Why voting helps:** each of 3 independent models is 70% correct. Majority is correct if at least 2 are right:
`P = 3·(0.7²·0.3) + 0.7³ = 3·0.147 + 0.343 = 0.441 + 0.343 = 0.784` → **78.4%** > 70%.

**Regression averaging:** models predict 40, 44, 42 → bagged prediction = (40+44+42)/3 = **42**.

**Bootstrap fact:** a bootstrap sample of size N from N items has on average about **63%** unique items (the rest are repeats) — the left-out ≈37% is called **out-of-bag** data (not from GfG).

### Bagging vs Boosting (GfG table)
| Point | Bagging | Boosting |
|---|---|---|
| Training | Parallel, independent | Sequential, dependent |
| Reduces | Variance | Bias |
| Data samples | Random bootstrap | Reweighted to focus on errors |
| Error handling | Equal treatment | Focus on misclassified |
| Overfitting | Less sensitive | More prone |
| Parallel computing | Supported | Not supported |
| Noise/outliers | Robust | Sensitive |
| Example | Random Forest | AdaBoost, XGBoost |

**When to choose:** bagging for high-variance overfitting (deep trees); boosting for underfitting and when you need top accuracy.

### Weak vs strong learner
| Point | Weak learner | Strong learner |
|---|---|---|
| Accuracy | Slightly > random | High |
| Complexity | Simple (stump) | Complex / ensemble |
| Role | Building block | Final model |

### Pros and cons
- Good: higher accuracy, less overfitting, more stable.
- Bad: slower to train and run, harder to explain (less interpretable), more memory.

![Bagging: three different subsets of the training data each train their own base model in parallel, and their outputs are combined by most-frequent or average prediction](images/bagging-gfg.webp)

![Boosting: a base model is trained and makes a prediction, the training data is then modified based on that prediction and fed to the next model, and so on in sequence](images/boosting-gfg.webp)

***Ensemble learning** means combining several **weak learners** — models only slightly better than guessing — into one **strong learner**, and the two ways of doing it are genuinely different. **Bagging (top)** trains the models **in parallel**, each on a **different random subset of the data drawn with replacement (bootstrap)**, then combines them by **voting (classification) or averaging (regression)**. Because the models are independent and their errors cancel, bagging **reduces variance**, which is exactly what an overfitting model needs — **Random Forest** is bagging applied to decision trees, with the extra twist of also sampling features at each split. **Boosting (bottom)** trains them **sequentially**, and the arrow between stages is the point: **each new model is trained on data reweighted to emphasise what the previous model got wrong**. That **reduces bias** and usually gives higher accuracy, at the cost of being **slower (it cannot be parallelised) and more prone to overfitting noisy data** — **AdaBoost, Gradient Boosting and XGBoost** are the names. The exam contrast in one line: **bagging is parallel and fights variance; boosting is sequential and fights bias**. The third method, **stacking**, trains a meta-model to combine the others' outputs. (Diagrams: GeeksforGeeks, "A Comprehensive Guide to Ensemble Learning".)*
Many small models vote together. The crowd is better than one member.

### Common exam traps & quick MCQ facts
- Ensemble = combine many models for better accuracy.
- Bagging = parallel, bootstrap, reduces **variance**; Boosting = sequential, reduces **bias**.
- Random Forest = bagging of decision trees.
- AdaBoost, Gradient Boosting, XGBoost = boosting.
- Stacking uses a **meta-model**.
- Classification combine = voting; regression combine = averaging.
- Bootstrap = sampling with replacement.
- Boosting is more sensitive to noise/outliers than bagging.
- Weak learner = a bit better than random guessing.
- Bagging can run in parallel; boosting cannot.

### How to answer the previous questions
- **"Weak and strong learner, ensemble learning":** (1) define ensemble; (2) define weak learner and strong learner (table above); (3) show how weak learners become strong via bagging, boosting, stacking with one example each; (4) include the 3-model voting calculation (78.4%); (5) bagging vs boosting table; (6) pros and cons.

*Source (GfG): types-of-ensemble-learning, bagging-vs-boosting-in-machine-learning — https://www.geeksforgeeks.org/machine-learning/types-of-ensemble-learning/ , https://www.geeksforgeeks.org/machine-learning/bagging-vs-boosting-in-machine-learning/. The weak/strong learner definitions, voting calculation, bootstrap 63% fact and pros/cons are not from GfG.*

**Previous Written questions:**
- **Weak and strong learner ensemble learning in Machine learning.** *[GTCL Assistant Engineer (CSE) 2022 compact it 686 (ET: BUET)]*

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

![Linear regression versus logistic regression: linear regression predicts continuous values with a best-fit straight line and solves regression problems, while logistic regression predicts categorical classes with a sigmoid S-curve and solves classification problems](images/logistic-vs-linear-gfg.webp)

*Despite the shared name, **only one of these is a regression algorithm**. **Linear regression** fits a **straight line, y = wX + b**, and predicts a **continuous number** — a house price, a temperature; it is judged by **MSE / RMSE / R²**. **Logistic regression** takes the same `z = w·X + b` but pushes it through the **sigmoid function σ(z) = 1/(1+e⁻ᶻ)**, which squashes any input into the **range 0 to 1** — so the output is a **probability**, and a **threshold (normally 0.5)** turns it into a class. **It is a classification algorithm**, judged by **accuracy, precision, recall and F1**, and trained with **log loss / cross-entropy**, not MSE. That naming trap is the single most common question on this topic. The reason the S-curve is needed is visible in the picture: a straight line would happily predict a probability of 1.4 or −0.2, which is meaningless. Logistic regression comes in **binary**, **multinomial** (three or more unordered classes, via softmax) and **ordinal** forms, and its own appeal is that the **coefficients remain interpretable** — you can say how much each feature pushes the odds up or down, which is why it is still standard in credit scoring and medical risk models. (Diagram: GeeksforGeeks, "Understanding Logistic Regression".)*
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

## Expert Systems & Rule-Based Systems (0, 0)

**Why it may come:** the "AI & Expert Systems" section of the question bank exists, and forward/backward chaining and MYCIN are classic AI exam items.

### Definition
An expert system is an AI program that **imitates a human expert** in one field (like a doctor, engineer or lawyer). It stores knowledge and applies rules to give advice (diagnosis, troubleshooting, planning).

**Analogy:** a very experienced doctor's brain written as thousands of IF-THEN rules inside a computer.

### Why we need expert systems (GfG)
- **Preserve expertise:** knowledge stays after the expert retires.
- **Better decision support:** consistent, rule-based advice.
- **Save time and cost:** automates specialist-level tasks.
- **Accessibility:** ordinary users get expert-level guidance.

### Four main components
| Component | Job |
|---|---|
| **Knowledge base** | Facts, IF-THEN rules and relationships from experts. The most important part; decides system quality |
| **Inference engine** | The reasoner. Matches facts with rules to derive conclusions (forward / backward chaining) |
| **User interface** | Lets the user enter symptoms/data and see advice (CLI, GUI, web, chatbot) |
| **Explanation module** | Shows *why* a question was asked and *how* the answer was reached |

Extra parts often drawn in textbooks (not from GfG): **working memory** (current facts) and **knowledge acquisition** module (to add knowledge).

### Inference strategies
| Strategy | Direction | Best for |
|---|---|---|
| **Forward chaining** | Data-driven: start from facts, fire rules | All input data known; monitoring, recommendation |
| **Backward chaining** | Goal-driven: start from a hypothesis, look for proof | Diagnosis, verification, troubleshooting |

#### Forward chaining (GfG)
1. Start with known facts. 2. Apply rules whose conditions match. 3. Add the new facts. 4. Repeat until no rule applies or goal is reached.
- Example: Fact: fever. Rule: fever AND rash → possible measles. Then check more symptoms.
- Good: simple, automatic, finds all inferences. Bad: inefficient for a specific goal, memory heavy, slow with large rule sets.

#### Backward chaining (GfG)
1. Begin with the goal. 2. Find rules that conclude the goal. 3. Check their conditions (create sub-goals). 4. Work back recursively until base facts are reached.
- Example: Goal: why is the network down? Rule: router malfunction → network down. Verify the router.
- Good: goal-oriented, less memory, good for interactive diagnosis. Bad: complex (recursive), needs a predefined goal, hard with multiple goals.

| Feature | Forward | Backward |
|---|---|---|
| Approach | Data-driven | Goal-driven |
| Start | Known facts | Goal |
| Memory | More | Less |
| Implementation | Simple | More complex |
| Suited for | Dynamic environments | Diagnostic / interactive |

#### Worked example (own numbers, calculated)
Rules: R1: A AND B → C. R2: C → D. R3: D AND E → G. Facts: A, B, E. Goal: G.
- **Forward:** R1 fires (A, B true) → add C. R2 fires → add D. R3 fires (D, E true) → add **G**. Goal reached.
- **Backward:** To prove G, need D and E. E is a fact. To prove D, need C (R2). To prove C, need A and B (R1) — both facts. So G is proved.

### Working steps
User gives input → stored as facts in working memory → inference engine finds matching rules → new facts derived → repeat until conclusion → explanation module shows reasoning.

### Famous systems
**MYCIN** (bacterial infections, 1970s), **DENDRAL** (chemical structure), **XCON** (computer configuration).

### Types by knowledge form (GfG)
- **Rule-based:** `IF temperature high AND cough present THEN infection likely`. Easy, transparent.
- **Frame-based:** structured objects with attributes and values.
- **Fuzzy logic:** partial truths ("slightly high temperature").
- **Neural-network based:** rules + pattern learning.
- **Neuro-fuzzy:** fuzzy logic + neural nets.

### Expert system vs machine learning
| Point | Expert system | ML |
|---|---|---|
| Knowledge from | Human experts | Data |
| Learns by itself? | No | Yes |
| Explanation | Easy (rules) | Often black box |
| Best for | Well-defined problems | Data-driven problems |

### Good and uses
- Good: 24/7 expert advice, consistent, saves cost, keeps expert knowledge, many queries at once, works in risky places.
- Uses: medical diagnosis, fraud and credit scoring, tech support, production planning, tutoring.
- Weak: no automatic learning, needs regular knowledge updates, struggles outside its narrow domain (not from GfG).

![Expert system architecture: knowledge from an expert user feeds the knowledge base, which exchanges information with the inference engine, which communicates through the user interface with a non-expert user](images/expert-system-arch-gfg.webp)

*The architecture, and the three boxes in the middle are the exam answer. The **knowledge base** stores the domain facts and **IF-THEN rules** — it is *what the system knows*. The **inference engine** is the **reasoning part**: it applies those rules to the user's facts to reach a conclusion, either by **forward chaining** (from the known facts towards a conclusion — data-driven, good for monitoring) or **backward chaining** (from a hypothesis back to the facts that would support it — goal-driven, good for diagnosis). The **user interface** lets a **non-expert** ask questions in ordinary terms. Two components not drawn here are regularly asked about: the **explanation module**, which answers "why did you conclude that?" by showing the chain of rules used — this is what makes expert systems **transparent, unlike a neural network** — and the **knowledge acquisition module**, through which the **knowledge engineer** loads what the human expert knows. Note the two different people in the picture: the **expert** supplies the knowledge **once**, while the **non-expert user** consults the system **many times** — capturing scarce expertise and making it reusable is the entire business case. (Diagram: GeeksforGeeks, "Expert Systems".)*
The inference engine combines the user's facts with the knowledge base and can explain its answer.

### Common exam traps & quick MCQ facts
- Expert system = imitates a human expert in a narrow domain.
- Four components: knowledge base, inference engine, user interface, explanation module.
- Knowledge base = heart of the system.
- Forward chaining = data-driven; backward chaining = goal-driven.
- Diagnosis usually uses backward chaining.
- MYCIN = bacterial infections; DENDRAL = chemistry; XCON = computer configuration.
- Rule form: IF condition THEN action.
- Expert systems do **not** learn automatically.
- Explanation module = answers "why" and "how".
- Fuzzy logic handles uncertainty.

### How to answer the previous questions
This topic has no direct past question. For a likely question "explain expert system": (1) definition, (2) draw the component diagram, (3) explain each component, (4) forward vs backward chaining, (5) examples (MYCIN), (6) pros/cons, (7) expert system vs ML table.

*Source (GfG): expert-systems, what-are-the-different-components-of-an-expert-system (search summary), forward-chaining-and-backward-chaining-inference-in-rule-based-systems — https://www.geeksforgeeks.org/artificial-intelligence/expert-systems/ , https://www.geeksforgeeks.org/artificial-intelligence/forward-chaining-and-backward-chaining-inference-in-rule-based-systems/. The A/B/C rule example, working-memory note and limits line are not from GfG.*

## Natural Language Processing (NLP) (0, 0)

**Why it may come:** chatbots and LLM questions are frequent. NLP is the natural next question ("how does a computer understand language?").

### Definition
NLP helps computers **understand, interpret and produce human language** (text and speech). It is a branch of AI. It studies structure, meaning and context of language.

**Simple example (GfG):** "Ravi is happy with the new phone." An NLP system can find that Ravi is a **person**, phone is an **object**, the sentiment is **positive**, and the topic is a **product review**.

**Analogy:** a very fast reader who can split a sentence into words, know each word's role, understand the feeling, and then write a reply.

### Steps (pipeline)
1. **Input:** text, or speech converted to text (speech recognition).
2. **Pre-processing:**
   - normalisation (remove unwanted characters),
   - **tokenisation** (split into words/units),
   - **case folding** (all lower case),
   - **stop-word removal** ("is", "the"),
   - **stemming / lemmatisation** (back to base word, "running" → "run").
3. **Language analysis:** part-of-speech (POS) tags, word relations (syntax), meaning (semantics), word-sense disambiguation, **named entity recognition (NER)**, sentiment (positive / negative / neutral).
4. **Text representation:** turn words into numbers (vectors).
   - Traditional: word counts, importance scores (e.g. TF-IDF, not named on the GfG page).
   - **Word embeddings:** dense vectors that capture similar meaning.
   - **Contextual embeddings:** vector depends on the sentence.
5. **Model training:** traditional = statistical models with hand-made features; modern = **neural networks**, fine-tuning pre-trained large language models.
6. **Output:** text reply, voice reply, translation, summary, or prediction.

### Worked example – pre-processing (own example)
Sentence: "The cats are running fast!"
1. Lower case: "the cats are running fast!"
2. Tokenise: [the, cats, are, running, fast, !]
3. Remove stop words and punctuation: [cats, running, fast]
4. Lemmatise: [cat, run, fast]
Result is a clean list ready for conversion into numbers.

### Worked example – bag of words (own example)
Sentences: S1 "I like AI", S2 "I like ML". Vocabulary: [I, like, AI, ML].
S1 = [1,1,1,0]; S2 = [1,1,0,1]. Each sentence becomes a count vector.

### Common tasks
- **Text classification:** assign a label (spam / not spam, topic).
- **Sentiment analysis:** emotional tone.
- **Machine translation:** one language to another.
- **NER:** find names, places, dates.
- **Summarisation:** short version of long text.
- **Question answering:** find answers in text.

### NLU vs NLG
| Term | Meaning | Example |
|---|---|---|
| **NLU** (understanding) | Read text and get meaning | Detect intent "book a ticket" |
| **NLG** (generation) | Write natural text | Chatbot reply, summary |

(Simple definitions; the GfG page names them without detail.)

### Stemming vs lemmatisation (not from GfG)
| Point | Stemming | Lemmatisation |
|---|---|---|
| Method | Chop word ending | Use dictionary / grammar |
| Result | May not be a real word ("studi") | Real base word ("study") |
| Speed | Faster | Slower |

### Applications
Voice assistants (Siri, Alexa, Google Assistant), chatbots, spam filters, auto-correct and predictive typing, translation tools, social-media sentiment, document search and recommendation.

### Why NLP is hard
Ambiguity (one word, many meanings: "bank"), context, sarcasm, grammar differences, many languages (general knowledge point, not from GfG).

| Stage | What it does | Terms you must know |
|---|---|---|
| **1. Pre-processing** | break the text up and normalise it | **tokenisation** (split into words/sub-words), **stop-word removal** (the, is, and), **stemming** (chop to a crude root: *studies → studi*) vs **lemmatisation** (reduce to a real dictionary word: *studies → study*), lower-casing |
| **2. Linguistic analysis** | label what each token is and does | **POS tagging** (noun, verb, adjective), **NER** (Named Entity Recognition — person, place, organisation, date), **parsing** (sentence structure) |
| **3. Representation** | turn words into numbers | **Bag of Words**, **TF-IDF**, and **word embeddings** (Word2Vec, GloVe, BERT) — embeddings are the advance, because they place **similar words near each other in vector space** |
| **4. Model** | do the actual task | classification, sequence-to-sequence, transformer |
| **5. Output** | translation, summary, sentiment, chatbot reply, speech | — |

**The classical linguistic levels**, which exams ask for by name: **lexical** (words),
**syntactic** (grammar and structure), **semantic** (meaning), **discourse** (how sentences
relate) and **pragmatic** (meaning in context). **NLU** (understanding) and **NLG**
(generation) are the two halves of NLP.

**Why NLP is hard** is itself a question: human language is full of **ambiguity** — lexical
(*bank* = riverbank or financial institution), syntactic (*I saw the man with the telescope*)
and referential (what does *it* refer to?) — plus sarcasm, idiom and context. **Bangla adds
its own difficulties**: a rich inflectional morphology, compound words and comparatively
little annotated training data.
Text is cleaned, understood, turned into numbers, processed by a model, and turned back into useful output.

### Common exam traps & quick MCQ facts
- NLP = computers understanding and producing human language.
- Tokenisation = splitting text into smaller units.
- Stop words = very common words (the, is) that are removed.
- Lemmatisation = reduce to dictionary base form.
- NER = find persons, places, dates.
- Embedding = word as a number vector.
- Sentiment analysis = positive / negative / neutral.
- NLU = understand; NLG = generate.
- Modern NLP uses neural networks / large language models.
- Speech recognition = audio to text.

### How to answer the previous questions
This topic has no direct previous question. For a likely "what is NLP? explain steps and applications": definition + the "Ravi" example, 6-step pipeline with the diagram, task list, applications, and why it is hard. For an LLM/chatbot question, link to the Generative AI topic: LLMs are modern NLP models.

*Source (GfG): introduction-to-natural-language-processing-nlp — https://www.geeksforgeeks.org/nlp/introduction-to-natural-language-processing-nlp/. Pre-processing and bag-of-words examples, stemming table, NLU/NLG definitions and the "hard because" line are not from GfG.*

## Gradient Descent & Backpropagation (0, 0)

**Why it may come:** questions on ANN, activation functions and loss already appear. The next step is "how does the network learn?".

### Gradient descent
- An optimisation algorithm. It **minimises the loss** by moving parameters in the direction that lowers the loss. GfG: it "updates parameters in the direction of decreasing loss."
- **Update rule:** `w = w − α · ∂L/∂w`, `b = b − α · ∂L/∂b` (α = learning rate, L = loss).
- Big α → jumps around and may not converge. Small α → very slow.
- **Analogy:** walking down a foggy hill by feeling the slope under your feet and always stepping downhill.
- Used to train linear regression, logistic regression (cross-entropy), softmax regression, neural networks, SVM (hinge loss), matrix factorization.

| Variant | Data per update | Speed / memory | Behaviour |
|---|---|---|---|
| **Batch** | All samples | Slow, high memory | Stable |
| **Stochastic (SGD)** | 1 sample | Fast, low memory | Noisy |
| **Mini-batch** | Small group (e.g. 64) | Balanced | Balanced |

- Problems: local minima, choice of learning rate, needs feature scaling.
- Better optimisers: **Adam**, **RMSprop**.

#### Worked example 1 – minimise L = w² (own numbers, calculated)
Gradient `dL/dw = 2w`. Start w = 4, α = 0.1.
- Step 1: gradient = 8 → w = 4 − 0.1·8 = **3.2**
- Step 2: gradient = 6.4 → w = 3.2 − 0.64 = **2.56**
- Step 3: gradient = 5.12 → w = 2.56 − 0.512 = **2.048**
Each step moves closer to the minimum at w = 0.

#### Worked example 2 – too large α
Same L = w², α = 1.1, w = 4: gradient 8 → w = 4 − 8.8 = −4.8; next gradient −9.6 → w = −4.8 + 10.56 = 5.76. The value grows in size each step: **diverges**.

#### Worked example 3 – linear regression update
Model `ŷ = wx + b`, loss `L = (1/2n)Σ(ŷ−y)²` (GfG). One data point x=2, y=5, start w=0, b=0, α=0.1. Prediction 0, error = −5. `dw = x·err = −10`, `db = err = −5`. New `w = 0 + 1.0 = 1.0`, `b = 0 + 0.5 = 0.5`. New prediction = 1·2+0.5 = 2.5 (closer to 5).

### Backpropagation
- GfG: "an algorithm that trains neural networks by reducing prediction error. It works by propagating errors backward, computing gradients using the chain rule and updating weights and biases."
- The method to **compute the gradient of the loss for every weight** using the **chain rule**. Then gradient descent uses these gradients to update the weights.
- **Forward pass:** input → weighted sum + bias → activation (ReLU, sigmoid) → output (softmax for classes). Compute error (e.g. MSE).
- **Backward pass:** go from output layer to input layer, compute each weight's gradient and update it.
- Formulas (GfG, sigmoid): `aj = Σ wij·xi`, `yj = 1/(1+e^−aj)`; weight change `Δwij = η · δj · Oj`; output error `δj = yj(1−yj)(ytarget − yj)`; hidden error `δj = yj(1−yj) Σ(wjk·δk)`.

#### Worked example 4 – GfG numbers
Setup: inputs 0.35 and 0.7, target 0.5, learning rate 1, sigmoid. Weights: to h1: 0.2, 0.2; to h2: 0.3, 0.3; hidden to output: 0.3 (h1), 0.9 (h2).
- **Forward:** a1 = 0.2·0.35 + 0.2·0.7 = 0.21 → y3 = 0.5522. a2 = 0.3·0.35 + 0.3·0.7 = 0.315 → y4 = 0.5781. a3 = 0.3·0.5522 + 0.9·0.5781 = 0.686 → y5 = **0.665**. Error = 0.5 − 0.665 = **−0.165**.
- **Backward:** δ5 = 0.665(1−0.665)(−0.165) = **−0.0367**. δ3 = 0.5522(1−0.5522)(0.3·−0.0367) = −0.00273. δ4 = 0.5781(1−0.5781)(0.9·−0.0367) = −0.0080.
- **Update:** w(h1→out) 0.3 → **0.2797**; w(h2→out) 0.9 → **0.8788**; input weights shift slightly (e.g. 0.2 → 0.19904).
- **After one iteration:** y5 ≈ **0.6595**, error ≈ −0.1595. Repeat until output reaches 0.5.

(An earlier version of this note showed 0.67 → 0.61; the fetched GfG page gives 0.665 → 0.6595, which is used here.)

#### Python (GfG XOR network, short form)
```python
def feedforward(self, X):
    self.hidden_output = self.sigmoid(np.dot(X, self.W1) + self.b1)
    self.predicted_output = self.sigmoid(np.dot(self.hidden_output, self.W2) + self.b2)
    return self.predicted_output

def backward(self, X, y, lr):
    out_delta = (y - self.predicted_output) * self.sigmoid_derivative(self.predicted_output)
    hid_delta = np.dot(out_delta, self.W2.T) * self.sigmoid_derivative(self.hidden_output)
    self.W2 += np.dot(self.hidden_output.T, out_delta) * lr
    self.W1 += np.dot(X.T, hid_delta) * lr
```
Line by line: forward computes predictions; backward computes the output error delta, passes it back to the hidden layer, then updates both weight matrices. GfG trains this on XOR (2-4-1 network, 10,000 epochs, learning rate 0.1).

### Problems
- **Vanishing gradient:** gradients become tiny in deep nets, learning stalls (typical with sigmoid).
- **Exploding gradient:** gradients grow too big, training becomes unstable.
- **Overfitting:** model memorises training data.

| | Backpropagation | Gradient descent |
|---|---|---|
| Job | Finds the gradients | Uses gradients to update weights |

Loss and activation summary (GfG):
| Model | Loss | Activation |
|---|---|---|
| Linear regression | MSE | Linear |
| Logistic regression | Binary cross-entropy | Sigmoid |
| Softmax regression | Categorical cross-entropy | Softmax |
| Neural network | Cross-entropy | ReLU + softmax |
| SVM | Hinge loss | Linear |

| Step | What happens | The formula |
|---|---|---|
| **1. Forward pass** | inputs flow through the layers and produce a prediction | ŷ = f(W·x + b), layer by layer |
| **2. Compute loss** | measure how wrong the prediction is | **MSE** for regression, **cross-entropy** for classification |
| **3. Backward pass** | work out **how much each weight contributed to the error**, using the **chain rule** | ∂L/∂w for every weight |
| **4. Update** | nudge every weight **against** its gradient | **w ← w − η · ∂L/∂w**, where **η is the learning rate** |
| **5. Repeat** | one pass over all the training data is an **epoch**; repeat for many epochs | |

**Keep the two names apart** — this is the usual trap: **backpropagation computes the
gradients; gradient descent uses them to update the weights.** They are separate steps in
the same loop.

**The learning rate η is the hyperparameter that matters most.** Too **large** and the
updates overshoot the minimum and the loss diverges; too **small** and training crawls or
stalls in a local minimum.

| Variant | How much data per update | Trade-off |
|---|---|---|
| **Batch GD** | the **whole dataset** | stable but slow, and needs all data in memory |
| **Stochastic GD (SGD)** | **one sample** | very fast updates, very noisy path |
| **Mini-batch GD** | a batch of **32-256** | **the practical standard** — stable enough and fast |

**Adam, RMSProp and Momentum** are improved optimisers that adapt the step size as they go.
The classic failure mode in deep networks is the **vanishing gradient** — with sigmoid or
tanh activations the gradient shrinks towards zero as it is propagated back, so early layers
stop learning; **ReLU**, **batch normalisation** and **residual connections** are the fixes.
Every training loop does: predict, measure error, find gradients, update, repeat.

### Common exam traps & quick MCQ facts
- Gradient descent minimises loss; update `w = w − α·gradient`.
- Learning rate too big → diverge; too small → slow.
- Batch = all data; SGD = 1 sample; mini-batch = small group.
- Backpropagation uses the **chain rule**.
- Backprop = compute gradients; gradient descent = apply update.
- Two phases: forward pass and backward pass.
- Vanishing gradient is common with sigmoid/tanh in deep nets; ReLU helps (not from GfG).
- Adam and RMSprop are optimisers.
- Sigmoid output delta: y(1−y)(target−y).
- Training repeats over many epochs.

### How to answer the previous questions
No direct previous question. For "how does a neural network learn?": (1) forward pass, (2) loss, (3) backward pass using chain rule, (4) gradient descent update, (5) repeat per epoch; draw the loop diagram and give example 1 or 4. For "types of gradient descent": the variant table.

*Source (GfG): gradient-descent-algorithm-and-its-variants, backpropagation-in-neural-network — https://www.geeksforgeeks.org/machine-learning/gradient-descent-algorithm-and-its-variants/ , https://www.geeksforgeeks.org/machine-learning/backpropagation-in-neural-network/. Worked examples 1-3 and the vanishing-gradient/ReLU remark are not from GfG.*

## Bias–Variance Trade-off (0, 0)

**Why it may come:** underfitting/overfitting is asked already. Bias and variance are the standard theory behind it.

### Definitions
- **Bias:** error from **too-simple assumptions**. Leads to **underfitting**. (Example: assuming every bird is a small flier.)
- **Variance:** error from being **too sensitive to training data**. Leads to **overfitting**. The model changes a lot if the training set changes.
- **Irreducible error:** random noise in the data. Cannot be removed.
- **Total error = Bias² + Variance + Irreducible error** (GfG).

**Analogy (dart board):** high bias = darts always land far from the centre in the same spot; high variance = darts scattered everywhere; the ideal = tight group at the centre.

### The trade-off
| Model | Bias | Variance | Problem | Training error | Test error |
|---|---|---|---|---|---|
| Simple (e.g. straight line on curved data) | High | Low | Underfit | High | High |
| Complex (e.g. deep tree) | Low | High | Overfit | Very low | High |
| Balanced | Moderate | Moderate | Good fit | Low | Low |

Making the model more complex lowers bias but raises variance, and the reverse. The goal is the balance where the total error is smallest.

### Worked examples (own numbers, calculated)
**Example 1 – total error.** Bias² = 4, variance = 3, noise = 1 → total error = 4 + 3 + 1 = **8**.

**Example 2 – compare two models.**
| Model | Bias² | Variance | Noise | Total |
|---|---|---|---|---|
| A (simple) | 9 | 1 | 1 | 11 |
| B (medium) | 3 | 3 | 1 | **7** |
| C (complex) | 1 | 10 | 1 | 12 |
Model B has the lowest total error → best generalisation.

**Example 3 – diagnose.** Training error 2%, test error 25% → big gap → **high variance (overfitting)**. Training error 30%, test error 31% → both high → **high bias (underfitting)**.

### How to balance (GfG)
- **Cross-validation** for stable checking across data subsets.
- **Regularisation** (L1 Lasso, L2 Ridge) to punish large parameters.
- **Feature selection** to remove useless features.
- **Ensemble methods:** bagging and random forest reduce variance, boosting reduces bias.
- **Complexity adjustment:** tune depth / number of layers.
- More training data helps reduce variance (not from GfG).

### Which fix for which problem
| Symptom | Do this |
|---|---|
| High bias | More complex model, more features, less regularisation, train longer, boosting |
| High variance | More data, simpler model, regularisation, bagging / random forest, dropout, early stopping |

![A graph of error against model complexity: bias squared falls as complexity rises, variance rises, and total error is a U-shaped curve whose minimum marks the optimal model complexity](images/bias-variance-gfg.webp)

*Why you cannot simply keep making a model more complex. **Bias² falls** as complexity rises — a richer model can represent the true pattern better. **Variance rises** — a richer model reacts more to the particular training sample it happened to see. **Total error = Bias² + Variance + irreducible error**, and because one term falls while the other rises, the total is **U-shaped**, with a **minimum at the optimal complexity**. Everything left of that dip is **under-fitting (high bias)**: the model is too simple, and it is wrong in the same way every time. Everything right of it is **over-fitting (high variance)**: the model is too flexible, and it would give a noticeably different answer if trained on a different sample. The **irreducible error** is noise in the data itself and **no model can remove it**, which is why the curve never touches zero. How to recognise each from results: **high bias shows as poor accuracy on both training and test data; high variance shows as excellent training accuracy with poor test accuracy**. Typical high-bias models are linear and logistic regression; typical high-variance ones are deep decision trees, KNN with K = 1 and large neural networks. **Regularisation, bagging and more data pull variance down; a more complex model or better features pull bias down.** (Diagram: GeeksforGeeks, "Bias vs Variance in Machine Learning".)*
Move along this line until the total error is minimum.

### Common exam traps & quick MCQ facts
- High bias = underfitting; high variance = overfitting.
- Total error = Bias² + Variance + Irreducible error (note: bias is **squared**).
- Irreducible error cannot be reduced by any model.
- Simple model → high bias, low variance.
- Complex model → low bias, high variance.
- Bagging reduces variance; boosting reduces bias.
- Regularisation (L1/L2) reduces variance.
- Cross-validation estimates generalisation.
- Large gap between train and test accuracy → high variance.
- Goal: the sweet spot, not zero bias.

### How to answer the previous questions
No direct previous question, but it supports the written question on highly/slightly trained machines (see Overfitting & Underfitting). Pattern: define bias and variance, give the formula, show the complexity vs error diagram, table of simple vs complex model, and remedies (use examples 1-3).

*Source (GfG): ml-bias-variance-trade-off, underfitting-and-overfitting-in-machine-learning — https://www.geeksforgeeks.org/machine-learning/ml-bias-variance-trade-off/. Dart-board analogy, worked examples 1-3 and the symptom-fix table are not from GfG.*

## Support Vector Machine (SVM) (0, 0)

**Why it may come:** SVM is one of the top supervised algorithms. It is listed next to Decision Tree and KNN in many papers.

### Idea in simple words

**Support Vector Machine (SVM)** is a **supervised** learning algorithm used for **classification** and also **regression** (SVR). It finds the **best boundary (hyperplane)** that separates classes with the **largest margin**. A larger margin gives better results on new, unseen data.

Analogy: two groups of people stand in a field. SVM builds the **widest possible road** between them. The people standing at the road edge are the **support vectors**. Only they decide where the road goes; people far away do not matter.

### Key terms

| Term | Meaning |
|---|---|
| Hyperplane | Decision boundary `w·x + b = 0` (a line in 2D, a plane in 3D, a hyperplane in higher dimensions) |
| Support vectors | The points **closest** to the hyperplane. They alone decide the boundary |
| Margin | Distance between the hyperplane and the support vectors (total street width = 2/‖w‖). SVM **maximises** it |
| Hard margin | No mistakes allowed. Only for perfectly separable data |
| Soft margin | Allows some mistakes using **slack variables** ζ; works for noisy data |
| C parameter | Trade-off between wide margin and few errors. **High C** = strict (small margin, risk of overfitting); **low C** = tolerant (wide margin, risk of underfitting) |
| Hinge loss | 0 if a point is correct and outside the margin; grows linearly if it is wrong or inside the margin |
| Kernel | Function that lets SVM work as if data were in a higher dimension |
| Dual problem | Rewriting the optimisation with Lagrange multipliers α so kernels can be used |

### How SVM works (steps)

1. Take labelled training data with classes +1 and -1.
2. Try to find a hyperplane `w·x + b = 0` that separates them.
3. Among all separating hyperplanes choose the one with the **maximum margin**.
4. Identify the support vectors (points with `yi(w·xi + b) = 1`).
5. For a new point compute `w·x + b`: positive -> class +1, negative -> class -1.
6. If data is not linearly separable, use a **soft margin** and/or a **kernel**.

### Maths (short)

- Decision boundary: `wᵀx + b = 0`
- Distance of a point from the hyperplane: `d = (wᵀxi + b) / ‖w‖`
- Classification rule: `ŷ = +1 if wᵀx + b ≥ 0, else -1`
- Hard margin: minimise `½‖w‖²` subject to `yi(wᵀxi + b) ≥ 1`
- Soft margin: minimise `½‖w‖² + C Σ ζi` subject to `yi(wᵀxi + b) ≥ 1 - ζi`, `ζi ≥ 0`
- Margin width = `2 / ‖w‖` (so **minimising ‖w‖ = maximising margin**)

**Worked example 1 (classify a point):** w = (1, 1), b = -4.
- Point (3, 3): 3 + 3 - 4 = **2 > 0** -> class +1.
- Point (1, 1): 1 + 1 - 4 = **-2 < 0** -> class -1.
- ‖w‖ = √2 ≈ 1.414, so distance of (3,3) = 2/1.414 ≈ **1.41**, and margin width = 2/1.414 ≈ 1.41.

**Worked example 2 (margin):** w = (3, 4). ‖w‖ = √(9+16) = 5, so margin width = 2/5 = **0.4**. If w doubles to (6, 8), ‖w‖ = 10 and the margin becomes 0.2 (smaller).

**Worked example 3 (hinge loss):** hinge = max(0, 1 - y·(w·x+b)). For y=+1 and score 2.5: max(0, -1.5) = **0** (correct, outside margin). For score 0.4: max(0, 0.6) = **0.6** (inside margin). For score -1: max(0, 2) = **2** (wrong side).

### Non-linear data: the kernel trick

When no straight line can separate the classes (e.g. one class forms a circle around the other), a **kernel** maps data to a higher dimension **without computing the new coordinates**, so a straight hyperplane can separate it there.

| Kernel | Use |
|---|---|
| Linear | Linearly separable data, many features (text) |
| Polynomial | Curved boundaries, polynomial feature interaction |
| RBF (Radial Basis Function / Gaussian) | Default for complex non-linear data; depends on distance between points |
| Sigmoid | Neural-network-like boundary (not from GfG) |

- **Linear SVM**: straight boundary. **Non-linear SVM**: kernel boundary.
- RBF has a parameter **gamma**: high gamma = narrow influence (overfit); low gamma = broad influence (underfit) (not from GfG).

### Code (scikit-learn)

```python
from sklearn.svm import SVC
from sklearn.datasets import load_breast_cancer
cancer = load_breast_cancer()
X = cancer.data[:, :2]          # first two features
y = cancer.target
svm = SVC(kernel="linear", C=1) # linear kernel, regularisation C = 1
svm.fit(X, y)                    # train
print(svm.predict([[14.0, 20.0]]))   # predict the class of a new point
```
`SVC(kernel="linear", C=1)` builds the classifier; `fit` learns the hyperplane; `predict` gives the class. Scale features first (`StandardScaler`) for best results.

### SVM vs other classifiers

| Point | SVM | Decision Tree | KNN | Naive Bayes |
|---|---|---|---|---|
| Idea | Max-margin hyperplane | Rules / splits | Nearest neighbours vote | Bayes' theorem |
| Non-linear | Kernel | Yes | Yes | Limited |
| Training speed | Slow on big data | Fast | None (lazy) | Very fast |
| Interpretability | Low | High | Medium | Medium |
| Needs scaling | Yes | No | Yes | No |

### Advantages and limitations

- **Good:** works well in high dimensions (image classification, gene expression); handles non-linear data via kernels; soft margin handles outliers; memory-light (only support vectors are kept); works for binary and multiclass (one-vs-one / one-vs-rest) and text.
- **Bad:** slow training on huge data; hard to tune kernel and C; weak with noise and heavily overlapping classes; hard to interpret; sensitive to feature scaling.
- **Uses:** image classification, face detection, gene/protein classification, spam vs not spam, text categorisation, handwriting recognition.

![Support Vector Machine: two classes of points separated by three parallel lines L1, L2 and L3, with arrows showing the margin measured from the central decision boundary out to the nearest points of each class](images/svm-gfg.webp)

*Many lines can separate these two classes — **SVM picks the one with the widest gap**. The middle line (L2) is the **hyperplane**, the actual decision boundary; the two outer lines touch the **closest points of each class**, and those points are the **support vectors**. The distance between the outer lines is the **margin**, and SVM's whole objective is to **maximise it**, because the widest gap generalises best to unseen data. The crucial consequence: **only the support vectors determine the boundary** — move or delete any other point and nothing changes, which is why SVM is memory-efficient and robust to far-away outliers. Two more ideas complete the picture. A **soft margin** (controlled by **C**) allows a few points to sit inside the margin or on the wrong side, trading training accuracy for a better boundary — a **large C means a hard margin and risks overfitting, a small C means a wider, more tolerant margin**. And for data that **no straight line can split**, the **kernel trick** maps it into a higher-dimensional space where it becomes linearly separable, **without ever computing those coordinates** — **linear, polynomial and RBF** are the usual kernels. SVM is strong on **high-dimensional data with few samples** (text classification) but **slow on very large datasets**. (Diagram: GeeksforGeeks, "Support Vector Machine Algorithm".)*
SVM draws the widest possible street between two classes.

### Common exam traps & quick MCQ facts

- SVM is **supervised**; it is for classification and regression.
- **Support vectors** = points closest to the boundary; removing other points does not change the model.
- Goal: **maximise the margin** (= minimise ‖w‖).
- Margin width = **2/‖w‖**.
- **Hard margin** = no errors; **soft margin** = some errors via slack variables.
- Large **C** -> less tolerance for mistakes -> may overfit.
- **Kernel trick** = implicit mapping to higher dimensions.
- Common kernels: **linear, polynomial, RBF**.
- Loss function: **hinge loss**.
- SVM needs **feature scaling**.
- Original SVM is a **binary** classifier; multiclass uses one-vs-one or one-vs-rest.
- A hyperplane in n dimensions has n-1 dimensions.

### How exam questions on this topic look

- **"What is SVM? What are support vectors?"**: definition + analogy + support vectors = closest points.
- **"Explain hyperplane, margin, kernel"**: key terms table.
- **"Hard vs soft margin; role of C"**: use the table and C explanation.
- **"What is the kernel trick? Name kernels"**: higher-dimension mapping without computing coordinates; linear, polynomial, RBF.
- **"Advantages/disadvantages and applications"**: lists above.
- **Numeric**: compute `w·x + b` sign, distance `|w·x+b|/‖w‖`, margin `2/‖w‖`.

*Source (GfG): support-vector-machine-algorithm — https://www.geeksforgeeks.org/machine-learning/support-vector-machine-algorithm/ ; sigmoid kernel, gamma and the comparison table are (not from GfG)*

## Naive Bayes Classifier (0, 0)

**Why it may come:** it is a common supervised classifier for spam and text, and it tests Bayes' theorem.

### Idea in simple words

**Naive Bayes** is a **probabilistic classifier** based on **Bayes' theorem**. It predicts the category of a data point using probability. "**Naive**" means it **assumes all features are independent** of each other (the presence of one feature does not affect another). "**Bayes**" comes from Bayes' theorem.

Analogy: a doctor sees fever, cough and headache. For each disease the doctor asks "how often does this disease show fever? cough? headache?", multiplies those chances with how common the disease is, and picks the disease with the highest score.

### Formula

```
P(y|X) = P(X|y) · P(y) / P(X)
```
| Symbol | Name | Meaning |
|---|---|---|
| P(y\|X) | Posterior | Probability of class y given the features X (what we want) |
| P(X\|y) | Likelihood | Probability of the features given class y |
| P(y) | Prior | How common class y is overall |
| P(X) | Evidence (marginal) | Probability of the features; same for all classes, so it can be ignored when comparing |

**Naive assumption:** `P(x1,…,xn | y) = P(x1|y) · P(x2|y) · … · P(xn|y)`

**Decision rule:** `ŷ = argmax over y of  P(y) · Π P(xi | y)` - predict the class with the **highest posterior**.

### Steps

1. Count how often each class appears -> **priors** P(y).
2. For each feature value and class, compute **likelihoods** P(xi | y) from the table.
3. For a new sample, **multiply** prior x all likelihoods, for every class.
4. (Optional) **Normalise**: divide each score by the sum of all scores.
5. Choose the class with the **largest** value.

### Worked example 1 (GfG golf data, 14 rows)

P(Yes) = 9/14, P(No) = 5/14. New day: **X = (Sunny, Hot, Normal, Windy = False)**.

```
For Yes: P(Sunny|Yes)=2/9, P(Hot|Yes)=2/9, P(Normal|Yes)=6/9, P(False|Yes)=6/9
   score(Yes) = (2/9)(2/9)(6/9)(6/9)(9/14) = 0.01411
For No : P(Sunny|No)=3/5, P(Hot|No)=2/5, P(Normal|No)=1/5, P(False|No)=2/5
   score(No)  = (3/5)(2/5)(1/5)(2/5)(5/14) = 0.00686
Normalise: P(Yes) = 0.01411 / (0.01411+0.00686) = 0.673
           P(No)  = 0.00686 / 0.02097          = 0.327
Prediction: YES (play golf)
```

### Worked example 2 (spam filter with Bayes' theorem)

40% of emails are spam. The word "free" appears in 50% of spam and 5% of normal (ham) emails. What is P(spam | "free")?
```
P(free) = 0.5 x 0.4 + 0.05 x 0.6 = 0.20 + 0.03 = 0.23
P(spam | free) = (0.5 x 0.4) / 0.23 = 0.20 / 0.23 = 0.8696  (about 87%)
```

### Worked example 3 (medical test)

1% of people have a disease. Test: 90% sensitive (positive if sick), 9% false positive. P(disease | positive)?
```
P(pos) = 0.9 x 0.01 + 0.09 x 0.99 = 0.009 + 0.0891 = 0.0981
P(disease | pos) = 0.009 / 0.0981 = 0.0917  (about 9%)
```
Lesson: a rare event's prior matters a lot. (Not from GfG.)

### Zero-frequency problem and Laplace smoothing (not from GfG)

If a feature value never appears with a class in training, its likelihood is 0 and the whole product becomes 0. **Laplace (add-one) smoothing** adds 1 to every count: `P(x|y) = (count + 1) / (N_y + k)` where k = number of possible values. This removes zeros.

### Types of Naive Bayes

| Type | Feature data | Typical use |
|---|---|---|
| **Gaussian** | Continuous, assumed bell-shaped; `P(x|y)` uses class mean μ and variance σ² | Measurements (height, sensor values) |
| **Multinomial** | Counts / word frequencies | Text classification, topic categorisation |
| **Bernoulli** | Binary 0/1 (word present or not) | Short text, spam with presence/absence features |

Gaussian formula: `P(xi | y) = (1 / √(2πσy²)) · exp( -(xi - μy)² / (2σy²) )`

### Assumptions

Feature independence; continuous features normal per class (Gaussian NB); discrete features multinomial; all features equally important; no missing values.

### Code (scikit-learn)

```python
from sklearn.naive_bayes import GaussianNB
from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split
X, y = load_iris(return_X_y=True)
X_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.3, random_state=1)
model = GaussianNB()         # Gaussian Naive Bayes
model.fit(X_tr, y_tr)        # learn class priors, means, variances
print(model.score(X_te, y_te))   # accuracy on test data
```

### Advantages and disadvantages

- **Good:** simple and very fast; needs little training data; works with many features (text); good with categorical variables; few parameters; good baseline.
- **Bad:** independence is rarely true; irrelevant attributes hurt; a **zero probability** for an unseen value ruins the product (fix: Laplace smoothing); probability estimates can be poor.
- **Uses:** spam filtering, sentiment analysis, article/topic classification, disease prediction, credit scoring, weather classification.

### Naive Bayes vs other classifiers

| Point | Naive Bayes | Logistic Regression | Decision Tree |
|---|---|---|---|
| Type | Generative (models P(X|y)) | Discriminative | Rule-based |
| Speed | Very fast | Fast | Fast |
| Needs independence | Yes | No | No |
| Small data | Works well | Needs more | Overfits |

| Term | Meaning | In the spam example |
|---|---|---|
| **Prior** P(y) | how common the class is **before looking at the evidence** | 40% of all mail is spam |
| **Likelihood** P(X\|y) | how likely these features are **given** that class | how often "lottery" appears **in spam** |
| **Evidence** P(X) | how likely the features are overall | how often "lottery" appears in any mail |
| **Posterior** P(y\|X) | what we want: the probability of the class **given** the evidence | probability this mail is spam, given its words |

**Bayes' theorem:** **P(y\|X) = P(X\|y) · P(y) ÷ P(X)**. Because P(X) is the same for every
class, the classifier simply computes **P(X\|y) · P(y)** for each class and **picks the
largest**.

**Where the word "naive" comes from** — and this is the standard question: the algorithm
assumes **all features are conditionally independent of each other given the class**, so that
P(x₁, x₂, … \| y) can be computed as the simple product P(x₁\|y)·P(x₂\|y)… That assumption is
**almost always false in real data** ("New" and "York" are hardly independent), yet the
classifier **still works remarkably well in practice**, especially for text.

**The zero-frequency problem** is the other examinable detail: if a word never appeared with
a class in training, its probability is 0 and **the whole product collapses to zero** — fixed
by **Laplace (add-one) smoothing**. Naive Bayes is **extremely fast, needs little training
data and handles high dimensions well**, which is why it is the classic choice for **spam
filtering, sentiment analysis and document classification**. The variants are **Multinomial**
(word counts), **Bernoulli** (word present or absent) and **Gaussian** (continuous features).
Multiply the prior with each feature's likelihood, then choose the most likely class.

### Common exam traps & quick MCQ facts

- Naive Bayes is **supervised** and **probabilistic**.
- "Naive" = **features are independent** given the class.
- Posterior = likelihood x prior / evidence.
- P(X) is the same for all classes, so it is dropped when only comparing.
- Three types: **Gaussian, Multinomial, Bernoulli**.
- Text classification: **Multinomial** (counts) or **Bernoulli** (presence).
- **Laplace smoothing** fixes zero probabilities.
- Naive Bayes is a **generative** model and **fast**, needs little data.
- Bayes' theorem was by **Thomas Bayes**.
- If features are strongly correlated, accuracy falls.

### How exam questions on this topic look

- **"State Bayes' theorem / why naive?"**: formula with symbol meanings; independence assumption.
- **"Classify a new sample using Naive Bayes"**: follow the 5 steps (priors, likelihoods, multiply, compare).
- **"Types of Naive Bayes"**: Gaussian, Multinomial, Bernoulli table.
- **"Advantages / disadvantages / applications"**: lists above.
- **"Zero-frequency problem"**: Laplace smoothing.

*Source (GfG): naive-bayes-classifiers — https://www.geeksforgeeks.org/machine-learning/naive-bayes-classifiers/ ; Laplace smoothing, spam/medical examples, comparison table are (not from GfG)*

## Explainable AI (XAI) & the Black-Box Problem (0, 0)

**Why it may come:** the question bank already has "Generative AI & Explainable AI" as a group name, and banks and governments want AI decisions to be explained.

### Definition

**Explainable AI (XAI)** is a set of procedures and techniques that let machine learning algorithms produce output that is **understandable and reliable for human users**. It attacks the **black-box problem**: complex models (deep neural networks, large ensembles) give accurate answers, but nobody can see **why** they decided that way.

Analogy: a bank rejects your loan. A black box says only "Rejected". An explainable system says "Rejected because income is low and you have two overdue loans".

### Why XAI is needed

- **Trust and acceptance**: people use a system they can understand.
- **Better decisions**: shows the most relevant factors behind a prediction.
- **Regulation and law**: e.g. the right to an explanation for automated decisions (GDPR-style rules) (not from GfG).
- **Finding bias and errors**: reveals if a model uses an unfair or wrong feature.
- **Reduced risk and liability** in medicine, finance, law.
- **Debugging**: developers can fix the model.

### Black box vs glass box

| Point | Black-box model | Glass-box (interpretable) model |
|---|---|---|
| Examples | Deep neural network, random forest, boosted trees | Linear/logistic regression, decision tree, rule list |
| Accuracy | Often higher | Often lower on complex data |
| Explainability | Needs extra tools (LIME, SHAP) | Built in |

### Three principles

1. **Transparency**: show which factors drive a prediction.
2. **Interpretability**: explain results in clear, intuitive terms.
3. **Accountability**: support ethics, responsibility and regulation.

### Core components (architecture)

1. The **machine learning model** (produces predictions).
2. An **explanation algorithm** (feature importance, attribution or visualisation).
3. An **interface** (dashboard/report) that shows the explanation to users.

### Primary approaches

| Approach | Idea |
|---|---|
| Feature importance | Ranks how much each input variable contributes overall |
| Attribution | Measures each feature's contribution to **one specific** prediction |
| Visualisation | Graphs/heat-maps of model structure, parameters, outputs |

### Techniques

| Technique | Full form | Idea |
|---|---|---|
| **LIME** | Local Interpretable Model-agnostic Explanations | Explains **one prediction** by fitting a simple local model around it; works with **any** model |
| **SHAP** | SHapley Additive exPlanations | Uses game-theory **Shapley values** to give each feature a fair contribution score |
| **ELI5** | Explain Like I'm 5 | Plain, non-technical explanations |
| Grad-CAM, saliency maps | - | Highlight image regions that influenced a CNN (not from GfG) |
| Partial dependence plots | - | Show effect of one feature on output (not from GfG) |

- **Local vs global explanation**: local = why this one prediction; global = how the whole model behaves. LIME is local; SHAP can give both.
- **Model-agnostic** = works for any model; **model-specific** = only for one type.

### Code: LIME example (from GfG)

```python
import lime, lime.lime_tabular
import sklearn.ensemble, sklearn.datasets
X, y = sklearn.datasets.load_iris(return_X_y=True)
model = sklearn.ensemble.RandomForestClassifier()
model.fit(X, y)                                     # train a black-box model
explainer = lime.lime_tabular.LimeTabularExplainer(
    X,
    feature_names=['sepal length', 'sepal width', 'petal length', 'petal width'],
    class_names=['setosa', 'versicolor', 'virginica'])
exp = explainer.explain_instance(X[0], model.predict_proba, num_features=4)
```
Line by line: train a random forest; build a LIME explainer with feature and class names; `explain_instance` explains the prediction for the first flower and shows which of the 4 features pushed the model toward the predicted class. Install with `pip install lime`.

### Real-world uses

- **Medical imaging**: which image region shows disease.
- **NLP**: which words made a review "positive".
- **Computer vision**: which pixels identified the object.
- **Loan approval, insurance, hiring, legal decisions**: reasons for each decision.
- **Companies**: Google (medical imaging, NLP), Apple (Core ML, reducing bias), Microsoft (Explainable Boosting Machine).

### Limits

- Heavy computation (hard for real-time use).
- Many methods are model-specific; limited scope.
- No common standard or metric to compare explanations.
- An explanation may be an approximation, not the true reasoning (not from GfG).
- Trade-off: accuracy vs interpretability.

| | What it gives you |
|---|---|
| **The black-box problem** | a deep model can be **highly accurate yet unable to say why** — millions of weights with no human-readable rule behind them |
| **Why it matters** | in **credit scoring, medical diagnosis, hiring and criminal justice**, an unexplained decision is **legally and ethically unacceptable**; the EU **GDPR** carries a "right to explanation" |
| **LIME** (Local Interpretable Model-agnostic Explanations) | explains **one prediction at a time** by fitting a **simple model around that single case** — "this loan was refused *mainly because* of income and existing debt" |
| **SHAP** (SHapley Additive exPlanations) | uses **game theory** to assign each feature a **fair share of the credit** for the prediction; slower than LIME but **consistent, and works both per-case and overall** |
| **Other approaches** | feature-importance scores, **partial dependence plots**, **attention maps / saliency maps** for images and text, **counterfactuals** ("had your income been X, the answer would have changed") |

**The trade-off to state in an answer:** **accuracy and interpretability usually pull against
each other.** Linear regression, logistic regression, decision trees and rule-based expert
systems are **inherently interpretable** but less powerful; **deep neural networks, random
forests and gradient-boosted ensembles** are more accurate but opaque. XAI is the attempt to
get an explanation out of the second group **without giving up their accuracy** — either by
wrapping them in a **post-hoc** explainer like LIME or SHAP, or by choosing a **glass-box**
model where the law or the risk demands it.
XAI adds a layer that tells the user why the model decided that way.

### Common exam traps & quick MCQ facts

- XAI = **Explainable AI**; it solves the **black-box** problem.
- LIME = **Local Interpretable Model-agnostic Explanations**; SHAP = **SHapley Additive exPlanations**; ELI5 = Explain Like I'm 5.
- SHAP is based on **game theory (Shapley values)**.
- LIME explains a **single prediction locally**, for **any** model.
- XAI principles: **transparency, interpretability, accountability**.
- Three components: **model, explanation algorithm, interface**.
- Decision trees and linear regression are **interpretable by design**.
- More complex models are usually more accurate but less explainable.
- Judea Pearl's work on causality is part of XAI's background.

### How exam questions on this topic look

- **"What is XAI? Why needed?"**: definition, black-box problem, trust, regulation, bias detection.
- **"Explain LIME and SHAP"**: use the technique table.
- **"Principles/components of XAI"**: lists above.
- **"Applications / limitations"**: lists above.
- **"Black-box vs interpretable model"**: comparison table.

*Source (GfG): explainable-artificial-intelligencexai — https://www.geeksforgeeks.org/artificial-intelligence/explainable-artificial-intelligencexai/ ; items marked (not from GfG) added from general knowledge*

## Knowledge Representation & Logic in AI (0, 0)

**Why it may come:** the paper already asks "What is Knowledge? Show a flow diagram to put human knowledge in a computer". Types of representation are the natural follow-up.

### What is knowledge representation (KR)?

**Knowledge representation** is how a machine **stores and organises real-world information** in a structured, computer-processable form, so it can **reason, learn and make decisions** like a human. "Without knowledge, an AI system cannot display intelligent behaviour": an agent responds correctly only if it has relevant knowledge or prior experience.

Analogy: a library. Books alone are not enough; you need a catalogue (structure) and a librarian (reasoner) to find and use the answer.

### Kinds of knowledge

| Kind | Meaning | Example |
|---|---|---|
| Declarative | Facts: "what" | Paris is the capital of France |
| Procedural | "How" to do a task | Steps of a sorting algorithm |
| Meta | Knowledge about knowledge | Which rule fits which kind of problem |
| Heuristic | Experience-based rules of thumb | A doctor diagnosing from experience |
| Structural | Relations between concepts | A car is a type of vehicle |

### Knowledge representation techniques

| Technique | Idea | Good | Bad |
|---|---|---|---|
| **Logical** (propositional, first-order) | Formal logic with syntax (how to write) and semantics (what it means) | Sound reasoning; basis of many programming languages | Hard to read/implement; reasoning can be slow |
| **Semantic network** | Graph: nodes = concepts/objects, arcs = relations (IS-A, kind-of) | Natural, easy to see and expand | Big networks slow to search; no standard link names; weak for complex memory |
| **Frames** | Data structure of **slots (attributes) and values** for an object or situation | Groups related facts; flexible; intuitive | Inference not always efficient; can be overgeneralised |
| **Production rules** | **IF-THEN** rules + working memory + recognize-act cycle | Easy to understand; modular | Does not learn; many active rules slow it |

**Semantic network example:** `Cat --IS-A--> Mammal --IS-A--> Animal`; `Cat --has--> Tail`. So "Cat is an Animal" follows by inheritance.

**Frame example (Book):** `Title: AI Basics | Author: Rahim | Year: 2020 | Pages: 300`.

**Production rule example:** `IF (bus arrives) THEN (get into the bus)`.

### Propositional logic

- A **proposition** is a statement that is either **true or false** ("It is raining").
- **Connectives**: AND (conjunction, ∧), OR (disjunction, ∨), NOT (negation, ¬), IMPLIES (→), IF AND ONLY IF (↔).
- Simple, but limited: it cannot talk about "all" or "some" objects or about relations.

**Truth table for implication P → Q:**

| P | Q | P → Q |
|---|---|---|
| T | T | T |
| T | F | **F** |
| F | T | T |
| F | F | T |

**Worked example:** "If it rains (P), the road is wet (Q)". P = T and Q = F is the only case where the statement is false.

### First-order logic (FOL, predicate logic)

FOL extends propositional logic with **objects, predicates and quantifiers**, so it can express relations and general rules.

| Component | Meaning | Example |
|---|---|---|
| Constants | Specific objects | Alice, 2, NewYork |
| Variables | Unspecified objects | x, y, z |
| Predicates | Properties or relations | Likes(Alice, Bob) |
| Functions | Map objects to objects | MotherOf(x) |
| Quantifiers | **∀** (for all), **∃** (there exists) | ∀x Cat(x) → Mammal(x) |
| Connectives | ∧, ∨, ¬, →, ↔ | |

**Inference example:** All cats are mammals; all mammals are animals; Tom is a cat. Therefore Tom is a mammal, and Tom is an animal.
```
∀x Cat(x) → Mammal(x)
∀x Mammal(x) → Animal(x)
Cat(Tom)
-------------------------
Mammal(Tom), Animal(Tom)
```

**Translating English to FOL:** "Every student likes some teacher" = ∀x (Student(x) → ∃y (Teacher(y) ∧ Likes(x, y))).

Advanced ideas: **unification** (find substitutions that make two expressions identical), **resolution** (inference rule for proofs), **model checking**, **logic programming** (Prolog).

| Parameter | Propositional logic | First-order logic |
|---|---|---|
| Represents | Whole statements true/false | Objects, properties, relations |
| Quantifiers | No | ∀ and ∃ |
| Expressiveness | Limited | High |
| Reasoning | Simple | Complex |
| Use | Simple logical systems | AI, NLP, expert systems |

FOL limits: expensive for large knowledge bases; cannot handle uncertainty without extensions; some problems are undecidable.

### Putting human knowledge in a computer (flow)

| Representation scheme | What it looks like | Best for |
|---|---|---|
| **Production rules** | **IF condition THEN action** | expert systems, diagnosis — simple and very easy to explain |
| **Semantic network** | a **graph of concepts joined by labelled relations** (*canary → is-a → bird → can → fly*) | taxonomies and **inheritance** of properties |
| **Frames** | a record of **slots and values** for a stereotyped situation (a *Hotel Room* frame with slots for bed, price, floor), with **default values** | object-like, structured knowledge |
| **Predicate / first-order logic** | `∀x Bird(x) → Flies(x)` | precise, **formally provable** reasoning; quantifiers let you say things propositional logic cannot |
| **Scripts** | a stereotyped **sequence of events** (what happens when you visit a restaurant) | understanding narrative and context |

**The pipeline is the same in every case:** a **knowledge engineer** extracts what the human
expert knows (**knowledge acquisition** — the hardest and most expensive step, the famous
**bottleneck**), encodes it in one of the schemes above into the **knowledge base**, and the
**inference engine** then derives new facts from it — by **forward chaining** (facts →
conclusion, data-driven) or **backward chaining** (goal → supporting facts, which is how
**Prolog** works).

**Propositional vs first-order logic** is a standard comparison: propositional logic deals
only in whole statements that are true or false, while **first-order (predicate) logic adds
objects, predicates and the quantifiers ∀ and ∃**, so it can express "*every* bird flies"
rather than needing one proposition per bird. The practical requirements of any scheme are
that it be **expressive, efficient to reason with, and easy to modify**.
Knowledge is collected from experts, written in a formal form, stored in a knowledge base, and used by an inference engine to give answers.

### Properties of a good KR scheme (not from GfG)

- **Representational adequacy** (can represent all needed knowledge), **inferential adequacy** (can derive new knowledge), **inferential efficiency**, **acquisitional efficiency** (easy to add new knowledge).

### Applications and challenges

- **Applications:** expert systems (medical diagnosis), NLP (chatbots, translation), robotics (navigation, obstacle avoidance), semantic web, cognitive computing in healthcare.
- **Challenges:** complexity of capturing a whole domain; ambiguity (words with many meanings); scalability; **knowledge acquisition** from experts is hard.

### Common exam traps & quick MCQ facts

- Four main techniques: **logical, semantic network, frames, production rules**.
- Five kinds of knowledge: **declarative, procedural, meta, heuristic, structural**.
- **IS-A** link = inheritance in a semantic network.
- Frame = **slots + values**.
- Production rule = **IF-THEN**; parts = rule set, working memory, recognize-act cycle.
- Propositional logic: true/false only; FOL adds **quantifiers (∀, ∃)** and predicates.
- **Syntax** = how to write sentences; **semantics** = meaning.
- ∀ = for all; ∃ = there exists.
- P → Q is false only when P is true and Q is false.
- Knowledge acquisition is a major KR bottleneck.

### How exam questions on this topic look

- **"What is knowledge? Show a diagram of putting knowledge in a computer"**: definition + knowledge types + flow diagram above.
- **"Describe KR techniques"**: table with example for each.
- **"Propositional vs predicate logic"**: comparison table.
- **"Convert a sentence to logic"**: use predicates and quantifiers as in the example.
- **"Challenges / applications"**: lists above.

*Source (GfG): knowledge-representation-in-ai, first-order-logic-in-artificial-intelligence — https://www.geeksforgeeks.org/artificial-intelligence/knowledge-representation-in-ai/, https://www.geeksforgeeks.org/artificial-intelligence/first-order-logic-in-artificial-intelligence/ ; truth table, propositional detail and properties of KR are (not from GfG)*

## Computer Vision & CNN (0, 0)

**Why it may come:** the paper already has "machine vision" as an option and CNN in neural-network questions.

### Definition

**Computer vision (CV)** is a branch of AI that enables machines to **understand and analyse images and videos**: identify objects, recognise patterns and make decisions from visual data. Analogy: giving a computer "eyes" (camera) plus a "brain" (model) that knows what it sees.

CV vs image processing: image processing changes an image (denoise, sharpen); computer vision **understands** it (what is in the picture).

### Main components (techniques)

1. **Image processing** - remove noise, improve contrast, adjust brightness/colour.
2. **Object detection** - find and locate objects.
3. **Image classification** - give the whole image a label (cat/dog).
4. **Feature extraction** - find edges, shapes, colours, textures.

### How computer vision works (5 steps)

1. **Image acquisition** - camera or sensor captures the image.
2. **Pre-processing** - noise removal, brightness, sharpening, resizing.
3. **Feature detection** - edges, shapes, textures.
4. **Pattern recognition** - an ML model compares features with learned patterns.
5. **Decision** - prediction or action.

An image is just a grid of numbers: a grayscale pixel is 0 (black) to 255 (white); a colour image has 3 channels (R, G, B), so a 224x224 colour image has 224 x 224 x 3 = 150,528 numbers.

### Core tasks

| Task | What it does |
|---|---|
| Image classification | One label per image |
| Object detection | Boxes + labels for every object (YOLO, Faster R-CNN - not from GfG) |
| Face recognition | Identify/verify a person from the face |
| Image segmentation | Label every pixel/region (semantic or instance segmentation) |
| OCR | Extract text from images/documents |
| Pose estimation | Track body positions and movements |
| Medical image analysis | Find disease in X-ray, CT, MRI |

### CNN - the main tool (Convolutional Neural Network)

A **CNN** is a deep learning architecture designed for **grid-like data such as images**. It learns features automatically instead of humans hand-designing them.

| Layer | Job |
|---|---|
| **Convolution layer** | Slides small **filters (kernels)** over the image to detect edges, textures, patterns; keeps spatial relationships |
| **Activation (ReLU)** | Adds non-linearity so the network can learn complex patterns |
| **Pooling layer** | **Downsamples** feature maps (max pooling keeps the largest value in each window) -> fewer parameters, less computation |
| **Flatten + Fully connected layer** | Every neuron connects to every neuron of the next layer; combines features |
| **Output (softmax)** | Probability for each class |

**How a CNN works:** input image -> feature extraction (early layers find edges, middle layers find shapes, deep layers find whole objects) -> dimensionality reduction -> classification -> prediction. Trained with **supervised learning**: compute loss, use **backpropagation** and an optimiser to update weights.

**Formulas and worked examples (output size)**

```
Output size = (N - F + 2P) / S + 1
 N = input size, F = filter size, P = padding, S = stride
```
- Example 1: input 5x5, filter 3x3, P = 0, S = 1 -> (5 - 3 + 0)/1 + 1 = **3**, so a 3x3 feature map.
- Example 2: input 32x32, filter 5x5, P = 0, S = 1 -> 28x28; then 2x2 max pooling (stride 2) -> **14x14**.
- Example 3 (parameters): 16 filters of size 3x3 on an RGB image = (3x3x3 + 1 bias) x 16 = 28 x 16 = **448 parameters**.

**Max-pooling example:** window 2x2 of [1, 3 / 2, 4] -> output **4**.

### Evaluation metrics

Accuracy, **precision** (of predicted positives, how many are right), **recall** (of real positives, how many found), **F1 score** (harmonic mean of precision and recall; good for imbalanced data).

### Famous CNN architectures

| Network | Note |
|---|---|
| **LeNet** | 1990s, Yann LeCun, handwritten digits (MNIST, 70,000 images of digits 0-9) |
| **AlexNet** | 2012 ImageNet winner; 5 conv + 3 pooling + 3 fully connected layers |
| **VGG (16, 19)** | Oxford; small **3x3** filters stacked deeply |
| **GoogLeNet / Inception** | Multi-scale features; fewer parameters |
| **ResNet** | **Skip (residual) connections** make very deep networks trainable |

### Applications

- **Healthcare**: disease detection in medical images.
- **Autonomous vehicles**: road, traffic sign and obstacle recognition.
- **Security**: surveillance, face recognition.
- **Agriculture**: crop monitoring, pest detection.
- **Manufacturing**: quality inspection, defect detection.
- Also: OCR, video analysis, retail, augmented reality (not from GfG).

### Advantages and limitations

- **Good:** fast, tireless, consistent; high accuracy; handles large visual data; CNNs are GPU-friendly and robust to noise/variation; automates inspection.
- **Limits:** bad light, shadows, glare; hidden (occluded) objects; cluttered backgrounds; needs **large labelled data**; fails when test images differ from training images; heavy computation; low interpretability (see XAI).

![A CNN pipeline: an input image passes through repeated convolution-plus-ReLU and pooling stages producing feature maps, is flattened, and goes through a fully connected layer to produce class probabilities](images/cnn-working-gfg.webp)

*A CNN read left to right, in its two labelled halves. **Feature extraction** is the repeated pattern **convolution → ReLU → pooling**. A **convolution** slides a small **filter/kernel** over the image and produces a **feature map** that responds to one pattern — an edge, a corner, later a texture or a face part; the deeper you go, the more abstract the features become. **ReLU** adds the non-linearity. **Pooling (usually max pooling)** shrinks each feature map, which cuts computation and gives **translation invariance** — the object is recognised wherever it appears in the frame. Then **classification**: the final maps are **flattened** into a vector and passed through **fully connected layers** and a softmax to give a probability per class (0.3, 0.1, 0.2, 0.9 here). The reason CNNs beat plain neural networks on images is **parameter sharing** — the same filter is reused across the whole image, so a CNN needs **far fewer weights** than a fully connected network on the same pixels, which would need one weight per pixel per neuron. Terms that get asked: **stride** (how far the filter moves), **padding** (keeping the output size), **filter/kernel size**, and the fact that **CNNs are for spatial data (images) while RNNs/LSTMs are for sequential data (text, speech, time series)**. (Diagram: GeeksforGeeks, "Introduction to Convolution Neural Network".)*
A CNN reads an image layer by layer, from edges to whole objects.

### Common exam traps & quick MCQ facts

- CV = AI field for understanding **images and videos**.
- 5 steps: **acquisition, pre-processing, feature detection, pattern recognition, decision**.
- CNN layers: **convolution, pooling, fully connected** (+ activation).
- **Filter/kernel** slides over the image; pooling **reduces size**.
- Max pooling keeps the **maximum** value.
- Output size = (N - F + 2P)/S + 1.
- **LeNet** = digits; **AlexNet** = ImageNet 2012; **ResNet** = skip connections; **VGG** = 3x3 filters.
- **Segmentation** labels pixels; **detection** gives bounding boxes; **classification** gives one label.
- **OCR** = Optical Character Recognition.
- CNNs need big labelled datasets and use supervised learning.

### How exam questions on this topic look

- **"What is computer vision? Steps? Applications?"**: definition, 5 steps, application list.
- **"Explain CNN and its layers"**: layer table + flow diagram.
- **"Calculate output size / parameters"**: use the formulas above.
- **"Object detection vs classification vs segmentation"**: core task table.
- **"Limitations of computer vision"**: lighting, occlusion, data need.

*Source (GfG): computer-vision-introduction, convolutional-neural-network-cnn-in-machine-learning — https://www.geeksforgeeks.org/computer-vision/computer-vision-introduction/, https://www.geeksforgeeks.org/deep-learning/convolutional-neural-network-cnn-in-machine-learning/ ; formulas, worked examples, YOLO and pixel facts are (not from GfG)*

## Feature Engineering & Data Preprocessing (0, 0)

**Why it may come:** "data", "training data" and "learning phase" questions exist. Data preparation is the base of every ML project.

### Definition

**Feature engineering** = **selecting, creating or changing input variables (features)** so that a model learns patterns better. It turns raw data into meaningful inputs. **Data preprocessing** is the cleaning and preparation that comes before (missing values, noise, scaling, encoding). Analogy: cooking - washing and cutting the vegetables (preprocessing) and choosing the right ingredients (features) before the chef (model) starts.

Rule of thumb: "garbage in, garbage out" - good features make a simple model strong.

### Why it matters

1. **Better accuracy** - right features help the model learn better patterns.
2. **Less overfitting** - fewer, well-chosen features stop memorising.
3. **Easier to explain** - clear features make decisions understandable.
4. **Faster training and prediction** - saves computing resources.

### Five core processes

| Process | What |
|---|---|
| **Creation** | Make new features (age from birth date; BMI = weight/height²; day-of-week from date) using domain knowledge or by combining features |
| **Transformation** | Normalise, scale, **encode** categories, log transform |
| **Extraction** | Reduce to fewer informative features (PCA), aggregate/combine |
| **Selection** | Keep useful features: **filter** (statistics, correlation), **wrapper** (model performance, e.g. forward/backward selection), **embedded** (inside training, e.g. Lasso, tree importance) |
| **Scaling** | **Min-Max** (0 to 1) or **standardisation** (mean 0, variance 1) |

### Steps

Clean data -> transform -> extract -> select (correlation, mutual information) -> **iterate** based on model performance.

### Scaling formulas and worked examples

```
Min-Max   : x' = (x - min) / (max - min)          range 0 to 1
Z-score   : z  = (x - mean) / standard deviation    mean 0, SD 1
```
- Example 1: marks range 10 to 50; x = 30 -> (30-10)/(50-10) = 20/40 = **0.5**.
- Example 2: mean 60, SD 5, x = 70 -> (70-60)/5 = **2** (two SDs above the mean).
- Why scale? KNN, SVM, gradient descent and neural networks are sensitive to feature size (salary 50,000 would dominate age 30).

### Common techniques with examples

**One-hot encoding** (category -> binary columns):
```
Color: Red, Blue, Green, Blue
 ->  Color_Red  Color_Blue  Color_Green
        1          0           0
        0          1           0
        0          0           1
        0          1           0
```
```python
import pandas as pd
df = pd.DataFrame({'Color': ['Red', 'Blue', 'Green', 'Blue']})
df_encoded = pd.get_dummies(df, columns=['Color'], prefix='Color')
```
Other encodings: **label encoding** (Red=0, Blue=1) - for ordered categories; **target encoding** (not from GfG).

**Binning** (continuous -> groups):
```python
bins = [0, 20, 40, 60, 100]
labels = ['0-20', '21-40', '41-60', '61+']
df['Age_Group'] = pd.cut(df['Age'], bins=bins, labels=labels, right=False)
```
**Feature splitting**: split "123 Elm St, Springfield, 12345" into Street, City, Zipcode.
**Text preprocessing**: remove stop-words (the, is), **stemming** (running -> run), **vectorising** (CountVectorizer, TF-IDF) to turn words into numbers.
**Log transform**: compresses large values.

### Handling missing values (the three types)

Before fixing missing data, first work out **why** it is missing — the right fix depends entirely on the pattern:
```
MCAR (Missing Completely At Random)  : the missingness has NOTHING to do
    with any variable, observed or not — pure chance. Safest case: almost
    any imputation method works without introducing bias.
MAR (Missing At Random)                : the missingness depends on
    ANOTHER observed column, but not on the missing value itself
    e.g. younger survey respondents are more likely to skip a question
    -> age (observed) explains the pattern, not the hidden answer itself
MNAR (Missing Not At Random)             : the missingness depends on the
    MISSING VALUE itself
    e.g. high-income people are less likely to report their income
    -> the hardest case; plain imputation can seriously bias the result
```

### Fixing missing values

```
Deletion             : drop the ROW if only a few rows are affected, or
                       drop the whole COLUMN if most of it is empty —
                       simple, but throws away data (best only for MCAR
                       with a small missing proportion)
Mean/Median imputation : fill numeric gaps with the column's mean or
                       median — MEDIAN is safer, since outliers pull the
                       mean away from a "typical" value
Mode imputation          : fill categorical gaps with the most frequent
                       category
Forward-fill/interpolation : for time-series data, carry the last known
                       value forward, or estimate a point between two
                       known values
KNN / regression imputation  : predict the missing value from other,
                       similar rows — more accurate than mean/median,
                       but slower and more complex
```
**Worked example:** ages = 20, 25, 30, ?, 100. Mean of known = 175/4 = 43.75; median = (25+30)/2 = **27.5**. The median is safer because 100 is an outlier.

### Fixing noise (bad/extreme values)

```
Outlier detection   : the IQR rule (values far below Q1 or above Q3) or
                     a Z-score above ~3 flags likely errors or extremes
Binning               : replace each value with its BIN's mean/median,
                     smoothing out small random fluctuations
Log transform           : compresses very large values, reducing the
                     effect of extreme outliers on the whole distribution
```
IQR rule: IQR = Q3 - Q1; outliers lie below **Q1 - 1.5 x IQR** or above **Q3 + 1.5 x IQR**. Example: Q1 = 20, Q3 = 40, IQR = 20 -> limits -10 and 70; a value 100 is an outlier.

### A critical leakage rule

Any imputer or scaler must be **fit only on the training data**, then applied unchanged to the validation/test data. Fitting it on the whole dataset (train + test combined) lets information from the test set leak into training, giving an overly optimistic — and wrong — accuracy estimate.

### Other preprocessing topics (not from GfG)

- **Duplicates**: remove repeated rows. **Imbalanced data**: oversample (SMOTE), undersample, or use class weights. **Train/test split** (e.g. 80/20) before fitting scalers.
- **Curse of dimensionality**: too many features -> need dimensionality reduction (PCA).

### Tools

Featuretools (automatic feature creation), TPOT (pipeline search using genetic algorithms), DataRobot, Alteryx, H2O.ai; in Python: pandas, scikit-learn.

| Stage | What you do | Techniques |
|---|---|---|
| **1. Clean** | handle **missing values**, **outliers**, duplicates and inconsistent entries | drop rows, or **impute** with the mean/median/mode; detect outliers by **IQR** or **z-score** |
| **2. Transform** | put every feature on a comparable footing and encode non-numeric ones | **normalisation (min-max, to 0-1)** vs **standardisation (z-score, mean 0 and SD 1)**; **one-hot encoding** for unordered categories, **label encoding** for ordered ones; log transforms for skewed data |
| **3. Select or extract** | cut the feature count down | **selection keeps a subset of the original features** (filter, wrapper, embedded methods); **extraction builds new combined features** (**PCA**, LDA) |
| **4. Engineer new features** | create features the raw data does not contain | date → day-of-week, price and quantity → total, text → TF-IDF |
| **5. Model** | feed the prepared matrix to the algorithm | — |

**The distinction that is actually examined is selection versus extraction**: selection
**keeps original features and discards the rest**, so the result stays interpretable;
extraction **creates new features as combinations of the old ones**, which is more powerful
but **loses real-world meaning** — after PCA you can no longer point at an axis and call it
"income".

**Which models need scaling** is the other one: **distance- and gradient-based algorithms do
— KNN, K-means, SVM, PCA and neural networks**; **tree-based ones do not — decision trees,
random forest and gradient boosting are unaffected by feature scale.** And the step everyone
forgets: **fit the scaler on the training set only**, then apply it to validation and test,
or you have leaked information from data the model should not have seen.
Good features make a simple model strong.

### Common exam traps & quick MCQ facts

- Feature engineering = **select, create, transform** features.
- Five processes: creation, transformation, extraction, selection, scaling.
- Selection methods: **filter, wrapper, embedded**.
- **PCA** is feature **extraction**; one-hot is **encoding**.
- Min-Max range = **0 to 1**; standardisation = **mean 0, variance 1**.
- **MCAR / MAR / MNAR** definitions; MNAR is the hardest.
- **Median** is robust to outliers; mean is not.
- Mode imputation for **categorical** data.
- Fit scalers/imputers on **training data only** (avoid data leakage).
- Outlier rules: IQR (1.5 x IQR) and Z-score > 3.

### How exam questions on this topic look

- **"What is feature engineering? Why?"**: definition + 4 benefits.
- **"Explain feature scaling / normalization"**: Min-Max and Z-score formulas with an example.
- **"How to handle missing values / outliers"**: types, then the fix lists.
- **"One-hot encoding"**: definition + table example.
- **"Filter vs wrapper vs embedded"**: one line each.

*Source (GfG): what-is-feature-engineering, Handling Missing Values in Machine Learning, Types of Missing Data in Machine Learning (search summary) — https://www.geeksforgeeks.org/machine-learning/what-is-feature-engineering/, https://www.geeksforgeeks.org/data-analysis/handling-missing-values-machine-learning/, https://www.geeksforgeeks.org/machine-learning/types-of-missing-data-in-machine-learning/ ; worked numeric examples, IQR details and "other preprocessing topics" are (not from GfG)*

## AI Ethics, Bias & Fairness (0, 0)

**Why it may come:** the paper has "AI skill and ethics" as an essay and asks about AI risks. Government exams like ethics questions.

### What is AI ethics?

**AI ethics** is the set of **guiding principles, values and moral concepts** that shape how intelligent systems should be designed and used, so that AI is **reliable, responsible and safe**. Analogy: traffic rules for AI. Powerful machines need rules so that they help people and do not harm them.

### Core aspects

1. **Guiding principles** - values that influence design and deployment.
2. **Responsible behaviour** - models work safely and cause no real-world harm.
3. **Fair outcomes** - equal treatment of all user groups; no discrimination.
4. **Transparency and clarity** - decisions can be understood by users and auditors.
5. **Societal considerations** - effect on jobs, culture, human rights.

### Why it matters

- Removes discriminatory patterns in sensitive areas (healthcare, finance, hiring).
- Lets users and regulators understand AI decisions.
- Helps comply with privacy laws and global regulations.
- Builds **trust** through safe, transparent behaviour.
- Prevents unintended harm: discrimination, misinformation.

### AI bias

- AI **learns from data**. **Biased or unrepresentative data -> biased AI**, which can discriminate.
- Example: a hiring AI tool that appeared biased against women was stopped.
- **Where bias comes from** (not from GfG):

| Source | Meaning |
|---|---|
| Data bias | Training data lacks some groups or reflects past prejudice |
| Selection / sampling bias | Data collected from only one kind of people |
| Label bias | Human labellers were biased |
| Algorithm bias | Model design favours some outcomes |
| Feedback-loop bias | Biased outputs create more biased data |

- **Reduce bias:** diverse and audited data, fairness metrics before launch (e.g. compare approval rates across groups), regular audits, diverse development teams, human review.

**Worked example (fairness check):** a loan model approves 60 of 100 men (60%) and 30 of 100 women (30%). The ratio 30/60 = **0.5**, far below the common "four-fifths (0.8) rule" -> evidence of possible bias to investigate (not from GfG).

### Main concerns

Privacy and data misuse; **lack of transparency (black box)**; **accountability** (who is responsible when AI errs?); **job loss**; **misinformation and deepfakes**; security and misuse (cyber attacks, surveillance); copyright of training data; environmental cost of large models; autonomous weapons (not from GfG for the last three).

### Implementation practices

- **Data collection**: diverse datasets, audited for bias (**data stewardship**).
- **Bias testing**: evaluate with fairness metrics before deployment.
- **Explainability**: give clear reasons (see XAI).
- **Privacy protection**: **anonymisation, encryption, differential privacy**.
- **Human oversight**: experts review critical automated decisions (**human in the loop**).

| Domain | Ethical use |
|---|---|
| Healthcare | Fair diagnosis advice for every group |
| Finance | Unbiased loan approval |
| Hiring | Fair candidate screening |
| Transport | Safe autonomous vehicles |
| Surveillance | Balance privacy with security |

### Common ethical principles (widely used lists, not from GfG)

Fairness, accountability, transparency, privacy, safety/robustness, human-centred values, non-maleficence (do no harm), beneficence (do good). Many frameworks (OECD, EU AI Act, UNESCO) are built on these.

### Advantages of ethical AI

Trustworthy and fair systems; fewer legal and regulatory problems; equal access in critical sectors; easier auditing; sustainable innovation and public acceptance.

### Challenges / limits

- Balancing **fairness, accuracy and efficiency** is a trade-off.
- Extra cost and longer development time.
- **Different laws** in different countries make universal compliance hard.
- Deep neural networks are hard to interpret.
- Ethical review slows deployment.
- Hidden bias in datasets can still undermine "ethical" systems.

### Future directions

AI-based auditing tools that check fairness automatically; globally unified guidelines; better explainability research; ethical certification of products; real-time monitoring for violations; human-AI collaboration frameworks.

| Principle | What it demands | What goes wrong without it |
|---|---|---|
| **Fairness** | the model must not disadvantage people by **gender, race, religion or region** | Amazon's scrapped recruiting tool learned from ten years of mostly male CVs and **downgraded women's applications** |
| **Transparency / explainability** | the reason for a decision must be **available to the person affected** | an unexplainable loan refusal cannot be appealed |
| **Accountability** | a **named human or organisation** is answerable for the outcome | "the algorithm decided" is not a defence |
| **Privacy** | training data must be collected and used lawfully, minimised and protected | models can **leak personal data** they memorised |
| **Safety and reliability** | the system must behave predictably, and fail safely | medical and driving systems |
| **Human oversight** | a person reviews or can override consequential decisions | **human-in-the-loop** for anything affecting rights, money or health |

**Where bias actually comes from** — and the answer is almost never the algorithm itself:
**historical bias** (the past data reflects past discrimination, and the model faithfully
reproduces it), **representation bias** (a group is under-represented in the training set, so
accuracy is worse for them — the documented cause of poor face recognition on darker skin),
**measurement bias** (the chosen proxy does not measure what you think — using arrests as a
proxy for crime), and **deployment bias** (a model used on a population it was not trained
for). The remedies run the length of the pipeline: **diverse and representative data**,
**fairness metrics** measured per group rather than only in aggregate, **regular audits**,
**documentation** (model cards, datasheets) and **human oversight**. The underlying truth to
state plainly: **a model learns the world as the data describes it, so biased data produces a
biased model, and no amount of accuracy makes that acceptable.**
Fair AI needs good data, checking, and humans in the loop.

### Common exam traps & quick MCQ facts

- Biased data produces **biased AI** - "garbage in, garbage out".
- Core ideas: **fairness, transparency, accountability, privacy, safety**.
- Black-box models cause a **transparency** problem; **XAI** helps.
- **Differential privacy** protects individuals inside a dataset.
- **Human-in-the-loop** = human review of critical decisions.
- Deepfakes and misinformation are AI misuse concerns.
- Fairness vs accuracy is a **trade-off**.
- Bias is reduced by **diverse data, audits, fairness metrics**.
- Accountability = deciding **who is responsible** for AI decisions.

### How exam questions on this topic look

- **"What is AI ethics? Why important?"**: definition + 5 aspects + importance list.
- **"What is AI bias? How to reduce it?"**: causes, example, reduction steps.
- **"Risks / concerns of AI"**: concern list above.
- **"AI skill and ethics (essay)"**: intro, principles, risks, practices, conclusion with human oversight.
- **"Ethical use in healthcare/finance/hiring"**: use the domain table.

*Source (GfG): ai-ethics, bias-and-ethical-concerns-in-machine-learning — https://www.geeksforgeeks.org/artificial-intelligence/ai-ethics/ ; bias-source table, fairness example, principle lists marked (not from GfG)*
