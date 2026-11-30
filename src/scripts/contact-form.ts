const intake = document.querySelector<HTMLElement>('[data-intake]');
const form = intake?.querySelector<HTMLFormElement>('[data-form]');
const review = intake?.querySelector<HTMLElement>('[data-review]');

if (intake && form && review) {
  const relation = form.querySelector<HTMLSelectElement>('#relacion')!;
  const name = form.querySelector<HTMLInputElement>('#nombre')!;
  const reach = form.querySelector<HTMLInputElement>('#medio')!;
  const story = form.querySelector<HTMLTextAreaElement>('#historia')!;
  const draft = review.querySelector<HTMLElement>('[data-draft]')!;
  const whatsapp = review.querySelector<HTMLAnchorElement>('[data-send-whatsapp]')!;
  const email = review.querySelector<HTMLAnchorElement>('[data-send-email]')!;

  function clearDraft() {
    draft.textContent = '';
    whatsapp.removeAttribute('href');
    email.removeAttribute('href');
  }

  function editDraft() {
    review!.hidden = true;
    form!.hidden = false;
    clearDraft();
  }

  form.hidden = false;

  for (const field of [name, reach]) {
    field.addEventListener('input', () => field.setCustomValidity(''));
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const nameValue = name.value.trim();
    const reachValue = reach.value.trim();
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(reachValue);
    const isPhone = /^\+?[\d .()-]+$/.test(reachValue) && /^(\d{7,15})$/.test(reachValue.replace(/\D/g, ''));

    name.setCustomValidity(nameValue ? '' : 'Escriba su nombre.');
    reach.setCustomValidity(isEmail || isPhone ? '' : 'Escriba un correo válido o un número de teléfono con código de país.');
    if (!form.reportValidity()) return;

    const lines = [
      'Hola, quisiera una consulta inicial confidencial.',
      '',
      'Motivo: ' + relation.value,
      'Nombre: ' + nameValue,
      'Medio de contacto: ' + reachValue,
    ];
    if (story.value.trim()) lines.push('', story.value.trim());
    lines.push('', 'He leído el aviso de privacidad y autorizo el uso de estos datos para responder a mi consulta.');

    const message = lines.join('\n');
    draft.textContent = message;
    const encoded = encodeURIComponent(message);
    whatsapp.href = intake.dataset.whatsapp + '?text=' + encoded;
    email.href = 'mailto:' + intake.dataset.email + '?subject=Consulta%20inicial&body=' + encoded;
    review.hidden = false;
    form.hidden = true;
    review.querySelector<HTMLElement>('h3')?.focus();
  });

  review.querySelector('[data-edit]')?.addEventListener('click', () => {
    editDraft();
    relation.focus();
  });

  document.querySelectorAll<HTMLAnchorElement>('[data-intent]').forEach((link) => {
    link.addEventListener('click', (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      editDraft();
      relation.value = link.dataset.intent ?? '';
    });
  });
}
