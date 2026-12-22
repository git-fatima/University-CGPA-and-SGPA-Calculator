const subjects = document.querySelector('#subjects');
const semesters = document.querySelector('#semesters');

function addRow(container, firstLabel, firstClass, secondLabel, secondClass) {
  const number = container.children.length + 1;
  const row = document.createElement('div');
  row.className = 'row';

  const rowName = firstLabel.toLowerCase();

  row.innerHTML = `
  <label>
    ${firstLabel} ${number} ${firstClass === 'credit' ? 'credits' : 'SGPA'}
    <input type="number" min="0" step="any" class="${firstClass}" placeholder="Enter value">
  </label>
  <label>
    ${secondLabel}
    <input type="number" min="0" step="any" class="${secondClass}" placeholder="Enter value">
  </label>
  <button type="button" class="remove-row" aria-label="Remove ${rowName} ${number}" title="Remove ${rowName}">
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 7h16M10 11v6m4-6v6M5 7l1 14h12l1-14M9 7V4h6v3"/>
    </svg>
  </button>
`;

  container.append(row);
}

document.addEventListener('click', (event) => {
  if (event.target.closest('.remove-row')) {
    event.target.closest('.row').remove();
  }
});

document.querySelector('#add-subject').addEventListener('click', () => {
  addRow(subjects, 'Subject', 'credit', 'Grade point', 'grade');
});

document.querySelector('#add-semester').addEventListener('click', () => {
  addRow(semesters, 'Semester', 'sgpa', 'Semester credits', 'semester-credit');
});

function calculateWeightedAverage(
  container,
  valueSelector,
  creditSelector,
  resultId,
  label
) {
  const rows = [...container.querySelectorAll('.row')];
  let weightedTotal = 0;
  let creditTotal = 0;

  for (const row of rows) {
    const valueInput = row.querySelector(valueSelector);
    const creditInput = row.querySelector(creditSelector);
    const value = Number(valueInput.value);
    const credits = Number(creditInput.value);

    if (
      valueInput.value === '' ||
      creditInput.value === '' ||
      !Number.isFinite(value) ||
      !Number.isFinite(credits) ||
      credits <= 0 ||
      value < 0 ||
      value > 10
    ) {
      showMessage(
        resultId,
        'Enter valid values from 0 to 10 and credits greater than 0.',
        true
      );
      return;
    }

    weightedTotal += value * credits;
    creditTotal += credits;
  }

  if (creditTotal === 0) {
    showMessage(resultId, 'Enter at least one row.', true);
    return;
  }

  const result = (weightedTotal / creditTotal).toFixed(2);
  showMessage(resultId, `${label}: ${result}`, false);
}

function showMessage(id, message, isError) {
  const result = document.getElementById(id);
  result.textContent = message;
  result.classList.toggle('error', isError);
}

document.querySelector('#calculate-sgpa').addEventListener('click', () => {
  calculateWeightedAverage(
    subjects,
    '.grade',
    '.credit',
    'sgpa-result',
    'Your SGPA'
  );
});

document.querySelector('#calculate-cgpa').addEventListener('click', () => {
  calculateWeightedAverage(
    semesters,
    '.sgpa',
    '.semester-credit',
    'cgpa-result',
    'Your CGPA'
  );
});
