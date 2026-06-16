let state = loadState();

const formatCurrency = amount => `৳ ${Number(amount).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

const renderAdminStats = () => {
  document.getElementById('pendingAppeals').textContent = state.pendingAppeals.filter(a => a.status === 'Pending').length;
  document.getElementById('mealEntryCount').textContent = state.mealEntries.length;
  document.getElementById('adminBudget').textContent = formatCurrency(state.budget);
  document.getElementById('publishDate').textContent = getPublishDayLabel(state);
  document.getElementById('budgetAmount').value = state.budget;
  document.getElementById('remainingBudget').textContent = formatCurrency(getRemainingBudget(state));
  document.getElementById('publishDaySelect').value = state.publishDay || '1st';
  document.getElementById('customPublishDate').value = state.publishDay === 'custom' ? state.publishCustomDate : '';
  document.getElementById('autoPublishToggle').checked = state.autoPublish;
};

const renderAppealTable = () => {
  const appealTable = document.getElementById('appealTableBody');
  appealTable.innerHTML = '';

  if (!state.pendingAppeals.length) {
    const row = document.createElement('tr');
    row.innerHTML = '<td colspan="4">No appeals found.</td>';
    appealTable.appendChild(row);
    return;
  }

  state.pendingAppeals.forEach(appeal => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${appeal.member}</td>
      <td>${appeal.date}</td>
      <td>${appeal.reason}</td>
      <td>
        <button class="approve-btn">Approve</button>
        <button class="reject-btn">Reject</button>
      </td>
    `;
    const [approveButton, rejectButton] = row.querySelectorAll('button');

    approveButton.addEventListener('click', () => updateAppealStatus(appeal.id, 'Confirmed'));
    rejectButton.addEventListener('click', () => updateAppealStatus(appeal.id, 'Rejected'));

    appealTable.appendChild(row);
  });
};

const renderMealTable = () => {
  const mealTable = document.getElementById('mealManageTableBody');
  mealTable.innerHTML = '';

  if (!state.mealEntries.length) {
    const row = document.createElement('tr');
    row.innerHTML = '<td colspan="4">No meal entries available.</td>';
    mealTable.appendChild(row);
    return;
  }

  state.mealEntries.forEach(entry => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${entry.date}</td>
      <td>${entry.mealCount}</td>
      <td>${formatCurrency(entry.bazarCost)}</td>
      <td>${entry.status}</td>
    `;
    mealTable.appendChild(row);
  });
};

const updateAppealStatus = (appealId, newStatus) => {
  const appeal = state.pendingAppeals.find(a => a.id === appealId);
  if (!appeal) return;
  appeal.status = newStatus;
  saveState(state);
  alert(`Appeal by ${appeal.member} has been ${newStatus.toLowerCase()}.`);
  renderAdminStats();
  renderAppealTable();
};

const bindAdminActions = () => {
  document.getElementById('savePublishSettingsBtn').addEventListener('click', () => {
    const publishDay = document.getElementById('publishDaySelect').value;
    const customDate = document.getElementById('customPublishDate').value;
    const autoPublish = document.getElementById('autoPublishToggle').checked;

    state.autoPublish = autoPublish;
    state.publishDay = publishDay;
    state.publishCustomDate = publishDay === 'custom' ? customDate : '';

    saveState(state);
    alert('Publish settings saved successfully.');
    renderAdminStats();
  });

  document.getElementById('updateBudgetBtn').addEventListener('click', () => {
    const value = Number(document.getElementById('budgetAmount').value);
    if (!value || value < 0) {
      alert('Please enter a valid budget amount.');
      return;
    }

    state.budget = value;
    state.bazarBudget = value;
    saveState(state);
    alert('Budget updated successfully.');
    renderAdminStats();
  });
};

window.addEventListener('storage', event => {
  if (event.key === 'hisabiMealManagementState') {
    state = loadState();
    renderAdminStats();
    renderAppealTable();
    renderMealTable();
  }
});

window.addEventListener('DOMContentLoaded', () => {
  renderAdminStats();
  renderAppealTable();
  renderMealTable();
  bindAdminActions();
});
