let count1 = 0;

const countEl1 = document.getElementById("count1");
const totalEl = document.getElementById("total");

const form = document.getElementById("form");
function updateTotal() {
  const total = count1;
  totalEl.textContent = total;
  submitBtn.disabled = total === 0;
}
document.querySelector(".plus1").addEventListener("click", () => {
  count1++;
  countEl1.textContent = count1;
  updateTotal();
});
document.querySelector(".minus1").addEventListener("click", () => {
  if (count1 > 0) {
    count1--;
    countEl1.textContent = count1;
    updateTotal();
  }
});


