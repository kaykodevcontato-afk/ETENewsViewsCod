const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.nav');
menuButton.addEventListener('click', () => {
  const isOpen = navigation.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});
document.querySelectorAll('.nav a').forEach(link => {
  link.addEventListener('click', () => {
    navigation.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  });
});
document.getElementById('year').textContent = new Date().getFullYear();


// Formulário de solicitação de agendamento via WhatsApp
const bookingForm = document.getElementById('bookingForm');
const bookingDate = document.getElementById('bookingDate');
const dateDisplay = document.getElementById('bookingDateDisplay');
const datePicker = document.getElementById('datePicker');
const calendarPopover = document.getElementById('calendarPopover');

if (bookingDate && dateDisplay && datePicker && calendarPopover) {
  const calendarDays = document.getElementById('calendarDays');
  const monthLabel = document.getElementById('calendarMonthLabel');
  const prevMonth = document.getElementById('calendarPrev');
  const nextMonth = document.getElementById('calendarNext');
  const todayButton = document.getElementById('calendarToday');
  const clearButton = document.getElementById('calendarClear');
  const trigger = datePicker.querySelector('.calendar-trigger');
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  let viewMonth = new Date(today.getFullYear(), today.getMonth(), 1);

  const toISO = date => `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`;
  const fromISO = value => {
    if (!value) return null;
    const [y,m,d] = value.split('-').map(Number);
    return new Date(y,m-1,d);
  };
  const formatBR = date => date ? `${String(date.getDate()).padStart(2,'0')}/${String(date.getMonth()+1).padStart(2,'0')}/${date.getFullYear()}` : '';
  const openCalendar = () => {
    const chosen = fromISO(bookingDate.value);
    viewMonth = chosen ? new Date(chosen.getFullYear(), chosen.getMonth(), 1) : new Date(today.getFullYear(), today.getMonth(), 1);
    renderCalendar();
    calendarPopover.hidden = false;
    dateDisplay.setAttribute('aria-expanded','true');
    trigger.setAttribute('aria-expanded','true');
  };
  const closeCalendar = () => {
    calendarPopover.hidden = true;
    dateDisplay.setAttribute('aria-expanded','false');
    trigger.setAttribute('aria-expanded','false');
  };
  const chooseDate = date => {
    if (date < today) return;
    bookingDate.value = toISO(date);
    dateDisplay.value = formatBR(date);
    dateDisplay.setCustomValidity('');
    closeCalendar();
  };
  function renderCalendar() {
    monthLabel.textContent = new Intl.DateTimeFormat('pt-BR',{month:'long',year:'numeric'}).format(viewMonth);
    calendarDays.innerHTML = '';
    const firstDay = new Date(viewMonth.getFullYear(),viewMonth.getMonth(),1);
    const start = new Date(firstDay);
    start.setDate(1 - firstDay.getDay());
    for(let i=0;i<42;i++){
      const date = new Date(start);
      date.setDate(start.getDate()+i);
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'calendar-day';
      button.textContent = date.getDate();
      if(date.getMonth() !== viewMonth.getMonth()) button.classList.add('other-month');
      if(date.toDateString() === today.toDateString()) button.classList.add('is-today');
      if(bookingDate.value && toISO(date) === bookingDate.value) button.classList.add('is-selected');
      button.disabled = date < today;
      button.setAttribute('aria-label',formatBR(date));
      button.addEventListener('click',()=>chooseDate(date));
      calendarDays.appendChild(button);
    }
  }

  dateDisplay.addEventListener('click',openCalendar);
  trigger.addEventListener('click',()=>calendarPopover.hidden ? openCalendar() : closeCalendar());
  prevMonth.addEventListener('click',()=>{viewMonth=new Date(viewMonth.getFullYear(),viewMonth.getMonth()-1,1);renderCalendar();});
  nextMonth.addEventListener('click',()=>{viewMonth=new Date(viewMonth.getFullYear(),viewMonth.getMonth()+1,1);renderCalendar();});
  todayButton.addEventListener('click',()=>chooseDate(today));
  clearButton.addEventListener('click',()=>{
    bookingDate.value='';
    dateDisplay.value='';
    dateDisplay.setCustomValidity('');
    closeCalendar();
  });
  document.addEventListener('click',event=>{
    if(!datePicker.contains(event.target)) closeCalendar();
  });
  document.addEventListener('keydown',event=>{
    if(event.key==='Escape' && !calendarPopover.hidden){closeCalendar();dateDisplay.focus();}
  });
}
if (bookingForm) {
  bookingForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!bookingDate.value) {
      alert('Selecione uma data de preferência no calendário.');
      dateDisplay?.focus();
      return;
    }
    if (!bookingForm.reportValidity()) return;
    const formData = new FormData(bookingForm);
    const [year, month, day] = String(formData.get('data')).split('-');
    const message = [
      'Olá, Dra. Estela! Gostaria de solicitar um agendamento.', '',
      `Nome: ${formData.get('nome')}`,
      `Data de preferência: ${day}/${month}/${year}`,
      `Período: ${formData.get('periodo')}`,
      `Assunto: ${formData.get('assunto')}`
    ].join('\n');
    const whatsappUrl = `https://wa.me/5535999834316?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  });
}


// Evita que o botão flutuante do WhatsApp cubra o crédito Dev. Okyak no rodapé.
const floatingWhatsApp = document.querySelector('.whatsapp-float');
const siteFooter = document.querySelector('.footer');
if (floatingWhatsApp && siteFooter && 'IntersectionObserver' in window) {
  const footerObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      floatingWhatsApp.classList.toggle('is-hidden-near-footer', entry.isIntersecting);
    });
  }, { threshold: 0.04 });
  footerObserver.observe(siteFooter);
}
