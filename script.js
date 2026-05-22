const emailInput = document.getElementById("emailInput");
const analyzeBtn = document.getElementById("analyzeBtn");
const clearBtn = document.getElementById("clearBtn");
const result = document.getElementById("result");
const riskLabel = document.getElementById("riskLabel");
const scoreBadge = document.getElementById("scoreBadge");
const meterFill = document.getElementById("meterFill");
const findingsList = document.getElementById("findingsList");

const samples = {
  safe: `Hi Riya,

Please find the project update below. The meeting is scheduled for Friday at 3 PM. Let me know if you want me to add anything to the agenda.

Thanks,
Team`,

  medium: `Hello,

Your account requires verification within 24 hours. Please review your billing information here: http://bit.ly/update-billing

Regards,
Support Team`,

  high: `URGENT ACTION REQUIRED!

Your bank account has been locked. Confirm your password and card details immediately to avoid permanent suspension.

Login now: http://secure-bank-login.verify-account.ru

Failure to act will result in account closure.`
};

function analyzeEmail(text) {
  const lower = text.toLowerCase();
  let score = 0;
  const findings = [];

  const checks = [
    {
      label: "Urgent or threatening language detected",
      points: 20,
      test: () => /(urgent|immediately|within 24 hours|final warning|account closure|suspended|locked)/i.test(text)
    },
    {
      label: "Requests for passwords, card details, or credentials",
      points: 25,
      test: () => /(password|card details|credit card|credentials|verify your account|confirm your account)/i.test(text)
    },
    {
      label: "Financial or banking keywords detected",
      points: 15,
      test: () => /(bank|billing|payment|invoice|refund|account balance)/i.test(text)
    },
    {
      label: "Shortened URL detected",
      points: 20,
      test: () => /(bit\.ly|tinyurl|t\.co|goo\.gl|ow\.ly)/i.test(text)
    },
    {
      label: "Suspicious link pattern detected",
      points: 20,
      test: () => /(http:\/\/|\.ru|\.xyz|verify-account|secure-login|login-now)/i.test(text)
    }
  ];

  checks.forEach((check) => {
    if (check.test()) {
      score += check.points;
      findings.push(check.label);
    }
  });

  if (text.trim().length < 20) {
    findings.push("Message is too short for reliable analysis");
  }

  score = Math.min(score, 100);

  if (findings.length === 0 && text.trim().length >= 20) {
    findings.push("No common phishing indicators were detected in this demo scan");
  }

  return { score, findings };
}

function showResult(score, findings) {
  result.classList.remove("hidden");
  findingsList.innerHTML = "";

  let label = "Low Risk";
  let color = "var(--accent)";

  if (score >= 70) {
    label = "High Risk";
    color = "var(--danger)";
  } else if (score >= 35) {
    label = "Medium Risk";
    color = "var(--warning)";
  }

  riskLabel.textContent = label;
  scoreBadge.textContent = `${score}/100`;
  meterFill.style.width = `${score}%`;
  meterFill.style.background = color;

  findings.forEach((finding) => {
    const li = document.createElement("li");
    li.textContent = finding;
    findingsList.appendChild(li);
  });
}

analyzeBtn.addEventListener("click", () => {
  const text = emailInput.value;
  const { score, findings } = analyzeEmail(text);
  showResult(score, findings);
});

clearBtn.addEventListener("click", () => {
  emailInput.value = "";
  result.classList.add("hidden");
});

document.querySelectorAll("[data-sample]").forEach((button) => {
  button.addEventListener("click", () => {
    emailInput.value = samples[button.dataset.sample];
    result.classList.add("hidden");
  });
});
