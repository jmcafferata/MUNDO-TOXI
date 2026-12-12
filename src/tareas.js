document.querySelector('[data-task-form]').addEventListener('submit', async function (event) {
  event.preventDefault();
  const form = event.currentTarget;
  const button = form.querySelector('button');
  const status = form.querySelector('[role="status"]');
  button.disabled = true;
  status.textContent = 'Enviando...';
  try {
    const response = await fetch('/api/tareas', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        project: form.dataset.project,
        email: form.elements.email.value.trim(),
        result: form.elements.result.value.trim(),
        website: form.elements.website.value
      })
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || 'No pudimos enviar tu resultado. Intentá de nuevo.');
    form.reset();
    status.textContent = 'Resultado enviado. Continuaremos la conversación por mail.';
  } catch (error) {
    status.textContent = error.message || 'No pudimos enviar tu resultado. Intentá de nuevo.';
  } finally {
    button.disabled = false;
  }
});
