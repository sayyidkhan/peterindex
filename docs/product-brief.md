# Relationship Intelligence — Product Brief

## Problem statement

Meaningful conversations often lose their value after the moment has passed. People forget the context, interests, needs, commitments, and follow-ups that made a new connection valuable—and the other person may remember something different or not at all.

Existing contacts, notes, and messages hold this relationship knowledge, but it is fragmented and difficult to retrieve at the moment it matters. People need a private AI memory layer that can recall who they met, what they discussed, what was promised, and why a relationship may be relevant.

The value across those conversations is also hard to see at a glance. Two people may have complementary expertise, a shared need, a potential introduction, or an opportunity to collaborate, but those patterns are difficult for any one person to hold in their head. People need AI to identify meaningful overlaps, gaps, and potential connections in their relationship data, then recommend opportunities they can choose to act on.

> A private relationship memory tool that captures meaningful conversations, makes them instantly recallable with AI, and surfaces permission-based opportunities for follow-up, collaboration, and warm introductions.

## Product principles

- **Private by default.** Personal notes are visible only to their author unless explicitly shared.
- **Shared memory requires agreement.** A shared recap is sent as an invitation for the other person to view, confirm, or edit—not as unilateral access to private notes.
- **Suggestions, not automated outreach.** AI may recommend a follow-up, an introduction, or a possible opportunity; the user decides whether to act.
- **Context before connection.** Recommendations should explain the relevant common ground and draw only on permitted information.
- **Low effort at the point of meeting.** Capturing a useful record should take less than a minute.

## First-build scope

### 1. Contact and conversation capture

The user can create a person record and record a meeting or conversation against it.

Required fields:

- Name and optional contact details
- Where and when they met
- Conversation summary
- Interests, expertise, needs, and relevant organizations or projects
- Follow-up or commitment
- User-defined tags

The system should support multiple conversations per person so the relationship develops as a timeline rather than a single static note.

### 2. Private notes and shared recaps

Each conversation has a clear visibility state:

- **Private note:** visible only to the author.
- **Shared recap draft:** author selects a concise, appropriate recap to share.
- **Shared recap:** recipient can view it, confirm it, suggest edits, or decline it.

The first version should not expose one person’s private notes to another contact. Sharing is limited to selected recaps and explicit permissions.

### 3. AI relationship memory

The user can ask natural-language questions over their own permitted data, such as:

- “Who did I meet at the fintech event?”
- “What did I promise to send Mei?”
- “Who has experience with B2B sales in Southeast Asia?”
- “Which conversations mentioned hiring a designer?”

Every answer should link back to the source contacts and conversation notes so the user can verify the result.

### 4. Opportunity and gap discovery

AI periodically or on demand identifies possible value across the user’s relationship data:

- Complementary needs and expertise between two contacts
- Possible warm introductions
- Forgotten follow-ups or unfulfilled commitments
- Repeated themes that suggest a group conversation, event, or collaboration
- Network gaps: recurring needs or interests without a relevant person in the user’s known network

Each suggestion must include:

- The proposed opportunity or gap
- Why it was suggested, with the relevant relationship context
- The source information used
- A user action: save, dismiss, draft a message, or request an introduction

### 5. Relationship map (lightweight)

The user can view a contact’s relationship context through simple links, such as:

- Met at the same event
- Works at / founded / advises an organization
- Introduced by
- Potentially relevant to a stated interest or need

For the first build, these links can be inferred by AI but require user confirmation before being treated as reliable relationship data.

## Essential user journeys

1. **After an event:** Add a new contact, capture a conversation note, set a follow-up, and optionally prepare a shared recap.
2. **Before a meeting:** Ask AI what was previously discussed with a person and review open commitments.
3. **Finding an introduction:** Ask who may be relevant to a need; review the reasoning; draft or request an intro.
4. **Reviewing opportunities:** Browse AI suggestions, understand the evidence, and accept, defer, or dismiss each one.

## Deliberately out of scope for version one

- A public social network or searchable directory
- Automatic sharing of private notes or contacts
- Unapproved second-degree contact access
- Autonomous outreach or introductions
- Complex organization-wide CRM workflows, pipelines, or sales automation
- A fully accurate social graph inferred without human confirmation

## Success criteria for the first build

- A user can capture a useful post-meeting record in under one minute.
- A user can correctly retrieve a past conversation or commitment through AI.
- Each AI opportunity recommendation feels explainable, relevant, and optional.
- Users understand exactly what remains private and what has been shared.
