
# Prompt Engineering - A Basic Guide to Best Practices

## What Is a Prompt?

A **prompt** is the instruction or set of instructions given to an **LLM (Large Language Model)** to obtain a particular response. A good prompt yields more accurate, useful, and consistent results.

---

# Elements of a Prompt

Every prompt can be made up of the following elements:

## 1. Instructions

These are the tasks assigned to the model for it to carry out. They clearly describe what the LLM must do.

**Example:**

> Summarize the following article in three paragraphs.

---

## 2. Context

This is additional information that helps the model better understand the situation and generate more accurate responses.

**Example:**

> The summary will be used in a technical publication for software developers.

---

## 3. Input Data

This is the information the model must work on.

**Example:**

> *Text, source code, table, image, JSON file, etc.*

---

## 4. Output Indicator

It defines the expected format or type of response.

You can specify:

- Length
- Language
- Format (Markdown, JSON, table, list, etc.)
- Level of detail
- Specific constraints

**Example:**

> Respond only in JSON format.

---

# Negative Requests

Sometimes it is easier to guide the model by stating what it should **NOT** do or include.

Negative requests help reduce unwanted responses.

**Examples**

- Do not make up information.
- Do not make assumptions.
- Do not add extra explanations.
- Do not use technical language.

---

# Prompt Engineering Best Practices

## a. Write Clear and Concise Instructions

Avoid ambiguity and overly short or isolated phrases. Use natural language.

### ✖ Poor request

```
Calculate the total sum of the following sequence of numbers:
4, 8, 12, 16.
```

### ✔ Good request

```
What is the sum of these numbers: 4, 8, 12, and 16?
```

---

## b. Include Context

Provide additional information that helps the model respond more accurately.

### ✖ Poor request

```
Summarize this text:
<text>
```

### ✔ Good request

```
Provide a summary of this article to use in a post on my blog:
<text>
```

---

## c. Specify the Type of Response Expected

Explicitly state the output format.

You can limit:

- Length
- Format
- Information included
- Information excluded

### ✖ Poor request

```
What is the capital?
```

### ✔ Good request

```
What is the capital of the state of New York?

The answer must be a complete sentence.
```

---

## d. Ask Clear Questions

Whenever possible, write the prompt as a question.

Start with expressions such as:

- Who...?
- What...?
- Where...?
- Why...?
- When...?
- How...?

### ✖ Poor request

```
Write a summary of this event.
```

### ✔ Good request

```
Why did this event happen?

Explain it in three sentences.
```

---

## e. Provide Examples of the Expected Format

Models learn very well through examples (*Few-shot Prompting*).

### ✖ Poor request

```
Determine the sentiment of this post:

[post]
```

### ✔ Good request

```
Determine the sentiment of this post, taking into account the following examples.

Post: "Good product."
→ Sentiment: Positive

Post: "I hate that the battery drains so fast."
→ Sentiment: Negative

[post]
→
```

---

## f. Break Down Complex Tasks

When the task is large or difficult, it is advisable to break it down.

Some strategies are:

- Divide the problem into subtasks.
- Use several prompts instead of one very long one.
- Ask the model to confirm whether it understood the instructions.
- Ask it to reason step by step.
- Ask it to propose a plan before solving the problem.
- Ask it to automatically split the task into subtasks.

---

## g. Experiment with Different Prompts

There is no single perfect prompt.

It is advisable to try different versions in order to:

- Improve accuracy.
- Reduce errors.
- Get more consistent responses.
- Find the format that best fits the need.

Iteration is a fundamental part of Prompt Engineering.

---

# Recommended Practices for Prompt Clarity with CLAUDE

## 1. Start with a strong action verb:
Generate. Explain. Summarize. Write.

## 2. Be precise about the services or components involved.

## 3. Avoid vague references:
"this", "something", "help me with that"

## 4. Add the scope or constraints: 
"Under 200 words", "for a beginner", "use a table"

## 5. Ask for clean, structured, and readable results:
Claude can produce correct results, but if the formatting instructions are not explicit, it may return
- A mix of code and explanations 
- Output that does not copy and paste well
- Misaligned YAML or JSON
- Answers in paragraph form.

### Claude also supports iterative refinement:
Ask for a general result and then ask for it to be presented in a different format, without having to rewrite the whole prompt again.

### You can limit verbosity and extra text:
For example, "Do not include explanations; just return the formatted result". 
This is useful for creating output for CI/CD scripts, IaC, CLI or command-line based workflows, and building reusable blocks in automation.

## Basic Prompt Pattern Types:

### Instruction prompts:
Prompts where you give Claude a clear instruction and it generates a response based on that request.
The key is to be **direct and specific.**
- Tell Claude **what you want** (task).
- Add **details** or **constraints.**

```
Write a follow-up email for a customer who has not responded in two weeks.
The tone should be friendly but direct, at most 100 words, and it must include a
clear question at the end to make it easy to reply.
```

### Zero-shot or few-shot prompts:
These prompts consist of asking Claude to perform a task without giving it examples *(zero-shot)*, or making a request with a few examples *(few-shot)* so that Claude can follow the style, tone, or format.

```
Zero-shot:
Classify the following comment as positive, negative, or neutral: "The service
was fast but the product arrived damaged."

Few-shot:
Comment: "Excellent service, everything arrived on time." → Positive
Comment: "I will never buy here again." → Negative
Comment: "The order arrived, nothing more." → Neutral
Comment: "The service was fast but the product arrived damaged." →
```

### Role prompting:
Claude is asked to respond as if it were a specific person or professional role. This gives it additional context and can make the responses more relevant, accurate, focused, and professional.

```
Act as a DevOps engineer with 10 years of experience in cloud
infrastructure. Explain to me, as if you were training a junior developer, why
it is advisable to use containers instead of full virtual machines to
deploy microservices.
```

### Chain-of-thought prompting:
Claude is asked to show its work. It breaks a task into clear, ordered steps, lists assumptions, and produces immediate checks before the final answer. It makes complex tasks easier to verify and refine, by providing a structured path with steps, decision points, and justifications.

```
A server processes 1,200 requests per minute on average, but during
traffic peaks this number triples for 10 minutes a day. I need to
know how many requests per second the server must handle in the worst
case. Think step by step, show the intermediate calculations, and verify the
result before giving me the final answer.
```

### Format control:
This is the ability to tell Claude exactly how you want it to structure a response, whether JSON, YAML, Markdown, tables, code, among others.

```
Give me a list of 5 backend programming languages with their year of creation
and their main use case. Respond only in JSON format, with this
exact structure: [{ "language": "", "year": 0, "main_use": "" }]
```

## Questions for Troubleshooting Prompts:

### Is my input too broad?
Narrow it down to a specific task or scope.

### Did I define the goal clearly?
State the desired audience, depth, or perspective.

### Did I add the right constraints?
Specify the format, length, or style.

### Does the instruction include examples if needed?
Use example prompts to guide the structure or tone.

### Would a colleague correctly understand my request?
If not, Claude probably won't either.

If you find a prompt that works well, save it in a document or template library so you can reuse and adapt it. Creating a "Prompt Playbook" is highly recommended.

---

# Summary

A high-quality *prompt* normally contains:

- Clear instructions.
- Sufficient context.
- Well-defined input data.
- Expected output format.
- Constraints when necessary.
- Examples of the expected result.
- Breakdown of complex tasks.
- Continuous iteration and improvement.

## Additional Recommendations

- Create and update your prompt playbook. 
- Always review the model's output; you are responsible for its accuracy.
- Use AI to draft, not to finalize.
- The human must always be present in the process; the model is an aid.
- Do not enter confidential data or confidential personal or internal information.

By following these practices, it is possible to get more accurate, consistent, and useful responses from language models (LLMs).

Guide written by **Juan Camilo Cárdenas Zabala**, adapting information from the AWS course IA sin límites.
