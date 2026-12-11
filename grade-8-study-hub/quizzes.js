window.QUIZZES = [
  {
    title: 'AP Mock Test – Aralin 1 and Reviewer',
    subject: 'Araling Panlipunan',
    quarter: 2,
    type: 'Mock test',
    file: 'quizzes/APMOCKTEST.html'
  }
];

const subjectCodes = {
  AP: 'Araling Panlipunan',
  MATH: 'Mathematics',
  SCI: 'Science',
  FIL: 'Filipino',
  ENG: 'English',
  TLE: 'TLE',
  MAPEH: 'MAPEH',
  VE: 'Values Education'
};

async function loadAutomaticQuizzes() {
  try {
    const response = await fetch(
      'https://api.github.com/repos/jazzyhappy23/study-hub/contents/grade-8-study-hub/quizzes'
    );

    if (!response.ok) throw new Error('Unable to load quizzes');

    const files = await response.json();

    for (const item of files) {
      if (item.type !== 'file') continue;

      const match = item.name.match(
        /^([A-Z]+)-Q([1-4])-(.+)\.html$/i
      );

      if (!match) continue;

      const [, code, quarter, title] = match;
      const subject = subjectCodes[code.toUpperCase()];

      if (!subject) continue;

      const file = 'quizzes/' + encodeURIComponent(item.name);

      if (window.QUIZZES.some(q => q.file === file)) continue;

      window.QUIZZES.push({
        title: title.replace(/_/g, ' '),
        subject: subject,
        quarter: Number(quarter),
        type: 'Interactive quiz',
        file: file
      });
    }

    if (typeof render === 'function') render();

  } catch (error) {
    console.warn('Automatic quiz loading unavailable:', error);
  }
}

window.addEventListener('DOMContentLoaded', loadAutomaticQuizzes);
