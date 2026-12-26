
# A Short Guide to the AI-Driven Development Life Cycle (AI-DLC)

Artificial intelligence is rapidly changing the way we develop software. It is no longer limited to assisting developers with small tasks: AI agents can take part in requirements analysis, planning, design, implementation, testing, and even operations and deployment activities.

This evolution raises an important question:

> **Does it make sense to keep using exactly the same development processes when the team's speed and execution capacity have changed radically?**

AWS proposes an answer to this question through the **AI-Driven Development Life Cycle (AI-DLC)**, a methodology that places AI at the center of the development process while keeping human oversight over critical decisions.

Main source: [AWS - AI-Driven Development Life Cycle](https://aws.amazon.com/es/blogs/devops/ai-driven-development-life-cycle/)

---

## What is AI-DLC?

The **AI-Driven Development Life Cycle (AI-DLC)** is a methodology designed to take advantage of artificial intelligence capabilities throughout the entire software development process.

Unlike an approach where AI works only as a developer's assistant, AI-DLC proposes that AI play a much more active role in the process: it can generate plans, analyze information, produce artifacts, implement solutions, and help validate the results. **This does not mean removing humans from the process.**

The methodology is framed as an **AI-centric model with human oversight**, where:

- AI executes and accelerates tasks.
- Humans make the critical decisions.
- The team validates the AI's proposals and answers.
- Humans contribute business knowledge, technical judgment, and creative thinking.
- AI maintains and uses the context needed to move between the different stages.

![AI-DLC process](/guides/image-4.png)

> **The idea is not to replace the development team, but to change how work is distributed between humans and AI.**

---

# The Role of the Master Agent

AI-DLC includes the concept of a **master agent**, in charge of orchestrating the process across the different phases.

Its role can be understood through four main responsibilities:

| Responsibility | Function |
|-----------------|---------|
| **Routing** | Directs the work to the appropriate agent or process. |
| **Context** | Maintains knowledge about the state of the project. |
| **Guidance** | Helps navigate the methodology and its different stages. |
| **Standards** | Applies the conventions and rules defined for the project. |

---

# The Three Phases of AI-DLC

AI-DLC organizes the development cycle into three major phases:

![The 3 phases of AI-DLC](/guides/fases.png)


Source: [Three Phases](https://specs.md/methodology/three-phases)

---

# 1. Inception

The **Inception** phase transforms business requirements into detailed requirements, stories, and manageable units of work. Here the AI asks questions, proposes solutions, and helps structure the problem, while the team validates its proposals. This process is known as **Mob Elaboration**.

The fundamental idea is that AI helps discover and structure what needs to be built **before starting to write code**.

## Activities

1. **Intent capture:** identify the main goal.
2. **Requirements elaboration:** generate user stories and non-functional requirements (NFRs).
3. **System context:** define boundaries, interfaces, and constraints.
4. **Division into units:** split the intent into independent, loosely coupled units.
5. **Component planning:** identify the components needed to implement each story.

## Artifacts

| Artifact | Description |
|-----------|-------------|
| **requirements.md** | User stories, acceptance criteria, and non-functional requirements (NFRs). |
| **system-context.md** | System boundaries, interfaces, and constraints. |
| **units.md** | Unit definitions and their dependencies. |
| **Bolt plans** | Ordered list of Bolts for each unit. |

### When does Inception end?

To move on to Construction:

- All units must be defined.
- Boundaries and scope must be clear.
- Stories must have acceptance criteria.
- Bolt plans must be approved.
- Dependencies must be mapped.

> **The goal of Inception is to reduce uncertainty before investing effort in implementation.**

---

# 2. Construction

In the **Construction** phase, the AI uses the context validated during Inception to propose and execute the technical solution. The team continues to take part in technical and architectural decisions. This process is called **Mob Construction**.

## Construction Based on Domain-Driven Design

For problems with complex business logic, AI-DLC uses an approach based on **Domain-Driven Design (DDD)**.
DDD aims for the design and the code to closely represent the real business domain.

The flow includes:

1. Domain model.
2. Technical design.
3. ADR analysis.
4. Implementation.
5. Testing.

Source: [DDD Construction](https://specs.md/methodology/three-phases#ddd-construction)

## Simple Construction

For changes such as user interfaces, integrations, or utilities, a simpler construction can be used:

1. Planning.
2. Implementation.
3. Testing.

Source: [Simple Construction](https://specs.md/methodology/three-phases#simple-construction)

### When does Construction end?

To move on to Operations:

- All Bolts must be completed and validated.
- Tests must pass.
- Code review must be completed.
- Documentation must be up to date.

---

# 3. Operations

In the **Operations** phase, the AI uses the context accumulated during the previous phases to help manage infrastructure, deployments, and operational activities. This can include infrastructure as code (**IaC**), deployments, verification, and monitoring, always under the team's observation.

## Activities

1. **Development:** build, package, and prepare the artifacts needed for deployment.
2. **Deployment:** deploy the application to environments such as *staging* or production.
3. **Verification:** run *smoke tests*, *health checks*, and post-deployment validations.
4. **Monitoring:** configure metrics, logs, alerts, and dashboards.

## Artifacts

| Artifact | Description |
|-----------|-------------|
| **Deployment units** | Containerized applications or deployable packages. |
| **Runbooks** | Procedures for performing and resolving common operations. |
| **Monitoring configuration** | Dashboards, metrics, and alerts. |

Source: [What is AI-DLC](https://specs.md/methodology/what-is-ai-dlc)

---

# What Are Bolts?

One of the most important concepts in AI-DLC is the **Bolt**.

Unlike the traditional iterations of agile methodologies, which are usually organized around cycles of several weeks, AI-DLC proposes much shorter cycles, typically measured in **hours or days**.

These rapid cycles allow the team to:

1. Define a small unit of work.
2. Design it.
3. Implement it.
4. Test it.
5. Validate it.
6. Move on to the next unit.

> **Bolts aim to turn development into a sequence of small, verifiable increments, instead of large blocks of work that are only validated at the end.**

---

# Humans and AI: The New Collaboration Model

One of the most interesting aspects of AI-DLC is that it does not simply propose "AI writing code". The methodology proposes a deeper collaboration in which the human who knows the business and has the technical judgment and creativity makes the critical decisions, so that the AI can then analyze and plan, generate artifacts, implement, test, and execute tasks. Finally, the human comes back to validate, correct, and make decisions.

AI can handle much of the execution, while the team sets the direction and validates the results. For this reason, **human checkpoints** are essential, since they make it possible to detect errors and correct them before they propagate to later stages.

---

# What Advantages Does AI-DLC Offer?

The main benefit is **speed**. AI can quickly generate artifacts that traditionally required a lot of manual work:

- Requirements.
- User stories.
- Designs.
- Code.
- Tests.
- Documentation.
- Deployment artifacts.

This can allow product, architecture, and development teams to complete activities in **hours or days instead of weeks or months**, depending on the complexity of the problem. But speed is not the only benefit.

### Innovation

AI makes it possible to quickly explore different alternatives and solutions.

### Quality

Results can improve when there are clear requirements, enough context, and frequent validations.

### Collaboration

The team can focus on solving problems, discussing decisions, and contributing specialized knowledge while the AI executes tasks.

### Traceability

The artifacts generated during the different phases make it possible to keep a record of the decisions made and the state of the system.

---

# When Can It Be Especially Useful?

AI-DLC can be an interesting option when:

1. **The team requires a high degree of coordination.**
2. **The business domain is complex** and benefits from Domain-Driven Design (DDD).
3. **Comprehensive documentation and traceability are needed.**
4. **You work in regulated environments** with audit requirements.
5. **Delivery speed is important** and there is infrastructure to work with AI agents in a controlled way.

This does not mean AI-DLC should automatically replace Agile, Scrum, or other methodologies. The choice should depend on the context, the type of product, the team, and the level of autonomy you want to give the AI.

---

# AI-DLC vs. Agile/Scrum

A simple way to visualize the differences is:

| Aspect | Agile/Scrum | AI-DLC |
|---------|-------------|--------|
| **Iteration length** | Weeks (sprints) | Hours or days (Bolts) |
| **Who drives execution** | Human, with AI as assistance | AI as a central collaborator, with human validation |
| **Design** | Can happen before or during sprints | Integrated into the construction flow |
| **Task breakdown** | Mostly manual | AI-powered |
| **Organization** | Iterative sprints | Three-phase cycles |
| **Rituals** | Daily, planning, review, retrospective | Mob Elaboration, Mob Construction, and checkpoints |
| **Documentation** | Depends on the process and the team | Artifacts built into the methodology |
| **Context management** | Can be lost between iterations | Specs and accumulated context |

> **AI-DLC should not be understood simply as "Agile, but faster".** It proposes a different way of distributing work between humans and AI agents.

---

# An Important Consideration: Speed ≠ Quality

The main appeal of AI-DLC is also one of its biggest risks. If AI can produce code, documentation, and plans much faster, it can also produce **errors much faster**. That is why human oversight must increase, rather than disappear, as the agent's autonomy increases.

On the contrary:

> **The greater the AI's autonomy, the more important checkpoints, specifications, tests, and validations become.**

The methodology works best when execution speed is accompanied by mechanisms that make it possible to detect and correct errors early.

---

# Conclusion

The AI-Driven Development Life Cycle proposes an important transformation in the way software is developed, and an important transformation in the role of the software engineer. The main difference is not only in using artificial intelligence to write code, but in **designing the development process around AI's capabilities**.

The model divides the work into three major phases:

**INCEPTION → CONSTRUCTION → OPERATIONS**

AI takes an active part in each of them, while humans keep control over the important decisions. **Bolts**, context artifacts, and human checkpoints make it possible to work in small cycles, maintain traceability, and reduce the risk of errors propagating.

In my opinion, one of the most interesting aspects of AI-DLC is not simply that it lets us develop software faster. It is that it forces us to rethink **what a development process should look like when an important part of the execution can be carried out by AI agents**.

The challenge for engineering teams will no longer be just learning to use these tools. It will also be necessary to learn to **design processes where humans and AI work together in a controlled, measurable, and responsible way**.

---

## References

- [AWS - AI-Driven Development Life Cycle](https://aws.amazon.com/es/blogs/devops/ai-driven-development-life-cycle/)
- [AI-DLC (AI-Driven Development Life Cycle) Github](https://github.com/awslabs/aidlc-workflows)
- [Specs.md - Three Phases](https://specs.md/methodology/three-phases)
- [Specs.md - What is AI-DLC](https://specs.md/methodology/what-is-ai-dlc)
- [Specs.md - AI-DLC vs Agile](https://specs.md/methodology/ai-dlc-vs-agile)

---

*Guide written by **Juan Camilo Cárdenas Zabala**, adapting information from the references above and material on the AI-Driven Development Life Cycle.*
