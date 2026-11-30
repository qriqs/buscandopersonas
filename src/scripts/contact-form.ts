const intake = document.querySelector<HTMLElement>('[data-intake]');
const form = intake?.querySelector<HTMLFormElement>('[data-form]');
const review = intake?.querySelector<HTMLElement>('[data-review]');

if (intake && form && review) {
  const steps = [...form.querySelectorAll<HTMLFieldSetElement>('[data-step]')];
  const choices = [...form.querySelectorAll<HTMLInputElement>('[name="relacion"]')];
  const name = form.querySelector<HTMLInputElement>('#nombre')!;
  const reach = form.querySelector<HTMLInputElement>('#medio')!;
  const consent = form.querySelector<HTMLInputElement>('#consentimiento')!;
  const story = form.querySelector<HTMLTextAreaElement>('#historia')!;
  const draft = review.querySelector<HTMLElement>('[data-draft]')!;
  const whatsapp = review.querySelector<HTMLAnchorElement>('[data-send-whatsapp]')!;
  const email = review.querySelector<HTMLAnchorElement>('[data-send-email]')!;
  const progress = form.querySelector<HTMLProgressElement>('progress')!;
  const status = form.querySelector<HTMLElement>('[data-step-status]')!;
  const stepCount = form.querySelector<HTMLElement>('[data-step-count]')!;
  const next = form.querySelector<HTMLButtonElement>('[data-next]')!;
  const back = form.querySelector<HTMLButtonElement>('[data-back]')!;
  let step = 0;

  function error(field: HTMLInputElement, id: string, invalid: boolean) {
    const message = document.getElementById(id);
    if (message) message.hidden = !invalid;
    if (invalid) field.setAttribute('aria-invalid', 'true');
    else field.removeAttribute('aria-invalid');
  }

  function enterStep(index: number, focus = true) {
    step = index;
    steps.forEach((part, position) => { part.hidden = position !== index; });
    const current = steps[index];
    progress.value = index + 1;
    status.textContent = current.dataset.label ?? '';
    stepCount.textContent = `Paso ${index + 1} de ${steps.length}`;
    next.firstChild!.textContent = index === 2 ? 'Revisar mi consulta ' : 'Continuar ';
    back.hidden = index === 0;
    if (focus) current.querySelector('legend')?.focus();
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      current.animate([{ opacity: .35, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }], { duration: 230, easing: 'ease-out' });
    }
  }

  function clearDraft() {
    draft.textContent = '';
    whatsapp.removeAttribute('href');
    email.removeAttribute('href');
  }

  function selectIntent(value: string) {
    const choice = choices.find((item) => item.value === value);
    if (!choice) return;
    review!.hidden = true;
    form!.hidden = false;
    clearDraft();
    choice.checked = true;
    error(choices[0], 'error-relacion', false);
    enterStep(0, false);
  }

  form.hidden = false;
  enterStep(0, false);

  for (const field of [name, reach, consent, ...choices]) {
    const id = field.name === 'relacion' ? 'relacion' : field.id;
    field.addEventListener('input', () => error(field.name === 'relacion' ? choices[0] : field, 'error-' + id, false));
  }
  back.addEventListener('click', () => enterStep(Math.max(0, step - 1)));

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const relation = choices.find((item) => item.checked)?.value;
    if (!relation) {
      enterStep(0, false);
      error(choices[0], 'error-relacion', true);
      choices[0].focus();
      return;
    }
    if (step < 2) {
      enterStep(step + 1);
      return;
    }
    const nameValue = name.value.trim();
    const reachValue = reach.value.trim();
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(reachValue);
    const isPhone = /^\+?[\d .()-]+$/.test(reachValue) && /^(\d{7,15})$/.test(reachValue.replace(/\D/g, ''));
    const invalid = [[name, !nameValue], [reach, !isEmail && !isPhone], [consent, !consent.checked]] as const;
    invalid.forEach(([field, fails]) => error(field, 'error-' + field.id, fails));
    const first = invalid.find(([, fails]) => fails);
    if (first) {
      first[0].focus();
      return;
    }

    const lines = [
      'Hola, quisiera una consulta inicial confidencial.',
      '',
      'Motivo: ' + relation,
      'Nombre: ' + nameValue,
      'Medio de contacto: ' + reachValue,
    ];
    if (story.value.trim()) lines.push('', story.value.trim());
    lines.push('', 'He leído el aviso de privacidad y autorizo el uso de estos datos para responder a mi consulta.');

    const message = lines.join('\n').toWellFormed();
    draft.textContent = message;
    const encoded = encodeURIComponent(message);
    whatsapp.href = intake.dataset.whatsapp + '?text=' + encoded;
    email.href = 'mailto:' + intake.dataset.email + '?subject=Consulta%20inicial&body=' + encoded;
    review.hidden = false;
    form.hidden = true;
    review.querySelector<HTMLElement>('h3')?.focus();
  });

  review.querySelector('[data-edit]')?.addEventListener('click', () => {
    review.hidden = true;
    form.hidden = false;
    clearDraft();
    enterStep(0);
  });
  document.addEventListener('search-intent', (event) => {
    if (event instanceof CustomEvent && typeof event.detail === 'string') selectIntent(event.detail);
  });
  document.querySelectorAll<HTMLAnchorElement>('[data-intent]').forEach((link) => {
    link.addEventListener('click', (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      selectIntent(link.dataset.intent ?? '');
    });
  });
}
