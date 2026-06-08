const eventDetails = {
  birth: {
    year: '1452',
    title: '탄생',
    description: "이탈리아 토스카나의 작은 마을 빈치 근처에서 태어났다. 레오나르도는 서명 대신 '다 빈치'라는 이름을 사용했고, 이 이름은 지역 출신을 나타낸다.",
    extra: '빈치의 어린 시절은 정규 교육보다 자연 관찰과 스케치에 더 많이 쏟아졌다.'
  },
  apprentice: {
    year: '1466',
    title: '공방 입문',
    description: '피렌체에서 베로키오의 공방에 들어가 회화와 조각, 금속 공예, 기계 설계 등 다양한 분야를 배우며 예술적 기반을 다졌다.',
    extra: '베로키오 아래에서 다 빈치는 섬세한 묘사력과 공간 구성 능력을 연마했다.'
  },
  milan: {
    year: '1482',
    title: '밀라노 시기',
    description: '밀라노로 이주해 스포르차와의 후원 관계를 맺었고, 회화뿐 아니라 군사 장비, 건축, 기계 설계 분야에서도 활동을 확대했다.',
    extra: '이 시기 다 빈치는 과학과 예술의 경계를 허물며 다양한 발명 아이디어를 노트에 남겼다.'
  },
  'last-supper': {
    year: '1495',
    title: '최후의 만찬',
    description: '산타 마리아 델레 그라치에 수도원의 벽에 예수와 제자들의 긴장된 순간을 담은 대작을 그리기 시작했다.',
    extra: '이 작품은 화학적 안료 실험과 새로운 프레스코 기법 시도 때문에 빠르게 훼손되었다.'
  },
  'mona-lisa': {
    year: '1503',
    title: '모나리자',
    description: '신비로운 미소로 유명한 초상화 작업을 시작했고, 세밀한 빛과 공기의 표현으로 회화사를 바꿨다.',
    extra: '모나리자는 완성까지 오랜 시간이 걸렸고, 다 빈치는 작품을 끝까지 손에서 놓지 않았다.'
  },
  death: {
    year: '1519',
    title: '영면',
    description: '프랑스 앙부아즈에서 67세로 생을 마쳤다. 그의 노트와 스케치는 이후 수백 년 동안 천재성의 증거로 남았다.',
    extra: '다 빈치의 유산은 예술과 과학 전 분야에 걸쳐 깊은 영향을 미쳤다.'
  }
};

const modalOverlay = document.getElementById('eventModal');
const modalYear = document.getElementById('modalYear');
const modalTitle = document.getElementById('modalTitle');
const modalDescription = document.getElementById('modalDescription');
const modalExtra = document.getElementById('modalExtra');
const modalClose = document.getElementById('modalClose');

function openModal(detail) {
  modalYear.textContent = detail.year;
  modalTitle.textContent = detail.title;
  modalDescription.textContent = detail.description;
  modalExtra.textContent = detail.extra;
  modalOverlay.classList.add('active');
  modalOverlay.setAttribute('aria-hidden', 'false');
  modalClose.focus();
}

function closeModal() {
  modalOverlay.classList.remove('active');
  modalOverlay.setAttribute('aria-hidden', 'true');
}

function handleEventClick(target) {
  const eventId = target.dataset.eventId;
  if (!eventId) {
    return;
  }
  const detail = eventDetails[eventId];
  if (detail) {
    openModal(detail);
  }
}

const events = document.querySelectorAll('.event');

events.forEach((eventCard) => {
  eventCard.addEventListener('click', () => handleEventClick(eventCard));
  eventCard.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      handleEventClick(eventCard);
    }
  });
});

modalClose.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', (event) => {
  if (event.target === modalOverlay) {
    closeModal();
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && modalOverlay.classList.contains('active')) {
    closeModal();
  }
});
