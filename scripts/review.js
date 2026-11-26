const params = new URLSearchParams(window.location.search);
const reviewCountElement = document.querySelector("#reviewCount");
const reviewSummaryElement = document.querySelector("#reviewSummary");

if (params.get("productName") && params.get("rating") && params.get("installDate")) {
  let reviewCount = Number(localStorage.getItem("reviewCount")) || 0;
  reviewCount += 1;
  localStorage.setItem("reviewCount", String(reviewCount));
  reviewCountElement.textContent = String(reviewCount);

  const productName = params.get("productName");
  const rating = params.get("rating");
  const installDate = params.get("installDate");
  const features = params.getAll("features");
  const writtenReview = params.get("writtenReview");
  const userName = params.get("userName");

  const list = document.createElement("dl");
  const summaryItems = [
    ["Product", productName],
    ["Rating", `${rating} out of 5`],
    ["Installed", installDate]
  ];

  if (features.length) {
    summaryItems.push(["Useful Features", features.join(", ")]);
  }
  if (writtenReview) {
    summaryItems.push(["Written Review", writtenReview]);
  }
  if (userName) {
    summaryItems.push(["Reviewer", userName]);
  }

  summaryItems.forEach(([label, value]) => {
    const row = document.createElement("div");
    const term = document.createElement("dt");
    const description = document.createElement("dd");
    term.textContent = `${label}`;
    description.textContent = `${value}`;
    row.append(term, description);
    list.appendChild(row);
  });

  reviewSummaryElement.replaceChildren(list);
} else {
  let reviewCount = Number(localStorage.getItem("reviewCount")) || 0;
  reviewCountElement.textContent = String(reviewCount);
  const message = document.createElement("p");
  message.textContent = `This confirmation is available after submitting the product review form.`;
  reviewSummaryElement.replaceChildren(message);
}
