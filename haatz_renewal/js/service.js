/* A/S 신청 폼의 입력 확인 인터랙션
   실제 서버 전송이나 데이터 저장은 하지 않습니다. */
(() => {
  const form = document.getElementById("service-apply-form");
  const result = document.getElementById("service-form-result");

  if (!form || !result) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!form.reportValidity()) return;

    result.hidden = false;
    result.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });
})();
