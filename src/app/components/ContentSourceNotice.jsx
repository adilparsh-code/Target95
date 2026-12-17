// Single source of truth for the "where this content comes from" disclosure, so the About,
// Terms, Copyright and footer wording can never drift apart.
export const CONTENT_SOURCE_NOTICE =
  "Target95+ study material is written with reference to the official CISCE and CBSE syllabi and standard ICSE, ISC and CBSE textbooks, and is explained in our own words, examples and structure. Practice questions are board-style questions prepared for practice; they are not reprints of past board papers. Prescribed poems, stories and plays are not reproduced, so please read them in your prescribed textbook. The syllabi, textbooks and prescribed texts, and all rights in them, belong to their respective boards, authors and publishers, and Target95+ does not claim ownership of them. If you believe any content infringes your rights, please contact us through the Contact page and we will review it promptly.";

export const CONTENT_SOURCE_NOTICE_SHORT =
  "Study material is written in our own words with reference to the CISCE/CBSE syllabi and standard textbooks. Board names, textbooks and prescribed texts belong to their respective owners.";

export default function ContentSourceNotice({ className = "" }) {
  return <p className={className}>{CONTENT_SOURCE_NOTICE}</p>;
}
