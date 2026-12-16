import { callMinutes, guaranteeDays } from "@/content/site";

export type Faq = { question: string; answer: string };

export const pricingFaqs: Faq[] = [
  {
    question: "How big are the groups, really?",
    answer:
      "Eight students on Essential, six on Success, four on Excellence. Those are hard caps, not averages. It is the single biggest reason a student gets noticed in a lesson rather than sitting quietly at the back of a webinar with two hundred others.",
  },
  {
    question: "Is it just one lesson a week?",
    answer:
      "No. There is a weekly live session, and your child also has support between sessions and revision resources chosen for them. We think of it as mentorship, not just a lesson.",
  },
  {
    question: "What happens after the free assessment?",
    answer:
      "You see your results straight away, with every wrong answer explained and the topics to work on. You can then book a free call with the team to talk through the gaps. There is no obligation to do anything else.",
  },
  {
    question: "What happens on the free call?",
    answer: `It is a free ${callMinutes} minute call with the team. We ask where your child is now, what they find hardest, and what you want from their exams. We give you an action plan to improve grades, and decide together whether we can support your child. If we are not the right fit, we will say so.`,
  },
  {
    question: `How does the ${guaranteeDays} day money-back guarantee work?`,
    answer: `Try us for ${guaranteeDays} days. If it is not for you, tell us and you get your money back. We will go through exactly how it works on your call, before you pay anything.`,
  },
  {
    question: "How much does it cost?",
    answer:
      "Essential tuition starts from £59 per month for one subject, and the price per subject comes down if you add more. Success and Excellence are not currently accepting new students. The assessment, the call and our free revision resources cost nothing.",
  },
  {
    question: "Which subjects do you teach?",
    answer:
      "GCSE English, Maths, Biology, Chemistry and Physics, in small online groups. The free assessment is available in Maths, Biology, Chemistry and Physics.",
  },
  {
    question: "Are the lessons online?",
    answer:
      "Yes. Tuition is delivered online in small live groups, so we work with families across the UK.",
  },
  {
    question: "Can we change tier or subject later?",
    answer:
      "Please speak to us about changing subjects or support. Places are limited, and Success and Excellence are not currently accepting new students. We can discuss availability during your call.",
  },
  {
    question: "Do you cover our exam board?",
    answer:
      "We teach AQA, Edexcel and OCR. Lesson slides and summary sheets are mapped to the board your child sits, so nothing they are given is off-specification.",
  },
  {
    question: "How do you report progress to parents?",
    answer:
      "Success and Excellence include a parent dashboard and regular progress reviews. You see assessment scores, topic-level strengths and weaknesses, and what we are doing about the weak areas, not a one-line 'doing well'.",
  },
  {
    question: "What does the Grade A guarantee actually cover?",
    // NOTE(client): Excellence is closed to new students, so this has to say so
    // because the guarantee is real but not currently purchasable. Reword when the
    // tier reopens (content/tiers.ts, `accepting`).
    answer:
      "It applies to the Excellence tier, and is subject to conditions on attendance, homework completion and how long the student has been with us. Excellence is not taking new students at the moment, so the guarantee is not something you can buy into today. We would rather say that plainly than let it read as an offer. The full terms are set out on our grade guarantee page.",
  },
  {
    question: "Is there a contract or a minimum term?",
    answer:
      "We will explain the available payment options and any minimum term during your call, before you decide to enrol.",
  },
];

export const assessmentFaqs: Faq[] = [
  {
    question: "How long does the assessment take?",
    answer:
      "The question count and suggested time vary by subject and course. Each assessment explains these before you start. It is designed to help find the gaps rather than to be a formal exam.",
  },
  {
    question: "Is it really free?",
    answer:
      "Yes. The assessment is free, and so is the call with the team. You do not need to pay, give card details or create an account for either. Our revision resources are free too. Tuition is the only thing that costs money, from £59 per month, and we only talk about it if we both think we can help.",
  },
  {
    question: "Do I have to give an email address?",
    answer:
      "No. The results appear on screen the moment the assessment is submitted. The email is only there so you can keep a copy of the report.",
  },
];
