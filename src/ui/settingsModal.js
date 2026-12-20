const GOOD_NAMES = [
  'Lightning',
  'Shield',
  'Fire',
  'Water',
  'Sponge',
  'Poison',
  'Mirror',
  'Magnet',
  'Wind',
  'Dragon',
];

function getRandomGoodName(existingVariants) {
  const available = GOOD_NAMES.filter(
    (name) => !existingVariants.includes(name),
  );
  if (available.length > 0) {
    return available[Math.floor(Math.random() * available.length)];
  }
}

export async function initSettingsModal({ stack, onSave }) {
  const response = await fetch('src/components/settingsModal.html');
  if (!response.ok) {
    throw new Error(`Failed to load settingsModal.html: ${response.status}`);
  }
  const html = await response.text();
  document.body.insertAdjacentHTML('beforeend', html);
  const dialog = document.querySelector('.settingsDialog');
  const stackList = dialog.querySelector('.stack');
  const errorText = dialog.querySelector('#settingsError');
  const addStepButton = dialog.querySelector('.addStepButton');
  const saveButton = dialog.querySelector('.saveSettingsButton');
  const closeButton = dialog.querySelector('.closeSettingsButton');

  let tempSteps = [];
  let draggedIndex = null;

  function validate() {
    const cleaned = tempSteps.map((m) => m.trim());
    const hasEmpty = cleaned.some((m) => m === '');
    const hasDuplicates = new Set(cleaned).size !== cleaned.length;
    const isValidCount = cleaned.length >= 3 && cleaned.length % 2 === 1;

    let errorMessage = '';
    if (hasEmpty) {
      errorMessage = 'Step name cannot be empty';
    } else if (hasDuplicates) {
      errorMessage = 'Step name must be unique';
    } else if (!isValidCount) {
      errorMessage = `Current count: ${cleaned.length}. Must be odd and ≥ 3`;
    }

    if (errorMessage) {
      errorText.textContent = errorMessage;
      errorText.classList.remove('hidden');
      saveButton.disabled = true;
      saveButton.classList.add('opacity-50', 'cursor-not-allowed');
    } else {
      errorText.classList.add('hidden');
      saveButton.disabled = false;
      saveButton.classList.remove('opacity-50', 'cursor-not-allowed');
    }
  }

  function renderList() {
    stackList.innerHTML = '';
    tempSteps.forEach((step, index) => {
      const li = document.createElement('li');
      li.draggable = true;
      li.dataset.index = index;
      li.className =
        'flex items-center justify-between gap-2 bg-amber-100 px-3 py-2 rounded-xl cursor-grab';

      const input = document.createElement('input');
      input.type = 'text';
      input.value = step;
      input.className =
        'step-input flex-1 bg-amber-50 px-2 py-1 rounded-lg border border-amber-300 font-semibold text-sm focus:outline-none focus:border-amber-700';

      const removeButton = document.createElement('button');
      removeButton.type = 'button';
      removeButton.className =
        'remove-step-btn text-red-600 font-bold px-2 cursor-pointer';
      removeButton.textContent = 'x';
      li.append(input, removeButton);
      stackList.appendChild(li);
    });
  }

  function renderAndValidate() {
    renderList();
    validate();
  }

  stackList.addEventListener('input', (e) => {
    const input = e.target.closest('.step-input');
    if (!input) {
      return;
    }
    const index = Number(input.closest('li').dataset.index);
    tempSteps[index] = input.value;
    validate();
  });

  stackList.addEventListener('click', (e) => {
    const removeBtn = e.target.closest('.remove-step-btn');
    if (!removeBtn) {
      return;
    }
    const index = Number(removeBtn.closest('li').dataset.index);
    tempSteps.splice(index, 1);
    renderAndValidate();
  });

  stackList.addEventListener('dragstart', (e) => {
    const li = e.target.closest('li');
    if (!li) {
      return;
    }
    draggedIndex = Number(li.dataset.index);
  });

  stackList.addEventListener('dragend', (e) => {
    draggedIndex = null;
  });

  stackList.addEventListener('dragover', (e) => {
    e.preventDefault();
  });

  stackList.addEventListener('drop', (e) => {
    e.preventDefault();
    const targetLi = e.target.closest('li');
    if (!targetLi || draggedIndex === null) {
      return;
    }
    const targetIndex = Number(targetLi.dataset.index);
    if (draggedIndex === targetIndex) {
      return;
    }
    const [movedItem] = tempSteps.splice(draggedIndex, 1);
    tempSteps.splice(targetIndex, 0, movedItem);
    renderAndValidate();
  });

  addStepButton.addEventListener('click', () => {
    tempSteps.push(getRandomGoodName(tempSteps));
    renderAndValidate();
  });

  saveButton.addEventListener('click', () => {
    const cleaned = tempSteps.map((m) => m.trim());
    stack.replaceAll(cleaned);
    onSave(stack);
    dialog.close();
  });

  closeButton.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) {
      dialog.close();
    }
  });

  return {
    open() {
      tempSteps = stack.getItems();
      renderAndValidate();
      dialog.showModal();
    },
  };
}