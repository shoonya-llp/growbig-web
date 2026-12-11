function togglePill(btn) {
  const isActive = btn.classList.contains('active');
  if (isActive) {
    btn.classList.remove('active', 'bg-ink', 'text-white', 'border-ink');
    btn.classList.add('bg-canvas', 'text-ink', 'border-hairline');
  } else {
    btn.classList.add('active', 'bg-ink', 'text-white', 'border-ink');
    btn.classList.remove('bg-canvas', 'text-ink', 'border-hairline');
  }
}

function openProjectModal(serviceName) {
  const modal = document.getElementById('projectModal');
  if (serviceName) {
    const select = document.getElementById('modalService');
    for (let i = 0; i < select.options.length; i++) {
      if (select.options[i].value === serviceName) {
        select.selectedIndex = i;
        break;
      }
    }
  }
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeModal(id) {
  const modal = document.getElementById(id);
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

function closeModalOnBackdrop(event, id) {
  if (event.target.id === id) {
    closeModal(id);
  }
}

function handleFormSubmit(event, successId) {
  event.preventDefault();
  const msg = document.getElementById(successId);
  msg.classList.remove('hidden');
  event.target.reset();
}
