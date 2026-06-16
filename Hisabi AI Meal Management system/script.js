let state = loadState();

const formatCurrency = amount => `৳ ${Number(amount).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

const statusClass = status => {
  if (status === 'Confirmed') return 'status-confirmed';
  if (status === 'Pending') return 'status-pending';
  return 'status-alert';
};

const applyDashboardValues = () => {
  state.publishLabel = getPublishLabel(state);
  document.getElementById('publishLabel').textContent = state.publishLabel;
  document.getElementById('totalMealCount').textContent = state.totalMealCount;
  document.getElementById('totalMealRate').textContent = formatCurrency(state.totalMealRate);
  document.getElementById('totalBazarCost').textContent = formatCurrency(state.totalBazarCost);
  document.getElementById('bazarBudget').textContent = formatCurrency(state.bazarBudget);
  document.getElementById('todayMealCount').textContent = state.todayMealCount;
  document.getElementById('todayMealRate').textContent = formatCurrency(state.todayMealRate);
  document.getElementById('todayBazar').textContent = formatCurrency(state.todayBazar);
  document.getElementById('myBazarCost').textContent = formatCurrency(state.myBazarCost);

  const tableBody = document.getElementById('mealTableBody');
  tableBody.innerHTML = '';

  state.mealEntries.forEach(entry => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${entry.date}</td>
      <td>${entry.mealCount}</td>
      <td>${formatCurrency(entry.mealRate)}</td>
      <td>${formatCurrency(entry.bazarCost)}</td>
      <td><span class="status ${statusClass(entry.status)}">${entry.status}</span></td>
    `;
    tableBody.appendChild(row);
  });

  const memberList = document.getElementById('memberList');
  memberList.innerHTML = '';
  if (!state.members.length) {
    const empty = document.createElement('li');
    empty.textContent = 'No members added yet.';
    memberList.appendChild(empty);
  } else {
    state.members.forEach(member => {
      const listItem = document.createElement('li');
      listItem.textContent = `${member.name} (${member.email})`;
      memberList.appendChild(listItem);
    });
  }
};

const bindActions = () => {
  const reviewPublishButton = document.getElementById('reviewPublishBtn');
  const submitAppealButton = document.getElementById('submitAppealBtn');
  const appealReasonInput = document.getElementById('appealReason');
  const inviteNameInput = document.getElementById('inviteName');
  const inviteEmailInput = document.getElementById('inviteEmail');
  const inviteSubmitBtn = document.getElementById('inviteSubmitBtn');

  reviewPublishButton.addEventListener('click', () => {
    alert('Publish settings can be configured from the admin panel.');
  });

  submitAppealButton.addEventListener('click', () => {
    const reason = appealReasonInput.value.trim();
    if (!reason) {
      alert('Please enter a reason for your appeal before submitting.');
      appealReasonInput.focus();
      return;
    }

    const submitted = confirm('Submit this cancellation appeal with the provided reason?');
    if (!submitted) return;

    const nextId = state.pendingAppeals.length ? Math.max(...state.pendingAppeals.map(item => item.id)) + 1 : 1;
    state.pendingAppeals.push({
      id: nextId,
      member: state.currentUserName || 'Current Member',
      date: new Date().toISOString().slice(0, 10),
      reason,
      status: 'Pending'
    });
    saveState(state);
    alert('Your cancellation appeal has been submitted successfully.');
    appealReasonInput.value = '';
  });

  inviteSubmitBtn.addEventListener('click', () => {
    const name = inviteNameInput.value.trim();
    const email = inviteEmailInput.value.trim();

    if (!name || !email) {
      alert('Please provide both a name and an email address to invite a member.');
      if (!name) inviteNameInput.focus();
      else inviteEmailInput.focus();
      return;
    }

    state.members.push({ name, email });
    saveState(state);
    applyDashboardValues();
    inviteNameInput.value = '';
    inviteEmailInput.value = '';
    alert(`Invitation sent to ${name}.`);
  });
};

window.addEventListener('storage', event => {
  if (event.key === 'hisabiMealManagementState') {
    state = loadState();
    applyDashboardValues();
  }
});

window.addEventListener('DOMContentLoaded', () => {
  applyDashboardValues();
  bindActions();
});
