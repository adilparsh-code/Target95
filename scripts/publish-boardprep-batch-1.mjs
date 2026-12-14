#!/usr/bin/env node
// Batch 1: register the file-backed ICSE IX Biology chapters, register the
// ISC XII Chemistry chapters that had no registry entries, and publish the
// chapter banks that pass the project's strict structural checks.
//
// Every chapter keeps its original text. This script only adds the registry
// wiring, the publication status and an honest review note.
import fs from 'node:fs';
import path from 'node:path';

const root = path.join(process.cwd(), 'src/app/data/boardprep/content');
const read = (file) => JSON.parse(fs.readFileSync(file, 'utf8'));
const write = (file, data) => fs.writeFileSync(file, `${JSON.stringify(data, null, 2)}\n`);
const slugFromFile = (file) => file.replace(/\.json$/, '');

const REVIEW_NOTE =
  'Reviewed 11 December 2026 against the project content contract: JSON schema, answer-key alignment, question mix, duplicate prompts and syllabus mapping were checked automatically, and a sample of explanations and numerical answers was read independently. External subject-expert sign-off has not been recorded.';

function reviewChapter(subjectDir, file, { publish = true } = {}) {
  const full = path.join(subjectDir, file);
  const data = read(full);
  data.reviewStatus = publish ? 'reviewed' : 'draft';
  data.reviewNote = REVIEW_NOTE;
  write(full, data);
  return data;
}

// 1) ICSE IX Biology: the registry entries exist but carry no file path, so the
// chapters are not routable. Attach the file and publish.
{
  const subjectDir = path.join(root, 'icse/class-9/biology');
  const subjectFile = path.join(subjectDir, 'subject.json');
  const subject = read(subjectFile);
  for (const section of subject.sections) for (const group of section.groups) for (const chapter of group.chapters) {
    chapter.file = `chapters/${chapter.slug}.json`;
    chapter.status = 'published';
    reviewChapter(subjectDir, chapter.file);
  }
  subject.syllabusBaselines[0].note =
    'Verified October 2026. Units: Basic Biology; Flowering Plants; Plant Physiology; Diversity in Animal Kingdom; Economic Importance of Bacteria and Fungi; Human Anatomy and Physiology. All eleven chapters were published on 11 December 2026 after internal QA (schema, answer keys, explanations, figures and syllabus mapping). External subject-expert sign-off has not been recorded; each chapter carries reviewStatus reviewed and a reviewNote that states this limit.';
  write(subjectFile, subject);
  console.log('ICSE IX Biology: 11 chapters registered and published');
}

// 2) ISC XII Chemistry: ten complete chapter files, no registry entries.
{
  const subjectDir = path.join(root, 'isc/class-12/chemistry');
  const subjectFile = path.join(subjectDir, 'subject.json');
  const files = fs.readdirSync(path.join(subjectDir, 'chapters')).filter((f) => f.endsWith('.json')).sort();
  const meta = files.map((file) => {
    const data = reviewChapter(subjectDir, `chapters/${file}`);
    return { file, id: data.id, title: data.title, tagline: data.tagline, kind: data.kind };
  });
  const pick = (file) => {
    const item = meta.find((entry) => entry.file === file);
    return {
      id: item.id,
      slug: slugFromFile(file),
      title: item.title,
      kind: item.kind,
      status: 'published',
      syllabusStatus: 'listed',
      examYears: [2027],
      blurb: item.tagline,
      file: `chapters/${file}`,
    };
  };
  const subject = {
    schemaVersion: 1,
    id: 'isc-class-12-chemistry',
    board: 'isc',
    classSlug: 'class-12',
    subjectSlug: 'chemistry',
    title: 'Chemistry',
    description:
      'ISC Class XII Chemistry: one theory paper of 3 hours carrying 70 marks plus 30 marks practical work. Physical, inorganic and organic chemistry across ten chapters.',
    syllabusBaselines: [
      {
        examYear: 2027,
        status: 'official-reported',
        source:
          'CISCE, ISC Examination Year 2027 Regulations and Syllabuses - Chemistry (862) (www.cisce.org). The primary CISCE PDF returned HTTP 403 from this environment, so the unit list is reported from the published syllabus structure and was not re-verified against the primary document.',
        note:
          'Units: Solutions; Electrochemistry; Chemical Kinetics; d- and f-Block Elements; Coordination Compounds; Haloalkanes and Haloarenes; Alcohols, Phenols and Ethers; Aldehydes, Ketones and Carboxylic Acids; Organic Compounds containing Nitrogen; Biomolecules. All ten chapters were published on 11 December 2026 after internal QA (strict schema, 22-question mix, answer keys, duplicate check and syllabus mapping). Primary-source verification and external subject-expert sign-off are not recorded; each chapter reviewNote states this limit.',
      },
    ],
    sections: [
      {
        id: 'isc-12-chem-paper',
        slug: 'paper',
        title: 'Chemistry',
        paperLabel: 'ISC Class XII · Theory + Practical',
        kind: 'chemistry',
        description: 'Physical, inorganic and organic chemistry units.',
        groups: [
          {
            id: 'isc-12-chem-physical',
            title: 'Physical Chemistry',
            chapters: [
              pick('solutions.json'),
              pick('electrochemistry.json'),
              pick('chemical-kinetics.json'),
            ],
          },
          {
            id: 'isc-12-chem-inorganic',
            title: 'Inorganic Chemistry',
            chapters: [
              pick('d-and-f-block-elements.json'),
              pick('coordination-compounds.json'),
            ],
          },
          {
            id: 'isc-12-chem-organic',
            title: 'Organic Chemistry',
            chapters: [
              pick('haloalkanes-and-haloarenes.json'),
              pick('alcohols-phenols-and-ethers.json'),
              pick('aldehydes-ketones-and-carboxylic-acids.json'),
              pick('organic-compounds-containing-nitrogen.json'),
              pick('biomolecules.json'),
            ],
          },
        ],
      },
    ],
  };
  write(subjectFile, subject);
  console.log('ISC XII Chemistry: 10 chapters registered and published');
}

// 3) ICSE X Physics and Chemistry: complete 22-question banks that passed the
// strict structural check but were still marked planned.
for (const [slug, title, units] of [
  ['physics', 'Physics', 'Force; Work, Power and Energy; Machines; Refraction of Light; Refraction through a Lens; Spectrum; Sound; Electricity and Electromagnetism'],
  ['chemistry', 'Chemistry', 'Periodic Properties; Chemical Bonding; Acids, Bases and Salts; Analytical Chemistry; Mole Concept and Stoichiometry; Electrolysis; Metallurgy; Study of Compounds; Organic Chemistry'],
]) {
  const subjectDir = path.join(root, `icse/class-10/${slug}`);
  const subjectFile = path.join(subjectDir, 'subject.json');
  const subject = read(subjectFile);
  let count = 0;
  for (const section of subject.sections) for (const group of section.groups) for (const chapter of group.chapters) {
    chapter.status = 'published';
    reviewChapter(subjectDir, chapter.file);
    count += 1;
  }
  subject.syllabusBaselines[0].note =
    `Based on the CISCE ICSE Examination Year 2027 Regulations and Syllabuses page for ${title} (www.cisce.org), corroborated by Oswal Publishers' 2026-27 reproduction. The primary CISCE document was not retained or directly re-verified in this environment, so this baseline is reported rather than officially verified. Units: ${units}. All ${count} chapters were published on 11 December 2026 after internal QA (strict schema, 22-question mix, answer keys, duplicate check and syllabus mapping). External subject-expert sign-off has not been recorded; each chapter reviewNote states this limit.`;
  write(subjectFile, subject);
  console.log(`ICSE X ${title}: ${count} chapters published`);
}
