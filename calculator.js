document.getElementById('loanForm').addEventListener('submit', function(e) {
  e.preventDefault();

  const loanAmount = parseFloat(document.getElementById('loanAmount').value);
  const termMonths = parseInt(document.getElementById('termMonths').value, 10);
  const annualRate = parseFloat(document.getElementById('interestRate').value);

  if (isNaN(loanAmount) || isNaN(termMonths) || isNaN(annualRate) ||
      loanAmount <= 0 || termMonths <= 0 || annualRate < 0) {
    alert('Please enter valid positive numbers.');
    return;
  }

  const timeYears = termMonths / 12;
  const totalInterest = loanAmount * (annualRate / 100) * timeYears;
  const totalRepayment = loanAmount + totalInterest;
  const monthlyPayment = totalRepayment / termMonths;

  const startDate = new Date();
  const endDate = new Date(startDate);
  endDate.setMonth(endDate.getMonth() + termMonths);

  const resultsDiv = document.getElementById('results');
  resultsDiv.innerHTML = `
    <h4>Results</h4>
    <p>Monthly payment: <strong>$${monthlyPayment.toFixed(2)}</strong></p>
    <p>End of loan date: <strong>${endDate.toLocaleDateString()}</strong></p>
  `;

  const scheduleContainer = document.getElementById('scheduleContainer');
  let html = '<h4>Amortization Schedule</h4>';
  html += '<table class="table table-striped">';
  html += '<thead><tr><th>#</th><th>Payment Date</th><th>Payment</th><th>Principal</th><th>Interest</th><th>Balance</th></tr></thead>';
  html += '<tbody>';

  let balance = loanAmount;
  for (let i = 1; i <= termMonths; i++) {
    const interestPart = (loanAmount * (annualRate / 100) * (1/12));
    const principalPart = monthlyPayment - interestPart;
    balance = Math.max(0, balance - principalPart);

    const paymentDate = new Date(startDate);
    paymentDate.setMonth(paymentDate.getMonth() + i);

    html += `<tr>
      <td>${i}</td>
      <td>${paymentDate.toLocaleDateString()}</td>
      <td>$${monthlyPayment.toFixed(2)}</td>
      <td>$${principalPart.toFixed(2)}</td>
      <td>$${interestPart.toFixed(2)}</td>
      <td>$${balance.toFixed(2)}</td>
    </tr>`;
  }

  html += '</tbody></table>';
  scheduleContainer.innerHTML = html;
});
