<p align="center">
  <img src="assets/banner.svg" alt="Eman Ul Huda: building agentic AI systems and testing whether they do what they claim" width="100%">
</p>

<p align="center">
  <a href="https://linkedin.com/in/eman-ul-huda-2a8011250"><img src="https://img.shields.io/badge/LinkedIn-Eman_Ul_Huda-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn"></a>
  <a href="mailto:emanhuda79@gmail.com"><img src="https://img.shields.io/badge/Email-emanhuda79@gmail.com-EA4335?style=for-the-badge&logo=gmail&logoColor=white" alt="Email"></a>
  <img src="https://img.shields.io/badge/Based_in-Rawalpindi,_Pakistan-0e7490?style=for-the-badge" alt="Rawalpindi, Pakistan">
</p>

### 👋 Hi, I'm Eman

I'm a final-year Computer Science student at **FAST-NUCES Islamabad** (graduating 2027). I build AI systems, **and then I test whether they actually do what they claim**: agents, retrieval pipelines, evaluation harnesses and small fine-tuned models. I care about the boring parts that make AI trustworthy: evidence, reproducibility and honest numbers.

```bash
~ $ cat now.txt
final-year project   GreatTest, an agentic testing framework for conversational AI
interested in        agent evaluation · RAG · grounded generation · LoRA
looking for          AI / LLM engineering internships and junior roles
academics            CGPA 3.48 · 3x Dean's List · Silver Medal for Academic Excellence
```

---

## ✨ Featured projects

<table>
  <tr>
    <td rowspan="2" width="40%" valign="top">
      <h3><a href="https://github.com/eman-huda/trialscreen">🩺 TrialScreen</a></h3>
      <b>Clinical-trial eligibility screening with a small open model.</b><br><br>
      Fine-tuned <b>Qwen2.5-1.5B with LoRA</b> to judge each inclusion/exclusion criterion and <b>cite the patient sentences</b> behind the decision.<br><br>
      📈 Accuracy <b>0.165 → 0.743</b> over the base model (held-out test split)<br>
      ⚡ Hand-written <b>KV-cached decoder</b>, up to <b>10.1x</b> faster, token-identical to the reference<br>
      🧮 Tiled online-softmax attention (41 MB vs 2.39 GB at 4,096 tokens) and speculative decoding, with the honest slowdown explained in the report<br>
      ✅ 51 unit tests · IEEE-format report · Gradio app<br><br>
      <img src="https://img.shields.io/badge/PyTorch-EE4C2C?logo=pytorch&logoColor=white" alt="PyTorch"> <img src="https://img.shields.io/badge/LoRA-6d28d9" alt="LoRA"> <img src="https://img.shields.io/badge/Gradio-F97316" alt="Gradio">
    </td>
    <td width="30%" valign="top">
      <h3><a href="https://github.com/eman-huda/Travel-Booking-Agent">✈️ AI Travel Agent Testbed</a></h3>
      A <b>LangGraph</b> travel agent on <b>real flight, hotel and weather data</b>, with <b>sandboxed bookings</b>, every tool call traced and <b>deterministic failure injection</b>. Built as the testbed for GreatTest.<br><br>
      <img src="https://img.shields.io/badge/LangGraph-1C3C3C" alt="LangGraph"> <img src="https://img.shields.io/badge/FastAPI-009688?logo=fastapi&logoColor=white" alt="FastAPI"> <img src="https://img.shields.io/badge/Docker-2496ED?logo=docker&logoColor=white" alt="Docker">
    </td>
    <td width="30%" valign="top">
      <h3><a href="https://github.com/Maryam-Faatima/Experience-Vault">🗂️ Experience Vault</a></h3>
      <i>Team of 3.</i> An evidence-grounded CV builder with <b>hybrid BM25 + embedding retrieval</b> and a <b>groundedness auditor</b> that blocked 30/30 injected fake claims. <i>My part: the RAG pipeline and the GitHub-sync tool calling (with human-approved diffs).</i><br><br>
      <img src="https://img.shields.io/badge/RAG-0e7490" alt="RAG"> <img src="https://img.shields.io/badge/React-20232A?logo=react" alt="React"> <img src="https://img.shields.io/badge/Docker-2496ED?logo=docker&logoColor=white" alt="Docker">
    </td>
  </tr>
  <tr>
    <td valign="top">
      <h3><a href="https://github.com/eman-huda/weather-aware-truck-routing">🚚 Weather-aware truck routing</a></h3>
      Compares three routes and recommends the safest, using the forecast for the <b>hour the truck reaches each point</b>, including crosswind blow-over logic. 73 backend tests.<br><br>
      <img src="https://img.shields.io/badge/React-20232A?logo=react" alt="React"> <img src="https://img.shields.io/badge/Django-092E20?logo=django" alt="Django">
    </td>
    <td valign="top">
      <h3><a href="https://github.com/eman-huda/genai-assignment1">🎨 Generative AI systems</a></h3>
      Denoising autoencoders, a <b>mixture of experts</b> and a face-to-sketch <b>conditional GAN</b>, served from ONNX models through FastAPI + React in Docker.<br><br>
      <img src="https://img.shields.io/badge/ONNX-005CED?logo=onnx&logoColor=white" alt="ONNX"> <img src="https://img.shields.io/badge/FastAPI-009688?logo=fastapi&logoColor=white" alt="FastAPI">
    </td>
  </tr>
</table>

<sub>🔒 My final-year project, **GreatTest**, lives in a private repository. Happy to walk through it on a call.</sub>

---

## 🧭 What I work on

```mermaid
mindmap
  root((Eman))
    AI systems
      Agents with LangGraph
      RAG and hybrid retrieval
      Evaluation and testing
      LoRA fine-tuning
    Engineering
      FastAPI and Django
      React and TypeScript
      Docker and pytest
    Also
      Computer vision
      Graph mining
      Game dev in Unity
```

## 🛠️ Toolbox

<p>
  <img src="https://skillicons.dev/icons?i=python,pytorch,fastapi,django,react,ts,js,docker,git,linux,cpp,java,cs,unity&perline=14" alt="Python, PyTorch, FastAPI, Django, React, TypeScript, JavaScript, Docker, Git, Linux, C++, Java, C#, Unity">
</p>

**LLM tooling:** LangChain · LangGraph · FAISS · Hugging Face · Groq · Gemini · Ollama · pytest

---

<details>
<summary><b>📚 More projects</b></summary>
<br>

| Project | What it is |
|---|---|
| [**Quiz generator**](https://github.com/eman-huda/quiz-generator-ai-project) | Reading-comprehension quiz generation on the RACE dataset with classical ML (logistic regression, SVM, Naive Bayes, ensembles): answer checking, question, distractor and hint generation, KMeans clustering and a Streamlit UI. |
| [**Global arms transfers**](https://github.com/eman-huda/Global_Arms_Transfer_Network) | SIPRI arms-trade data as a directed weighted graph, with Louvain community detection and an interactive network view filterable by country and year. |
| [**TravelEase**](https://github.com/eman-huda/TravelEase) | A travel management platform connecting travellers with tour operators (C#, Windows Forms). |
| [**2D Platformer**](https://github.com/eman-huda/2D_Platformer_Game_Unity) · [**Roll-a-Ball**](https://github.com/eman-huda/Roll_A_Ball) | Unity games in C#. |
| [**Cisco networking**](https://github.com/eman-huda/cisco-networking-vlsm-routing-nat) | VLSM, routing and NAT lab work. |

</details>

---

<p align="center">
  <b>Let's build something that works, and can prove it.</b><br>
  <a href="mailto:emanhuda79@gmail.com">emanhuda79@gmail.com</a> · <a href="https://linkedin.com/in/eman-ul-huda-2a8011250">LinkedIn</a>
</p>
