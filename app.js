'use strict';
const boxes = Array.from(document.querySelectorAll('#checklist input[type="checkbox"]'));
const progress = document.getElementById('progress');
const resetBtn = document.getElementById('reset');

function update() {
  const checked = boxes.filter(b => b.checked).length;
  progress.textContent = `${checked} / ${boxes.length} 완료`;
}

boxes.forEach(b => b.addEventListener('change', update));
resetBtn.addEventListener('click', () => {
  boxes.forEach(b => { b.checked = false; });
  update();
});
update();
