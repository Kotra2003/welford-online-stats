// Welford Online Mean & Variance
class OnlineStats {
  constructor() {
    this.n = 0;
    this.mean = 0;
    this.M2 = 0;
    this.data = [];
  }

  update(x) {
    this.data.push(x);
    this.n += 1;
    const delta = x - this.mean;
    this.mean += delta / this.n;
    const delta2 = x - this.mean;
    this.M2 += delta * delta2;
  }

  reset() {
    this.n = 0;
    this.mean = 0;
    this.M2 = 0;
    this.data = [];
  }

  get popVar() {
    return this.n > 0 ? this.M2 / this.n : NaN;
  }
  get sampleVar() {
    return this.n > 1 ? this.M2 / (this.n - 1) : NaN;
  }
  get popSD() {
    return Math.sqrt(this.popVar);
  }
  get sampleSD() {
    return Math.sqrt(this.sampleVar);
  }
}

// DOM
const s = new OnlineStats();
const el = id => document.getElementById(id);

function updateUI() {
  el("n").textContent = s.n;
  el("mean").textContent = s.n ? s.mean.toFixed(6) : "—";
  el("varp").textContent = s.n > 0 ? s.popVar.toFixed(6) : "—";
  el("vars").textContent = s.n > 1 ? s.sampleVar.toFixed(6) : "—";
  el("sdp").textContent = s.n > 0 ? s.popSD.toFixed(6) : "—";
  el("sds").textContent = s.n > 1 ? s.sampleSD.toFixed(6) : "—";
  el("list").textContent = s.data.join(", ");
}

el("addBtn").onclick = () => {
  const val = parseFloat(el("x").value);
  if (isNaN(val)) return;
  s.update(val);
  el("x").value = "";
  el("status").textContent = "updated";
  updateUI();
};

el("resetBtn").onclick = () => {
  s.reset();
  el("status").textContent = "reset";
  updateUI();
};

el("verifyBtn").onclick = () => {
  if (s.n === 0) return;
  const mean = s.data.reduce((a, b) => a + b, 0) / s.data.length;
  const varSample = s.data.reduce((a, b) => a + (b - mean) ** 2, 0) / (s.data.length - 1);
  const diff = Math.abs(varSample - s.sampleVar);
  el("status").textContent = diff < 1e-10 ? "✓ matches batch" : "⚠ difference " + diff.toExponential(1);
};

updateUI();
